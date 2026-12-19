import * as THREE from 'three';
import { VisionPCG } from './world/VisionPCG.js';
import { createJumi3D } from './jumi3d.js';

const $ = id => document.getElementById(id);
const HOME = new THREE.Vector2(58, 76); // lamp ring south of eldertree (58,61)
let renderer, scene, camera, world, cat, catModel, clock;
let catSpeed = 0, catYaw = Math.PI, camOverride = null, poseOverride = null;
const prevPlayer = new THREE.Vector3();
let state = 'loading', timeLeft = 90, fog = 0, cans = 0, score = 0, lampsOn = 5;
let camHeading = Math.PI, player = new THREE.Vector3(HOME.x, 40, HOME.y), heading = 0, moveVec = new THREE.Vector2();
const keys = {}, heightCache = new Map(), canMeshes = [], lampLights = [], lampMeshes = [];
let terrainMesh = null, raycaster = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0), resultText = '';

function groundY(x, z) {
  const k = Math.round(x / 2) + ':' + Math.round(z / 2);
  if (heightCache.has(k)) return heightCache.get(k);
  raycaster.set(new THREE.Vector3(x, 220, z), down); raycaster.far = 300;
  const hits = raycaster.intersectObject(terrainMesh || world, true).filter(h => h.point.y < 120);
  const y = hits.length ? hits[0].point.y : 32;
  heightCache.set(k, y); return y;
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
  // night: no day sky, dark background + fog is the fog-eye mechanic

  player.y = groundY(HOME.x, HOME.y);
  camera.position.set(player.x, player.y + 5.4, player.z + 8.6); camera.lookAt(player.x, player.y + 1.15, player.z);
  // home lamp ring: 5 lamps that die one by one
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2, x = HOME.x + Math.cos(a) * 5, z = HOME.y + Math.sin(a) * 5, y = groundY(x, z);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    bulb.position.set(x, y + 2.4, z); scene.add(bulb); lampMeshes.push(bulb);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x3a2a1a }));
    pole.position.set(x, y + 1.2, z); scene.add(pole);
    const li = new THREE.PointLight(0xffb84d, 60, 26, 1.8); li.position.copy(bulb.position); scene.add(li); lampLights.push(li);
  }
  const ring = new THREE.Mesh(new THREE.RingGeometry(4.6, 5.4, 40),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(HOME.x, player.y + 0.25, HOME.y); scene.add(ring);

  // cans: deterministic scatter, farther = worth more
  let seed = 2068377897; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const canGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.7, 14);
  for (let i = 0; i < 20; i++) {
    const a = rnd() * Math.PI * 2, r = 11 + rnd() * 42;
    const x = THREE.MathUtils.clamp(HOME.x + Math.cos(a) * r, 6, 122);
    const z = THREE.MathUtils.clamp(HOME.y + Math.sin(a) * r, 6, 122);
    const far = r > 32;
    const m = new THREE.Mesh(canGeo, new THREE.MeshStandardMaterial({
      color: far ? 0xffd700 : 0xff8c42, emissive: far ? 0xaa7700 : 0x883300, emissiveIntensity: 1.4 }));
    m.position.set(x, groundY(x, z) + 0.8, z); m.userData = { taken: false, value: far ? 3 : 1, baseY: m.position.y };
    scene.add(m); canMeshes.push(m);
  }
  // 焗米真 3D 模型（骨架+頂點色花紋+雙霧眼，見 jumi3d.js；不用貼圖交差）
  catModel = createJumi3D(THREE);
  cat = catModel.group;
  cat.position.copy(player); cat.rotation.y = catYaw; cat.scale.setScalar(1.35); scene.add(cat);
  prevPlayer.copy(player);

  clock = new THREE.Clock();
  state = 'ready';
  $('loadTxt').textContent = '森林長好了。燈還亮著，衝！';
  const b = $('startBtn'); b.disabled = false; b.textContent = '進森林搶罐頭';
  window.__fogForest = { catInfo: () => catModel.info(),
    catView: (az = 0.6, dist = 5.2, height = 2.0) => { camOverride = { az, dist, height }; },
    catPose: (speed = 0, poseCans = 0, poseFog = 0) => { poseOverride = { speed, cans: poseCans, fog: poseFog }; },
    meshes: () => { const a = []; world.traverse(o => { if (o.isMesh) a.push([o.name, o.geometry?.attributes?.position?.count, o.userData?.layer, !!o.userData?.scenery]); }); return a.sort((x, y) => y[1] - x[1]).slice(0, 12); }, groundY, state: () => ({ state, timeLeft, fog, cans, score, lampsOn, x: player.x, z: player.z, y: player.y }) };
  renderer.setAnimationLoop(tick);
}
function start() {
  state = 'play'; timeLeft = 90; fog = 0; cans = 0; score = 0; lampsOn = 5;
  player.set(HOME.x, groundY(HOME.x, HOME.y), HOME.y);
  canMeshes.forEach(m => { m.visible = true; m.userData.taken = false; });
  lampLights.forEach(l => l.intensity = 60); lampMeshes.forEach(m => m.material.color.set(0xffd27a));
  $('startPanel').style.display = 'none'; $('endPanel').style.display = 'none';
  $('joy').style.display = 'block'; $('homeArrow').style.display = 'block';
  toast('撿罐頭！霧滿就迷路，記得回老樹！');
}
function end(win, title, txt) {
  state = 'end'; score = win ? score : 0;
  $('joy').style.display = 'none'; $('homeArrow').style.display = 'none';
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
      toast(lampsOn > 0 ? `💡 回家燈滅了一盞！剩 ${lampsOn} 盞` : '💡 回家燈全滅了！霧裡找老樹！', 3000);
    }
    // movement (joystick or keys), heavier = slower
    let mx = moveVec.x, mz = moveVec.y;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1; if (keys.ArrowRight || keys.KeyD) mx += 1;
    if (keys.ArrowUp || keys.KeyW) mz -= 1; if (keys.ArrowDown || keys.KeyS) mz += 1;
    const len = Math.hypot(mx, mz);
    if (len > 0.12) {
      const sp = Math.max(3.2, 9.5 - cans * 0.45) * Math.min(1, len);
      // camera-relative: screen up = away from camera (north = -z when heading 0)
      const sin = Math.sin(camHeading), cos = Math.cos(camHeading);
      const wx = (mx * cos - mz * sin) / (len || 1), wz = (mx * sin + mz * cos) / (len || 1);
      player.x = THREE.MathUtils.clamp(player.x + wx * sp * dt, 4, 124);
      player.z = THREE.MathUtils.clamp(player.z + wz * sp * dt, 4, 124);
      heading = Math.atan2(wx, wz);
    }
    player.y += (groundY(player.x, player.z) - player.y) * Math.min(1, dt * 8);
    const distHome = Math.hypot(player.x - HOME.x, player.z - HOME.y);
    // fog: grows away from home + with load, drains inside lamp ring
    if (distHome < 6 && lampsOn > 0) fog = Math.max(0, fog - dt * 7);
    else fog += dt * (0.55 + distHome * 0.028 + cans * 0.16 + (5 - lampsOn) * 0.22);
    scene.fog.density = 0.012 + fog * 0.00055;
    for (const m of canMeshes) {
      if (m.userData.taken) continue;
      m.rotation.y += dt * 2; m.position.y = m.userData.baseY + Math.sin(t * 3 + m.position.x) * 0.18;
      if (Math.hypot(player.x - m.position.x, player.z - m.position.z) < 1.9) {
        m.userData.taken = true; m.visible = false; cans++; score += m.userData.value;
        toast(m.userData.value > 1 ? '🥫 深處金罐 +3！走更慢了…' : '🥫 罐頭 +1', 1300);
      }
    }
    const ang = Math.atan2(HOME.x - player.x, HOME.y - player.z);
    const dirs = ['⬇ 老樹在後面', '↙ 老樹左後', '⬅ 老樹在左邊', '↖ 老樹左前', '⬆ 老樹在前面', '↗ 老樹右前', '➡ 老樹在右邊', '↘ 老樹右後'];
    let rel = ((ang - heading) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    $('homeArrow').textContent = distHome < 6 ? '🏠 到家了！' : dirs[Math.round(rel / (Math.PI / 4)) % 8] + ` ${Math.round(distHome)}m`;
    $('time').textContent = Math.max(0, Math.ceil(timeLeft)) + ' 秒';
    $('fog').textContent = '霧 ' + Math.min(100, Math.round(fog)) + '%' + (fog > 70 ? ' 快迷路！' : '');
    $('fog').style.background = fog > 70 ? '#fca5a5' : '#ffffffe8';
    $('cans').textContent = `罐頭 ${cans} · ${score}分`;
    $('fogfill').style.width = Math.min(100, fog) + '%';
    if (fog >= 100) end(false, '🌫️ 森林把我留下了',
      `霧條滿 100%——你在燈圈外待太久、背了 ${cans} 罐走太慢，迷路了，罐頭全丟、0 分。下次霧過 70% 就回老樹退霧。`);
    else if (timeLeft <= 0) {
      if (distHome < 6 && cans > 0) end(true, '🏠 衝回家了！',
        `背著 ${cans} 罐在燈滅前回到老樹，${score} 分！焗米今晚有罐頭吃。`);
      else if (distHome < 6) end(true, '🏠 安全回家', '一罐都沒拿就回家，0 分。安全，但餓。');
      else end(false, '💡 燈全滅了',
        `90 秒到，你還在離老樹 ${Math.round(distHome)}m 的森林裡，${cans} 罐全丟、0 分。下次提早回頭。`);
    }
  }
  let dh = heading - camHeading; while (dh > Math.PI) dh -= Math.PI * 2; while (dh < -Math.PI) dh += Math.PI * 2;
  camHeading += dh * Math.min(1, dt * 2.5);
  if (cat) {
    const rawSpeed = dt > 0 ? Math.hypot(player.x - prevPlayer.x, player.z - prevPlayer.z) / dt : 0;
    prevPlayer.copy(player);
    catSpeed += (Math.min(rawSpeed, 12) - catSpeed) * Math.min(1, dt * 7);
    let dy = heading - catYaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    catYaw += dy * Math.min(1, dt * 9);
    cat.position.set(player.x, player.y, player.z);
    cat.rotation.y = catYaw;
    if (poseOverride) catModel.update(dt, t, poseOverride.speed, poseOverride.cans, poseOverride.fog);
    else catModel.update(dt, t, catSpeed / 9.5, cans, Math.min(1, fog / 100));
    if (camOverride) {
      const a = catYaw + camOverride.az;
      camera.position.set(player.x + Math.sin(a) * camOverride.dist,
        player.y + camOverride.height, player.z + Math.cos(a) * camOverride.dist);
      camera.lookAt(player.x, player.y + 0.85, player.z);
    } else {
      const back = 8.6, up = 5.4;
      camera.position.lerp(new THREE.Vector3(
        player.x - Math.sin(camHeading) * back, player.y + up, player.z - Math.cos(camHeading) * back), 1 - Math.exp(-dt * 4.5));
      camera.lookAt(player.x, player.y + 1.15, player.z);
    }
  }
  renderer.render(scene, camera);
}
// joystick
const joy = $('joy'), knob = $('knob'); let joyId = null;
function joyMove(e) {
  const r = joy.getBoundingClientRect(), cx = r.left + 64, cy = r.top + 64;
  let dx = (e.clientX - cx) / 48, dy = (e.clientY - cy) / 48;
  const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
  moveVec.set(dx, dy); knob.style.transform = `translate(${dx * 38}px,${dy * 38}px)`;
}
joy.addEventListener('pointerdown', e => { joyId = e.pointerId; joy.setPointerCapture(joyId); joyMove(e); });
joy.addEventListener('pointermove', e => { if (e.pointerId === joyId) joyMove(e); });
const joyEnd = e => { if (e.pointerId === joyId) { joyId = null; moveVec.set(0, 0); knob.style.transform = ''; } };
joy.addEventListener('pointerup', joyEnd); joy.addEventListener('pointercancel', joyEnd);
addEventListener('keydown', e => keys[e.code] = true);
addEventListener('keyup', e => keys[e.code] = false);
addEventListener('resize', () => { if (!camera || !renderer) return; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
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
