// 焗米真 3D 模型（程序化建模，2026-12-19 使用者判 billboard 貼圖敷衍後重做）
// 骨架階層：root → body（呼吸/起伏/側傾）→ head（歪頭）/ ears / tail 鏈 / 四腿三關節。
// 花紋用頂點色畫進幾何：橘虎斑背、白胸白肚白臉頰白爪、額頭 M 紋、尾巴環紋白尾尖。
// 雙眼都霧、程度不同：左眼（+X）整顆奶霧，右眼深琥珀底 + 小塊霧斑。不可修好、不可對稱。
// 前方 = +Z，地面 y=0（爪子底）。不穿衣服；背上的罐頭堆是玩法狀態（背越多堆越高、身體越沉）。

const ORANGE = [0.93, 0.52, 0.15], ORANGE_LT = [0.97, 0.64, 0.28], STRIPE = [0.66, 0.31, 0.06];
const CREAM = [0.99, 0.96, 0.90], WHITE = [1.0, 0.99, 0.96];
const clamp01 = v => Math.max(0, Math.min(1, v));
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// 確定性毛色噪點，讓毛面不是塑膠平色
const grain = (x, y, z) => 0.94 + 0.10 * (Math.sin(x * 61.7 + y * 47.3 + z * 83.1) * 0.5 + 0.5);

function paint(geo, fn) {
  const p = geo.attributes.position, colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const c = fn(p.getX(i), p.getY(i), p.getZ(i)), g = grain(p.getX(i), p.getY(i), p.getZ(i));
    colors[i * 3] = Math.pow(c[0] * g, 2.2); colors[i * 3 + 1] = Math.pow(c[1] * g, 2.2); colors[i * 3 + 2] = Math.pow(c[2] * g, 2.2);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

let THREE;
export function createJumi3D(three) {
  THREE = three;
  // 毛流 bump：程序化條紋噪點，不用外部貼圖
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const cx = cv.getContext('2d'); cx.fillStyle = '#808080'; cx.fillRect(0, 0, 256, 256);
  let s = 12345; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let i = 0; i < 5200; i++) {
    const v = 96 + Math.floor(rnd() * 64);
    cx.strokeStyle = `rgb(${v},${v},${v})`; cx.lineWidth = 1;
    const x = rnd() * 256, y = rnd() * 256, l = 4 + rnd() * 9, a = (rnd() - 0.5) * 0.7;
    cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.sin(a) * l, y + Math.cos(a) * l); cx.stroke();
  }
  const furBump = new THREE.CanvasTexture(cv);
  furBump.wrapS = furBump.wrapT = THREE.RepeatWrapping; furBump.repeat.set(3, 3);

  const fur = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0, bumpMap: furBump, bumpScale: 0.18 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xe77a9b, roughness: 0.55 });
  const pinkInner = new THREE.MeshStandardMaterial({ color: 0xf2a7bb, roughness: 0.7 });
  const darkLine = new THREE.MeshStandardMaterial({ color: 0x5a3312, roughness: 0.8 });
  const whiskerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });

  const root = new THREE.Group(); root.name = 'jumi3d';
  const body = new THREE.Group(); body.name = 'body'; root.add(body);
  const add = (parent, mesh, x = 0, y = 0, z = 0, name = '') => {
    mesh.position.set(x, y, z); if (name) mesh.name = name; parent.add(mesh); return mesh;
  };
  const ellipsoid = (rx, ry, rz, paintFn, w = 40, h = 30) => {
    const g = new THREE.SphereGeometry(1, w, h); g.scale(rx, ry, rz);
    if (paintFn) paint(g, paintFn);
    return new THREE.Mesh(g, fur);
  };

  // ── 軀幹：前胸寬、腰收、臀圓；頂點色分橘背/白肚/虎斑 ──
  const torsoPaint = (x, y, z) => {
    let c = mix3(ORANGE_LT, ORANGE, smooth(-0.1, 0.34, y));
    const stripe = smooth(0.45, 0.85, Math.sin(z * 15.5 + Math.abs(x) * 3.0) * 0.5 + 0.5) * smooth(-0.05, 0.18, y);
    c = mix3(c, STRIPE, stripe * 0.9);
    const belly = smooth(0.10, -0.16, y) + smooth(0.30, 0.52, z) * smooth(0.16, -0.02, y); // 白肚 + 白胸往上爬
    return mix3(c, CREAM, clamp01(belly));
  };
  const torso = add(body, ellipsoid(0.335, 0.315, 0.58, torsoPaint, 48, 36), 0, 0.63, -0.02, 'torso');
  // 胸腔與臀部量感（不是一顆膠囊）
  add(body, ellipsoid(0.325, 0.325, 0.34, torsoPaint), 0, 0.64, 0.30, 'chest');
  add(body, ellipsoid(0.345, 0.335, 0.36, torsoPaint), 0, 0.65, -0.34, 'hips');
  // 肩胛與大腿根的肌肉隆起
  for (const sx of [-1, 1]) {
    add(body, ellipsoid(0.13, 0.21, 0.22, torsoPaint, 28, 22), sx * 0.23, 0.60, 0.34, 'shoulder');
    add(body, ellipsoid(0.155, 0.24, 0.28, torsoPaint, 28, 22), sx * 0.24, 0.60, -0.38, 'thigh');
  }
  // 脖子 + 臉頰鬃毛領（白圍脖）
  const neck = add(body, ellipsoid(0.24, 0.25, 0.24, (x, y, z) =>
    mix3(mix3(ORANGE, CREAM, smooth(0.05, -0.14, y)), CREAM, smooth(0.02, 0.18, z) * 0.8)), 0, 0.80, 0.52, 'neck');
  const ruff = add(body, ellipsoid(0.33, 0.31, 0.15, (x, y, z) =>
    mix3(ORANGE_LT, CREAM, smooth(0.12, -0.18, y))), 0, 0.86, 0.50, 'ruff');

  // ── 頭：圓大頭、寬臉頰、短口鼻 ──
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, 0.94, 0.70); body.add(head);
  const headPaint = (x, y, z) => {
    let c = mix3(ORANGE_LT, ORANGE, smooth(-0.05, 0.30, y));
    // 額頭 M 紋：三條深紋
    const mStripe = smooth(0.75, 0.98, Math.cos(x * 26) * 0.5 + 0.5) * smooth(0.10, 0.24, y) * smooth(0.05, 0.22, z);
    c = mix3(c, STRIPE, mStripe * 0.8);
    // 臉頰橫紋
    const cheek = smooth(0.7, 0.95, Math.sin(y * 34 + Math.abs(x) * 6) * 0.5 + 0.5) * smooth(0.18, 0.30, Math.abs(x)) * smooth(-0.16, 0.02, y);
    c = mix3(c, STRIPE, cheek * 0.55);
    // 白臉：口鼻、臉頰下半、額心白道往上
    const muzzle = smooth(0.10, 0.26, z) * smooth(0.06, -0.10, y);
    const blaze = smooth(0.10, 0.03, Math.abs(x)) * smooth(0.12, 0.28, z) * smooth(0.30, 0.02, y);
    const jaw = smooth(-0.08, -0.24, y);
    return mix3(c, WHITE, clamp01(Math.max(muzzle, blaze, jaw * 0.9)));
  };
  add(head, ellipsoid(0.365, 0.335, 0.32, headPaint, 48, 36), 0, 0, 0, 'skull');
  for (const sx of [-1, 1]) // 圓臉頰
    add(head, ellipsoid(0.18, 0.17, 0.17, headPaint, 28, 22), sx * 0.21, -0.11, 0.09, 'cheek');
  // 口鼻：兩瓣白嘴 + 下巴
  for (const sx of [-1, 1])
    add(head, ellipsoid(0.10, 0.08, 0.09, () => WHITE, 24, 18), sx * 0.07, -0.15, 0.235, 'muzzle');
  add(head, ellipsoid(0.09, 0.06, 0.08, () => WHITE, 20, 14), 0, -0.235, 0.20, 'chin');
  // 鼻子：粉色倒三角（壓扁的錐體）+ 人中 + 嘴弧線
  const nose = add(head, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.04, 3), pink), 0, -0.085, 0.315, 'nose');
  nose.rotation.set(Math.PI / 2 + 0.35, 0, Math.PI); nose.scale.set(1.25, 1, 0.55);
  const tube = (pts, r, mat, name) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
    return add(head, new THREE.Mesh(new THREE.TubeGeometry(curve, 20, r, 6), mat), 0, 0, 0, name);
  };
  tube([[0, -0.105, 0.315], [0, -0.155, 0.32]], 0.006, darkLine, 'philtrum');
  for (const sx of [-1, 1])
    tube([[0, -0.155, 0.32], [sx * 0.05, -0.185, 0.315], [sx * 0.095, -0.165, 0.295]], 0.006, darkLine, 'mouth');
  // 鬍鬚：每側四根彎管 + 眉上兩根
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const y0 = -0.10 - i * 0.028, droop = -0.02 - i * 0.045;
      tube([[sx * 0.10, y0, 0.30], [sx * 0.30, y0 + 0.03, 0.34], [sx * 0.52, y0 + droop, 0.30]], 0.0035, whiskerMat, 'whisker');
    }
    for (let i = 0; i < 2; i++)
      tube([[sx * 0.14, 0.20, 0.24], [sx * 0.30, 0.30 + i * 0.03, 0.26], [sx * 0.44, 0.34 + i * 0.04, 0.20]], 0.003, whiskerMat, 'browWhisker');
  }

  // ── 眼睛：雙眼都霧、程度不同（左眼整顆奶霧，右眼小塊霧斑）──
  const EYE_CLOUD = { left: 1.0, right: 0.35 };
  const eyeGroups = [];
  function makeEye(sx, cloud) {
    const g = new THREE.Group(); g.position.set(sx * 0.155, 0.05, 0.275); g.name = sx > 0 ? 'eye-left' : 'eye-right';
    const irisMat = new THREE.MeshStandardMaterial({
      color: cloud > 0.8 ? 0x8fa8b8 : 0x7a521f, roughness: 0.18, metalness: 0.05 });
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.074, 28, 22), irisMat);
    iris.scale.set(1, 1.08, 0.55); iris.name = 'iris'; g.add(iris);
    // 瞳孔（霧眼下只剩淡淡影子；小霧眼還看得到直瞳）
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.030, 18, 14),
      new THREE.MeshStandardMaterial({ color: 0x14100c, roughness: 0.3, transparent: true, opacity: cloud > 0.8 ? 0.35 : 0.95 }));
    pupil.scale.set(0.45, 1.25, 0.3); pupil.position.z = 0.028; pupil.name = 'pupil'; g.add(pupil);
    // 霧：奶白藍霧蓋。整顆霧 = 大蓋全覆；小塊霧 = 偏上小蓋，只遮一部分
    const fogMat = new THREE.MeshStandardMaterial({
      color: 0xd7e6ef, roughness: 0.32, transparent: true, opacity: cloud > 0.8 ? 0.97 : 0.92,
      emissive: 0x39505e, emissiveIntensity: 0.35 });
    const fogCap = new THREE.Mesh(new THREE.SphereGeometry(cloud > 0.8 ? 0.077 : 0.046, 28, 22), fogMat);
    fogCap.scale.set(1, 1.08, 0.5);
    fogCap.position.set(cloud > 0.8 ? 0 : sx * -0.018, cloud > 0.8 ? 0 : 0.026, 0.016);
    fogCap.name = 'eye-fog'; fogCap.userData.cloud = cloud; g.add(fogCap);
    // 高光小點（霧眼也有微光，不是死魚眼）
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: cloud > 0.8 ? 0.55 : 0.95 }));
    glint.position.set(0.022, 0.028, 0.040); glint.name = 'glint'; g.add(glint);
    // 眼線：上眼瞼弧（橘色壓邊，讓眼睛嵌進臉而不是貼上去）
    const lid = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.018, 10, 24, Math.PI * 0.95),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, bumpMap: furBump, bumpScale: 0.18 }));
    paint(lid.geometry, () => ORANGE);
    lid.position.z = 0.012; lid.rotation.z = Math.PI * 0.03; lid.name = 'eyelid'; g.add(lid);
    head.add(g); eyeGroups.push(g); return g;
  }
  makeEye(1, EYE_CLOUD.left);   // 左眼整顆奶霧
  makeEye(-1, EYE_CLOUD.right); // 右眼小塊霧

  // ── 耳朵：短寬三角耳，粉內耳，耳尖微圓 ──
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group(); ear.position.set(sx * 0.21, 0.27, -0.02);
    ear.rotation.z = sx * -0.28; ear.rotation.x = -0.10; ear.name = sx > 0 ? 'ear-left' : 'ear-right';
    const outerGeo = new THREE.ConeGeometry(0.165, 0.26, 24, 6);
    outerGeo.scale(1, 1, 0.48);
    // 耳背橘、耳緣深一點
    paint(outerGeo, (x, y, z) => mix3(ORANGE, STRIPE, smooth(0.05, 0.15, y) * 0.5 + smooth(0.0, -0.06, z) * 0.3));
    const outer = new THREE.Mesh(outerGeo, fur); outer.position.y = 0.13; outer.name = 'ear-outer'; ear.add(outer);
    const innerGeo = new THREE.ConeGeometry(0.105, 0.18, 20, 4); innerGeo.scale(1, 1, 0.30);
    const inner = new THREE.Mesh(innerGeo, pinkInner);
    inner.position.set(0, 0.10, 0.045); inner.name = 'ear-inner'; ear.add(inner);
    // 耳內白絨毛小簇
    const tuftGeo = new THREE.ConeGeometry(0.045, 0.13, 12); tuftGeo.scale(1, 1, 0.4);
    paint(tuftGeo, () => CREAM);
    const tuft = new THREE.Mesh(tuftGeo, fur); tuft.position.set(sx * -0.02, 0.06, 0.07); tuft.rotation.z = sx * 0.3;
    tuft.name = 'ear-tuft'; ear.add(tuft);
    head.add(ear); ears.push({ g: ear, sx, baseZ: ear.rotation.z });
  }
  // 臉頰側毛尖（讓頭不是光滑球）
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
    const g = new THREE.ConeGeometry(0.042, 0.12, 10); g.scale(1, 1, 0.45);
    paint(g, () => mix3(ORANGE_LT, CREAM, i * 0.3));
    const spike = new THREE.Mesh(g, fur);
    spike.position.set(sx * (0.32 + i * 0.012), -0.10 - i * 0.09, 0.02 - i * 0.03);
    spike.rotation.z = sx * (1.85 + i * 0.18); spike.name = 'cheek-fur'; head.add(spike);
  }

  // ── 腿：三關節（髖/肩 → 膝/肘 → 爪），白襪、趾線、粉肉墊 ──
  const legs = [];
  function makeLeg(sx, front) {
    const hip = new THREE.Group();
    hip.position.set(sx * (front ? 0.21 : 0.24), 0.56, front ? 0.36 : -0.38);
    hip.name = (front ? 'leg-front-' : 'leg-hind-') + (sx > 0 ? 'left' : 'right');
    const upperPaint = (x, y, z) => {
      let c = mix3(ORANGE_LT, ORANGE, smooth(-0.1, 0.2, y));
      const band = smooth(0.6, 0.95, Math.sin(y * 26) * 0.5 + 0.5) * 0.5;
      return mix3(c, STRIPE, band);
    };
    const upperGeo = new THREE.CapsuleGeometry(front ? 0.10 : 0.125, 0.19, 8, 18);
    paint(upperGeo, upperPaint);
    const upper = new THREE.Mesh(upperGeo, fur); upper.position.y = -0.15; upper.name = 'upper-leg'; hip.add(upper);
    const knee = new THREE.Group(); knee.position.y = -0.30; knee.name = 'knee'; hip.add(knee);
    const lowerGeo = new THREE.CapsuleGeometry(0.075, 0.15, 8, 16);
    paint(lowerGeo, (x, y) => mix3(mix3(ORANGE_LT, STRIPE, smooth(0.6, 0.95, Math.sin(y * 30) * 0.5 + 0.5) * 0.45),
      WHITE, smooth(0.02, -0.10, y))); // 白襪
    const lower = new THREE.Mesh(lowerGeo, fur); lower.position.y = -0.11; lower.name = 'lower-leg'; knee.add(lower);
    const paw = ellipsoid(0.10, 0.07, 0.13, () => WHITE, 24, 18);
    paw.position.set(0, -0.235, 0.04); paw.name = 'paw'; knee.add(paw);
    for (let i = -1; i <= 1; i++) { // 趾線
      const toe = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.045, 4, 8), darkLine);
      toe.position.set(i * 0.038, -0.215, 0.125); toe.rotation.x = 1.15; toe.name = 'toe-line'; knee.add(toe);
    }
    const bean = ellipsoid(0.045, 0.02, 0.055, () => [0.91, 0.48, 0.61], 16, 12);
    bean.material = pink; bean.position.set(0, -0.295, 0.03); bean.name = 'paw-bean'; knee.add(bean);
    body.add(hip);
    const leg = { hip, knee, front, sx, phase: (front === (sx > 0)) ? 0 : Math.PI }; // 對角步態
    legs.push(leg); return leg;
  }
  makeLeg(1, true); makeLeg(-1, true); makeLeg(1, false); makeLeg(-1, false);

  // ── 尾巴：七節鏈，環紋，白尾尖，波浪擺動 ──
  const tailSegs = [];
  let tailParent = body, tailPos = new THREE.Vector3(0, 0.72, -0.62);
  for (let i = 0; i < 7; i++) {
    const seg = new THREE.Group(); seg.position.copy(tailPos); seg.name = 'tail-' + i;
    const r = 0.085 - i * 0.007;
    const g = new THREE.CapsuleGeometry(r, 0.13, 8, 16);
    paint(g, (x, y) => {
      if (i >= 5) return mix3(ORANGE_LT, WHITE, smooth(0.0, 0.09, y) * (i === 6 ? 1 : 0.55));
      return mix3(ORANGE, STRIPE, (i % 2 === 0) ? 0.55 : 0.05);
    });
    const mesh = new THREE.Mesh(g, fur); mesh.position.y = 0.085; mesh.name = 'tail-mesh'; seg.add(mesh);
    tailParent.add(seg); tailSegs.push(seg);
    tailParent = seg; tailPos = new THREE.Vector3(0, 0.155, 0);
  }

  // ── 背上罐頭堆：玩法狀態可視化（背越多堆越高、身體越沉、尾巴越垂）──
  const canPile = new THREE.Group(); canPile.position.set(0, 0.99, -0.05); canPile.name = 'can-pile'; body.add(canPile);
  const canBody = new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.35, metalness: 0.75 });
  const canLabel = new THREE.MeshStandardMaterial({ color: 0xff8c42, roughness: 0.5, emissive: 0x662200, emissiveIntensity: 0.7 });
  const pileCans = [];
  const pileSlots = [[0, 0, 0.10], [-0.13, 0, -0.10], [0.13, 0, -0.12], [-0.07, 0.17, -0.02], [0.08, 0.17, -0.04], [0, 0.34, -0.03]];
  for (const [px, py, pz] of pileSlots) {
    const can = new THREE.Group(); can.position.set(px, py, pz);
    const tin = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.15, 18), canBody); tin.name = 'pile-can'; can.add(tin);
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.103, 0.103, 0.085, 18, 1, true), canLabel); can.add(label);
    const lidTop = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.012, 18), canBody);
    lidTop.position.y = 0.078; can.add(lidTop);
    can.rotation.set((rnd() - 0.5) * 0.25, rnd() * 3, (rnd() - 0.5) * 0.25);
    can.visible = false; canPile.add(can); pileCans.push(can);
  }

  // 接地軟影 + 暖色補光（夜森林裡模型要有體積，不是剪影）
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.78, 28),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; blob.scale.set(0.85, 1.25, 1); blob.name = 'contact-shadow';
  root.add(blob);
  const rim = new THREE.PointLight(0xffc98a, 5, 9, 2); rim.position.set(1.6, 2.2, 1.8); rim.name = 'cat-rim-light'; root.add(rim);
  const fill = new THREE.PointLight(0x9fc4ff, 3, 8, 2); fill.position.set(-1.8, 1.4, -1.2); root.add(fill);

  let gait = 0, blinkT = 0, earTwitchT = 2.4, maxLegSwing = 0;
  function update(dt, t, speed01, cans, fog01) {
    const moving = clamp01(speed01);
    gait += dt * (2.2 + moving * 9.5) * (moving > 0.03 ? 1 : 0);
    const load = clamp01(cans / 8);
    // 身體：步態起伏 + 呼吸 + 負重下沉
    const bob = Math.abs(Math.sin(gait)) * 0.045 * moving;
    const breath = Math.sin(t * 2.1) * 0.012 * (1 - moving);
    body.position.y = bob + breath - load * 0.05;
    body.rotation.z = Math.sin(gait) * 0.055 * moving;
    body.rotation.x = Math.sin(gait * 2) * 0.03 * moving + load * 0.06; // 背重前傾
    torso.scale.set(1 + breath * 0.7, 1 + breath, 1);
    // 腿：對角小跑，擺動期屈膝，站立時微分開
    for (const leg of legs) {
      const ph = gait + leg.phase;
      const swing = Math.sin(ph) * 0.62 * moving;
      leg.hip.rotation.x = swing + (leg.front ? 0.02 : -0.04) * (1 - moving);
      maxLegSwing = Math.max(maxLegSwing, Math.abs(swing));
      const lift = Math.max(0, Math.sin(ph + 0.9)) * moving;
      leg.knee.rotation.x = (leg.front ? -1 : 1) * (0.08 + lift * 0.85) * (0.25 + moving * 0.75);
      leg.hip.rotation.z = leg.sx * 0.03 * (1 - moving);
    }
    // 頭：招牌歪頭看世界，霧越濃歪越厲害；走動時點頭
    head.rotation.z = 0.17 + fog01 * 0.16 + Math.sin(t * 0.9) * 0.045;
    head.rotation.x = -0.06 + Math.sin(gait * 2 + 0.6) * 0.05 * moving + load * 0.10;
    head.rotation.y = Math.sin(t * 0.55) * 0.14 * (1 - moving) + Math.sin(gait) * 0.05 * moving;
    head.position.y = 0.94 + Math.sin(gait * 2) * 0.018 * moving - load * 0.03;
    // 眨眼（霧眼也眨，活的）
    blinkT += dt;
    const blinkPhase = blinkT % 3.9;
    const lidScale = blinkPhase > 3.72 ? Math.max(0.12, Math.abs(blinkPhase - 3.81) / 0.09) : 1;
    for (const e of eyeGroups) e.scale.y = lidScale;
    // 耳朵：霧濃時壓低，偶爾抖一下聽聲音
    earTwitchT -= dt; if (earTwitchT < -0.28) earTwitchT = 2 + (Math.sin(t * 12.9898) * 0.5 + 0.5) * 3.5;
    const twitch = earTwitchT < 0 ? Math.sin((earTwitchT + 0.28) / 0.28 * Math.PI) * 0.35 : 0;
    ears[0].g.rotation.z = ears[0].baseZ - fog01 * 0.30 + twitch;
    ears[1].g.rotation.z = ears[1].baseZ + fog01 * 0.30;
    ears[0].g.rotation.x = ears[1].g.rotation.x = -0.10 - fog01 * 0.35 - moving * 0.12;
    // 尾巴：高高翹起波浪擺，背重/霧濃時垂下來
    const tailLift = -0.55 + load * 0.55 + fog01 * 0.40;
    tailSegs.forEach((seg, i) => {
      seg.rotation.x = (i === 0 ? tailLift : 0.24 - load * 0.06) + Math.sin(t * 2.6 - i * 0.75) * 0.07;
      seg.rotation.z = Math.sin(t * 2.2 - i * 0.65) * (0.10 + moving * 0.08);
    });
    // 罐頭堆
    pileCans.forEach((can, i) => { can.visible = i < Math.min(cans, pileCans.length); });
    canPile.rotation.z = Math.sin(gait) * 0.08 * moving;
    canPile.rotation.x = Math.sin(gait * 2 + 1) * 0.05 * moving;
    canPile.position.y = 0.99 - load * 0.03;
    blob.material.opacity = 0.38 - bob * 1.6;
    const bs = 1 - bob * 0.9; blob.scale.set(0.85 * bs, 1.25 * bs, 1);
  }

  function info() {
    let meshes = 0, verts = 0; const names = [];
    root.traverse(o => {
      if (o.isMesh) { meshes++; verts += o.geometry?.attributes?.position?.count || 0; if (o.name) names.push(o.name); }
      if (o.isSprite) names.push('SPRITE!');
    });
    return { meshes, verts, eyeCloud: { ...EYE_CLOUD }, gait, maxLegSwing: +maxLegSwing.toFixed(3), legAngles: legs.map(l => +l.hip.rotation.x.toFixed(3)), names };
  }
  return { group: root, body, head, legs, ears, tailSegs, update, info };
}
