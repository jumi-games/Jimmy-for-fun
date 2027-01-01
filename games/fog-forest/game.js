import * as THREE from 'three';
import { VisionPCG } from './world/VisionPCG.js';
import { createJumi3D } from './jumi3d.js';

const $ = id => document.getElementById(id);
const HOME = new THREE.Vector2(58, 76); // lamp ring south of eldertree (58,61)
let renderer, scene, camera, world, cat, catModel, clock;
let catSpeed = 0, catYaw = 0, camOverride = null, poseOverride = null;
const prevPlayer = new THREE.Vector3();
let state = 'loading', timeLeft = 90, fog = 0, cans = 0, score = 0, lampsOn = 5;
let bankedCans = 0, bankedScore = 0; // 背著的會全丟，存進燈圈的才算數
// 貪一下複利：背著未存的罐越多，入袋倍率每多 1 罐 ×1.4（背 1 罐 ×1、背 6 罐 ×5.4、背 8 罐 ×10.5）。
// 代價真實：背越多走越慢、霧漲越快（二次項），霧滿全丟。存罐鎖定倍率，貪不貪是玩家決策。
const GREED_GROWTH = 1.4;
const greedMult = n => n <= 0 ? 1 : Math.pow(GREED_GROWTH, n - 1);
let maxLayer = 0, bestMult = 1; // 本局貪最深層數（單趟背最多罐）與最高入袋倍率
let camHeading = 0, vel = new THREE.Vector2(), player = new THREE.Vector3(HOME.x, 40, HOME.y), heading = 0, moveVec = new THREE.Vector2();
const keys = {}, canMeshes = [], lampLights = [], lampMeshes = [], colliders = [];
let terrainMesh = null, resultText = '', heightGrid = null, reachable = null;
const CAT_R = 0.75, MAX_STEP = 1.7; // 每公尺最多爬/落 1.7m（貓爬得上的陡坡放行，1.05 時往西一步就卡死像操作壞掉）；懸崖落差遠大於此仍擋

// 精確高度場：直接讀地形頂點（129x129 網格）雙線性內插，不再 2m 快取 raycast 貼錯面
function buildHeightfield() {
  const pos = terrainMesh.geometry.attributes.position, map = new Map();
  let maxX = 0, maxZ = 0;
  for (let i = 0; i < pos.count; i++) {
    const x = Math.round(pos.getX(i)), z = Math.round(pos.getZ(i));
    map.set(x + ':' + z, pos.getY(i)); maxX = Math.max(maxX, x); maxZ = Math.max(maxZ, z);
  }
  heightGrid = { map, maxX, maxZ };
}
function groundY(x, z) {
  if (!heightGrid) return 32;
  const cx = THREE.MathUtils.clamp(x, 0, heightGrid.maxX - 0.001), cz = THREE.MathUtils.clamp(z, 0, heightGrid.maxZ - 0.001);
  const x0 = Math.floor(cx), z0 = Math.floor(cz), fx = cx - x0, fz = cz - z0, m = heightGrid.map;
  const h = (i, j) => m.get(i + ':' + j) ?? m.get(x0 + ':' + z0) ?? 32;
  return (h(x0, z0) * (1 - fx) + h(x0 + 1, z0) * fx) * (1 - fz)
       + (h(x0, z0 + 1) * (1 - fx) + h(x0 + 1, z0 + 1) * fx) * fz;
}
function groundGrad(x, z) {
  const e = 0.6;
  return { x: (groundY(x + e, z) - groundY(x - e, z)) / (2 * e),
           z: (groundY(x, z + e) - groundY(x, z - e)) / (2 * e) };
}
// 碰撞體：樹幹/老樹/樹苗/倒木的 instance 位置 + 樹幹半徑（低處頂點量測）
function buildColliders() {
  const m4 = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  world.traverse(o => {
    if (!o.isMesh || o.userData?.scenery) return;
    const name = o.name || '';
    const isTree = name.startsWith('trees/'), isElder = name.includes('eldertree-body');
    const isSapling = name.includes('sapling'), isWindfall = name.includes('windfall');
    if (!isTree && !isElder && !isSapling && !isWindfall) return;
    let trunkR = isElder ? 2.3 : isWindfall ? 1.3 : isSapling ? 0.45 : 0.8;
    if (isTree) { // 量樹幹：y<2.5 頂點離軸最遠距離
      const pos = o.geometry.attributes.position; let r = 0;
      for (let i = 0; i < pos.count; i++)
        if (pos.getY(i) < 2.5) r = Math.max(r, Math.hypot(pos.getX(i), pos.getZ(i)));
      if (r > 0.2) trunkR = Math.min(r, 1.6);
    }
    const add = (x, z, s) => { if (x > -2 && x < 130 && z > -2 && z < 130)
      colliders.push({ x, z, r: trunkR * s, name }); };
    if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m4); m4.decompose(p, q, sc); add(p.x, p.z, Math.max(sc.x, sc.z));
    } else { o.getWorldPosition(p); add(p.x, p.z, 1); }
  });
}
function pushOut(x, z, rad) {
  for (const c of colliders) {
    const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz), min = c.r + rad;
    if (d < min) { const s = d > 0.001 ? min / d : 0; x = c.x + (d > 0.001 ? dx * s : min); z = c.z + dz * s; }
  }
  return [x, z];
}
// 移動解析：子步進 + 陡坡擋/滑 + 碰撞體推擠。回傳新 [x,z]，永遠不進樹幹、不爬崖
function resolveMove(px, pz, dx, dz) {
  const dist = Math.hypot(dx, dz); if (dist < 1e-6) return [px, pz];
  const steps = Math.max(1, Math.ceil(dist / 0.3));
  let x = px, z = pz;
  for (let i = 0; i < steps; i++) {
    const sx = dx / steps, sz = dz / steps, h0 = groundY(x, z);
    const tryStep = (tx, tz) => Math.abs(groundY(tx, tz) - h0) <= MAX_STEP * Math.hypot(tx - x, tz - z) + 0.12;
    let nx = THREE.MathUtils.clamp(x + sx, 4, 124), nz = THREE.MathUtils.clamp(z + sz, 4, 124);
    if (!tryStep(nx, nz)) { // 陡坡：沿等高線滑（只走單軸），兩軸都陡就停
      if (tryStep(nx, z)) nz = z; else if (tryStep(x, nz)) nx = x; else { nx = x; nz = z; }
    }
    [nx, nz] = pushOut(nx, nz, CAT_R);
    // 推擠後若被推進崖壁就退回（不穿模優先）
    if (Math.abs(groundY(nx, nz) - h0) > MAX_STEP * Math.hypot(nx - x, nz - z) + 0.35) { nx = x; nz = z; }
    x = nx; z = nz;
  }
  return [x, z];
}
// 可達區 BFS（同陡坡規則）：罐頭只放真的走得到的緩坡，不放崖上騙人
function buildReachable() {
  reachable = new Set([Math.round(HOME.x) + ':' + Math.round(HOME.y)]);
  const queue = [[Math.round(HOME.x), Math.round(HOME.y)]];
  while (queue.length) {
    const [x, z] = queue.pop(), h0 = groundY(x, z);
    for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) {
      const nx = x + dx, nz = z + dz, k = nx + ':' + nz;
      if (nx < 4 || nx > 124 || nz < 4 || nz > 124 || reachable.has(k)) continue;
      if (Math.abs(groundY(nx, nz) - h0) <= MAX_STEP * Math.hypot(dx, dz) + 0.12) {
        reachable.add(k); queue.push([nx, nz]);
      }
    }
  }
}
function toast(t, ms = 2400) { const m = $('msg'); m.textContent = t; m.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => m.style.display = 'none', ms); }

async function init() {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  $('view').appendChild(renderer.domElement);
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1428);
  scene.fog = new THREE.FogExp2(0x0a1428, 0.012);
  camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 600);
  scene.add(new THREE.HemisphereLight(0x8fb7ff, 0x2a3d24, 1.05));
  const moon = new THREE.DirectionalLight(0xbcd4ff, 1.1); moon.position.set(-40, 90, 20); scene.add(moon);

  world = await VisionPCG.load('./world/world.json');
  scene.add(world);
  let maxV = 0; world.traverse(o => { if (o.isMesh && o.name === 'Terrain' && !o.userData?.scenery && o.geometry?.attributes?.position?.count > maxV) { maxV = o.geometry.attributes.position.count; terrainMesh = o; } });
  buildHeightfield(); buildColliders(); buildReachable();
  // night: no day sky, dark background + fog is the fog-eye mechanic

  player.y = groundY(HOME.x, HOME.y);
  camera.position.set(player.x, player.y + 5.4, player.z - 8.6); camera.lookAt(player.x, player.y + 1.15, player.z);
  // home lamp ring: 5 lamps that die one by one
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2, x = HOME.x + Math.cos(a) * 5, z = HOME.y + Math.sin(a) * 5, y = groundY(x, z);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    bulb.position.set(x, y + 2.4, z); scene.add(bulb); lampMeshes.push(bulb);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x3a2a1a }));
    pole.position.set(x, y + 1.2, z); scene.add(pole);
    colliders.push({ x, z, r: 0.22, name: 'lamp-pole' });
    const li = new THREE.PointLight(0xffb84d, 60, 26, 1.8); li.position.copy(bulb.position); scene.add(li); lampLights.push(li);
  }
  { // 燈圈貼地：每頂點取地形高，不再水平圓盤切進坡裡
    const seg = 48, verts = [], idx = [];
    for (let i = 0; i <= seg; i++) {
      const a = i / seg * Math.PI * 2;
      for (const r of [4.6, 5.4]) {
        const x = HOME.x + Math.cos(a) * r, z = HOME.y + Math.sin(a) * r;
        verts.push(x, groundY(x, z) + 0.18, z);
      }
      if (i < seg) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); g.setIndex(idx);
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial(
      { color: 0xfbbf24, transparent: true, opacity: 0.55, side: THREE.DoubleSide })));
  }

  // cans: deterministic scatter, farther = worth more
  let seed = 2068377897; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const canGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.7, 14);
  for (let i = 0; i < 20; i++) {
    let a, r, x, z, tries = 0;
    do { // 只放可達、緩坡、不在樹幹裡的罐頭
      a = rnd() * Math.PI * 2; r = 11 + rnd() * 42;
      x = THREE.MathUtils.clamp(HOME.x + Math.cos(a) * r, 6, 122);
      z = THREE.MathUtils.clamp(HOME.y + Math.sin(a) * r, 6, 122);
      const gr = groundGrad(x, z);
      var ok = reachable.has(Math.round(x) + ':' + Math.round(z))
        && Math.hypot(gr.x, gr.z) < 0.9
        && colliders.every(c => Math.hypot(x - c.x, z - c.z) > c.r + 1.6);
    } while (!ok && ++tries < 80);
    const far = r > 32;
    const m = new THREE.Mesh(canGeo, new THREE.MeshStandardMaterial({
      color: far ? 0xffd700 : 0xff8c42, emissive: far ? 0xaa7700 : 0x883300, emissiveIntensity: 1.4 }));
    m.position.set(x, groundY(x, z) + 0.8, z); m.userData = { taken: false, value: far ? 3 : 1, baseY: m.position.y };
    scene.add(m); canMeshes.push(m);
  }
  // 焗米真 3D 模型（骨架+頂點色花紋+雙霧眼，見 jumi3d.js；不用貼圖交差）
  catModel = createJumi3D(THREE);
  cat = catModel.group;
  cat.position.copy(player); cat.rotation.y = catYaw; cat.scale.setScalar(0.95); scene.add(cat);
  prevPlayer.copy(player);

  clock = new THREE.Clock();
  state = 'ready';
  $('loadTxt').textContent = '森林長好了。燈還亮著，衝！';
  const b = $('startBtn'); b.disabled = false; b.textContent = '進森林搶罐頭';
  window.__fogForest = { catInfo: () => catModel.info(),
    catView: (az = 0.6, dist = 5.2, height = 2.0) => { camOverride = { az, dist, height }; },
    catPose: (speed = 0, poseCans = 0, poseFog = 0) => { poseOverride = { speed, cans: poseCans, fog: poseFog }; },
    colliders: () => colliders.map(c => ({ ...c })), resolveMove,
    warp: (x, z) => { player.x = x; player.z = z; player.y = groundY(x, z); },
    cans: () => canMeshes.map(m => ({ x: m.position.x, z: m.position.z,
      slope: Math.hypot(...Object.values(groundGrad(m.position.x, m.position.z))),
      reachable: reachable.has(Math.round(m.position.x) + ':' + Math.round(m.position.z)) })),
    camInfo: () => ({ y: camera.position.y, ground: groundY(camera.position.x, camera.position.z) }),
    meshes: () => { const a = []; world.traverse(o => { if (o.isMesh) a.push([o.name, o.geometry?.attributes?.position?.count, o.userData?.layer, !!o.userData?.scenery]); }); return a.sort((x, y) => y[1] - x[1]).slice(0, 12); }, groundY, state: () => ({ state, timeLeft, fog, cans, score, bankedCans, bankedScore, maxLayer, bestMult, mult: greedMult(cans), lampsOn, heading, camHeading, mx: moveVec.x, mz: moveVec.y, x: player.x, z: player.z, y: player.y, ground: groundY(player.x, player.z) }) };
  renderer.setAnimationLoop(tick);
}
function start() {
  state = 'play'; timeLeft = 90; fog = 0; cans = 0; score = 0; lampsOn = 5; bankedCans = 0; bankedScore = 0; maxLayer = 0; bestMult = 1;
  player.set(HOME.x, groundY(HOME.x, HOME.y), HOME.y);
  heading = 0; camHeading = 0; catYaw = 0; moveVec.set(0,0); vel.set(0,0); for (const k in keys) keys[k]=false;
  canMeshes.forEach(m => { m.visible = true; m.userData.taken = false; m.userData.respawnAt = 0; });
  lampLights.forEach(l => l.intensity = 60); lampMeshes.forEach(m => m.material.color.set(0xffd27a));
  $('startPanel').style.display = 'none'; $('endPanel').style.display = 'none';
  $('joy').style.display = 'block'; $('homeArrow').style.display = 'block';
  toast('撿罐頭！背著的霧滿全丟，回燈圈存起來！');
}
function greedLine() {
  const nextMult = greedMult(maxLayer + 1);
  return `貪了 ${maxLayer} 層（單趟背最多 ${maxLayer} 罐，最高入袋 ×${bestMult.toFixed(1)}）；再多背 1 罐就是 ×${nextMult.toFixed(1)}。`;
}
function end(win, title, txt) {
  state = 'end'; score = bankedScore; // 結算只算存進燈圈的，背著的已丟
  txt = txt + ' ' + greedLine();
  $('joy').style.display = 'none'; $('homeArrow').style.display = 'none'; $('bankBtn').style.display = 'none';
  $('endTitle').textContent = title; $('endTxt').textContent = txt;
  $('endPanel').style.display = 'flex'; resultText = txt;
  try { window.JumiCore && JumiCore.settle({ game: 'fog-forest', score }); } catch (e) {}
}
function tick() {
  const dt = Math.min(clock.getDelta(), 0.1), t = clock.elapsedTime;
  if (world) VisionPCG.update(world, camera, t, init.sky, true, 1.5);
  if (state === 'play') {
    timeLeft -= dt;
    const wantLamps = Math.max(0, Math.ceil(timeLeft / 18));
    if (wantLamps < lampsOn) {
      lampsOn = wantLamps;
      lampLights[lampsOn].intensity = 0; lampMeshes[lampsOn].material.color.set(0x334155);
      toast(lampsOn > 0 ? `💡 回家燈滅了一盞！剩 ${lampsOn} 盞` : '💡 回家燈全滅了！霧裡找燈圈！', 3000);
    }
    // movement (joystick or keys), heavier = slower
    let mx = moveVec.x, mz = moveVec.y;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1; if (keys.ArrowRight || keys.KeyD) mx += 1;
    if (keys.ArrowUp || keys.KeyW) mz -= 1; if (keys.ArrowDown || keys.KeyS) mz += 1;
    const len = Math.hypot(mx, mz);
    // camera-relative（2026-12-20 修操作奇怪：舊公式上下左右全反）：
    // 前進方向 F=(sin,cos)，畫面右 R=(-cos,sin)；搖桿上 mz=-1 要往 F 走、右 mx=+1 要往 R 走
    let desX = 0, desZ = 0;
    if (len > 0.12) {
      const mag = Math.min(1, (len - 0.12) / 0.88); // 死區後漸進，不一碰就暴衝
      const sp = Math.max(2.4, 7.2 - cans * 0.45) * mag; // 背越多越慢，貪的代價之一
      const sin = Math.sin(camHeading), cos = Math.cos(camHeading);
      desX = (-mx * cos - mz * sin) / len * sp;
      desZ = (mx * sin - mz * cos) / len * sp;
    }
    const blend = 1 - Math.exp(-dt * 10); // 速度平滑，坡面滑行不抖
    vel.x += (desX - vel.x) * blend; vel.y += (desZ - vel.y) * blend;
    if (Math.hypot(vel.x, vel.y) > 0.05) {
      const ox = player.x, oz = player.z;
      [player.x, player.z] = resolveMove(player.x, player.z, vel.x * dt, vel.y * dt);
      const adx = player.x - ox, adz = player.z - oz; // 朝向跟實際位移走，撞牆不原地跑
      if (Math.hypot(adx, adz) > 0.001) heading = Math.atan2(adx, adz);
      else { vel.x *= 0.4; vel.y *= 0.4; }
    }
    player.y = groundY(player.x, player.z); // 精確貼地，不落後半拍穿進坡裡
    const distHome = Math.hypot(player.x - HOME.x, player.z - HOME.y);
    // fog: grows away from home + with load, drains inside lamp ring
    if (distHome < 6 && lampsOn > 0) fog = Math.max(0, fog - dt * 7);
    else fog += dt * (1.15 + distHome * 0.05 + cans * 0.38 + cans * cans * 0.055 + (5 - lampsOn) * 0.3); // 背罐霧漲二次加速
    scene.fog.density = 0.012 + fog * 0.00055;
    for (const m of canMeshes) {
      if (m.userData.taken) { // 撿走的罐 15 秒後在霧深處重生，深挖的人有得貪
        if (m.userData.respawnAt && t >= m.userData.respawnAt) {
          const a = Math.random() * Math.PI * 2, r = m.userData.value > 1 ? 32 + Math.random() * 20 : 12 + Math.random() * 18;
          const x = THREE.MathUtils.clamp(HOME.x + Math.cos(a) * r, 6, 122);
          const z = THREE.MathUtils.clamp(HOME.y + Math.sin(a) * r, 6, 122);
          if (reachable.has(Math.round(x) + ':' + Math.round(z))) {
            m.position.set(x, groundY(x, z) + 0.8, z); m.userData.baseY = m.position.y;
            m.userData.taken = false; m.visible = true;
          } else m.userData.respawnAt = t + 3;
        }
        continue;
      }
      m.rotation.y += dt * 2; m.position.y = m.userData.baseY + Math.sin(t * 3 + m.position.x) * 0.18;
      if (Math.hypot(player.x - m.position.x, player.z - m.position.z) < 1.9) {
        m.userData.taken = true; m.visible = false; m.userData.respawnAt = t + 15; cans++; score += m.userData.value;
        maxLayer = Math.max(maxLayer, cans);
        toast(`🥫 背 ${cans} 罐，入袋 ×${greedMult(cans).toFixed(1)}（約 ${Math.round(score * greedMult(cans))} 分）。再貪 1 罐 ×${greedMult(cans + 1).toFixed(1)}，霧也漲更快。`, 1600);
      }
    }
    if (distHome < 6 && cans > 0) { // 回燈圈存罐：複利倍率在此鎖定入袋
      const mult = greedMult(cans), payout = Math.round(score * mult);
      bankedCans += cans; bankedScore += payout; bestMult = Math.max(bestMult, mult);
      toast(`🏠 背 ${cans} 罐入袋 ×${mult.toFixed(1)}，+${payout} 分！已存 ${bankedScore} 分。再貪一趟背更多，倍率再 ×1.4/罐。`, 3400);
      cans = 0; score = 0;
    }
    $('bankBtn').style.display = (state === 'play' && distHome < 6 && bankedScore > 0) ? 'block' : 'none';
    const ang = Math.atan2(HOME.x - player.x, HOME.y - player.z);
    const dirs = ['⬇ 燈圈在後面', '↙ 燈圈左後', '⬅ 燈圈在左邊', '↖ 燈圈左前', '⬆ 燈圈在前面', '↗ 燈圈右前', '➡ 燈圈在右邊', '↘ 燈圈右後'];
    let rel = ((camHeading - ang + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2); // 以鏡頭為準，舊版前後左右全反
    $('homeArrow').textContent = distHome < 6 ? '🏠 到家了！' : dirs[Math.round(rel / (Math.PI / 4)) % 8] + ` ${Math.round(distHome)}m`;
    $('time').textContent = Math.max(0, Math.ceil(timeLeft)) + ' 秒';
    $('fog').textContent = '霧 ' + Math.min(100, Math.round(fog)) + '%' + (fog > 70 ? ' 快迷路！' : '');
    $('fog').style.background = fog > 70 ? '#fca5a5' : '#ffffffe8';
    $('cans').textContent = cans > 0 ? `背${cans} ×${greedMult(cans).toFixed(1)}≈${Math.round(score * greedMult(cans))} · 存${bankedScore}` : `存${bankedScore}分 · 貪${maxLayer}層`;
    $('fogfill').style.width = Math.min(100, fog) + '%';
    if (fog >= 100) end(false, '🌫️ 森林把我留下了',
      `霧條滿 100%——背著的 ${cans} 罐全丟。${bankedScore > 0 ? `幸好已存 ${bankedScore} 分還在。` : '一罐都沒存到，0 分。'}下次霧過 70% 就回燈圈存罐退霧。`);
    else if (timeLeft <= 0) {
      if (distHome < 6) end(true, bankedScore > 0 ? '🏠 衝回家了！' : '🏠 安全回家',
        bankedScore > 0 ? `燈滅前回到燈圈，已存 ${bankedCans} 罐、${bankedScore} 分！焗米今晚有罐頭吃。` : '一罐都沒存就回家，0 分。安全，但餓。');
      else end(false, '💡 燈全滅了',
        `90 秒到，你還在離燈圈 ${Math.round(distHome)}m 的森林裡，背著的 ${cans} 罐全丟。${bankedScore > 0 ? `已存 ${bankedScore} 分還在。` : '0 分。'}下次提早回頭存罐。`);
    }
  }
  // 鏡頭不自動追貓朝向（舊版搖桿方向被鏡頭旋轉帶著打轉）；右半邊拖曳手動轉
  if (cat) {
    const rawSpeed = dt > 0 ? Math.hypot(player.x - prevPlayer.x, player.z - prevPlayer.z) / dt : 0;
    prevPlayer.copy(player);
    catSpeed += (Math.min(rawSpeed, 12) - catSpeed) * Math.min(1, dt * 7);
    let dy = heading - catYaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    catYaw += dy * Math.min(1, dt * 9);
    cat.position.set(player.x, player.y, player.z);
    cat.rotation.order = 'YXZ'; cat.rotation.y = catYaw;
    { // 貓身貼坡：俯仰/側傾跟地形法線（夾限，不翻肚）
      const gr = groundGrad(player.x, player.z);
      const fwd = gr.x * Math.sin(catYaw) + gr.z * Math.cos(catYaw);
      const right = gr.x * Math.cos(catYaw) - gr.z * Math.sin(catYaw);
      const clampA = v => THREE.MathUtils.clamp(v, -0.5, 0.5);
      cat.rotation.x += (clampA(-Math.atan(fwd)) - cat.rotation.x) * Math.min(1, dt * 6);
      cat.rotation.z += (clampA(Math.atan(right)) - cat.rotation.z) * Math.min(1, dt * 6);
    }
    if (poseOverride) catModel.update(dt, t, poseOverride.speed, poseOverride.cans, poseOverride.fog);
    else catModel.update(dt, t, catSpeed / 7.2, cans, Math.min(1, fog / 100));
    if (camOverride) {
      const a = catYaw + camOverride.az;
      camera.position.set(player.x + Math.sin(a) * camOverride.dist,
        player.y + camOverride.height, player.z + Math.cos(a) * camOverride.dist);
      camera.lookAt(player.x, player.y + 0.85, player.z);
    } else {
      // 鏡頭碰撞：距離不縮（縮了貓塞滿畫面），改抬高越過坡面，永遠不鑽地/不進樹幹
      const back = 9.2, up = 5.0;
      const cx = player.x - Math.sin(camHeading) * back, cz = player.z - Math.cos(camHeading) * back;
      let camY = player.y + up;
      for (let i = 2; i <= 8; i++) { // 視線段每點都要在地形上方 0.9m
        const f = i / 8, sx = player.x + (cx - player.x) * f, sz = player.z + (cz - player.z) * f;
        camY = Math.max(camY, player.y + 1.15 + (groundY(sx, sz) + 0.9 - (player.y + 1.15)) / f);
      }
      camY = Math.min(camY, player.y + 12);
      const desired = new THREE.Vector3(cx, camY, cz);
      [desired.x, desired.z] = pushOut(desired.x, desired.z, 0.45);
      desired.y = Math.max(desired.y, groundY(desired.x, desired.z) + 1.1);
      camera.position.lerp(desired, 1 - Math.exp(-dt * 4.5));
      camera.position.y = Math.max(camera.position.y, groundY(camera.position.x, camera.position.z) + 0.8);
      camera.lookAt(player.x + Math.sin(camHeading) * 2.6, player.y + 1.0, player.z + Math.cos(camHeading) * 2.6); // 視點在貓前方，看得到要去哪
    }
  }
  renderer.render(scene, camera);
}
// 操作（2026-12-20 重做）：左半邊任何位置按住拖 = 浮動搖桿走路；右半邊拖 = 轉鏡頭。雙指可同時。
const joy = $('joy'), knob = $('knob');
let joyId = null, joyCX = 0, joyCY = 0, camId = null, camLastX = 0;
const joyHome = () => { joy.style.left = '22px'; joy.style.top = ''; joy.style.bottom = 'calc(env(safe-area-inset-bottom) + 24px)'; };
function joyMove(e) {
  let dx = (e.clientX - joyCX) / 52, dy = (e.clientY - joyCY) / 52;
  const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
  moveVec.set(dx, dy); knob.style.transform = `translate(${dx * 38}px,${dy * 38}px)`;
}
addEventListener('pointerdown', e => {
  if (state !== 'play' || e.target.closest('button')) return;
  if (e.clientX < innerWidth * 0.45 && joyId === null) {
    joyId = e.pointerId; joyCX = e.clientX; joyCY = e.clientY;
    joy.style.left = (joyCX - 64) + 'px'; joy.style.top = (joyCY - 64) + 'px'; joy.style.bottom = 'auto';
    moveVec.set(0, 0); knob.style.transform = '';
  } else if (camId === null) { camId = e.pointerId; camLastX = e.clientX; }
});
addEventListener('pointermove', e => {
  if (e.pointerId === joyId) joyMove(e);
  else if (e.pointerId === camId) { camHeading -= (e.clientX - camLastX) * 0.006; camLastX = e.clientX; }
});
const ptrEnd = e => {
  if (e.pointerId === joyId) { joyId = null; moveVec.set(0, 0); knob.style.transform = ''; joyHome(); }
  if (e.pointerId === camId) camId = null;
};
addEventListener('pointerup', ptrEnd); addEventListener('pointercancel', ptrEnd);
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => keys[e.code] = true);
addEventListener('keyup', e => keys[e.code] = false);
addEventListener('resize', () => { if (!camera || !renderer) return; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
$('bankBtn').addEventListener('click', () => { if (state === 'play' && bankedScore > 0)
  end(true, '🏠 收工回家！', `見好就收：已存 ${bankedCans} 罐、${bankedScore} 分，剩 ${Math.ceil(timeLeft)} 秒不賭了。焗米今晚有罐頭吃。`); });
$('startBtn').addEventListener('click', start);
$('againBtn').addEventListener('click', start);
$('shareBtn').addEventListener('click', () => {
  try { JumiCore.share({ text: '🌲霧眼森林：' + resultText, title: '霧眼森林', medium: 'result', campaign: 'fog-forest' }); } catch (e) {}
});
(async () => {
  if ('serviceWorker' in navigator) {
    await navigator.serviceWorker.register('./sw.js');
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise(r => { navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }); setTimeout(r, 4000); });
  }
  await init();
})().catch(e => { $('loadTxt').textContent = '森林長不出來：' + e.message; console.error(e); });
