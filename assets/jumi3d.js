/* 焗米 3D 程序化模型 MVP（壩壩工程 + 變變美術，依 Gemini 討論）
   - 有機變形球：SphereGeometry 逐頂點塑形（梨形身、腮幫頭、圓角掌），不用 AI image-to-3D
   - CanvasTexture 512 橘白花紋（肚白、背紋、額紋、斑點），不靠幾何條紋
   - 一深眼 + 一霧藍白內障眼：獨立眼球，白內障眼霧面半透 + 霧層，永遠不「修好」
   - MeshToonMaterial 4 階 gradient + Fresnel rim shell（只頭/身兩層，不做 fur shell 全身）
   - idle / dance 狀態，spring squash（彈簧壓扁回彈），歪頭 0.24 是看清楚不是賣萌
   - 不穿衣服。真焗米。
   用法：
     var cat = Jumi3DModel.createJumi();          // THREE.Group，腳底 y=0，身高約 2.9
     scene.add(cat);
     cat.userData.setState('dance');              // 'idle' | 'dance'
     cat.userData.update(tSeconds, dtSeconds);    // 每幀呼叫（不呼叫也靜態可看）
     cat.userData.poke(1);                        // squash 衝量
   相容舊介面：cat.userData.parts = {root, body, head, armL, armR, legL, legR, tail, ears}
   選項：createJumi({fur:0x..., furDark:0x..., cataract:true, scale:1}) */
(function () {
  'use strict';

  /* ---------- CanvasTexture 512 橘白花紋 ---------- */
  function hex(c) { return '#' + ('000000' + c.toString(16)).slice(-6); }
  function makeFurTexture(fur, furDark, kind) {
    var S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
    var g = cv.getContext('2d');
    /* Sphere UV：+z 正面在 u=0.25，背面 u=0.75；v=0 頂、v=1 底（canvas y 相反） */
    g.fillStyle = hex(fur); g.fillRect(0, 0, S, S);
    /* 毛流底噪：細短弧線，深淺交錯 */
    var seed = kind === 'head' ? 7 : 13;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 2600; i++) {
      var x = rnd() * S, y = rnd() * S, l = 6 + rnd() * 14;
      g.strokeStyle = rnd() > 0.5 ? 'rgba(255,214,160,0.16)' : 'rgba(160,84,20,0.07)';
      g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y + l * 0.6, x, y + l); g.stroke();
    }
    /* 背部深色虎紋（u≈0.75 背面，橫向波浪帶） */
    g.fillStyle = hex(furDark);
    var bands = kind === 'head' ? 0 : 5;
    for (var b = 0; b < bands; b++) {
      var by = 90 + b * 78;
      g.globalAlpha = 0.36;
      g.beginPath();
      for (var bx = 0; bx <= 10; bx++) {
        var px = 250 + bx * 26, py = by + Math.sin(bx * 1.3 + b) * 10;
        if (bx === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      for (var bx2 = 10; bx2 >= 0; bx2--) g.lineTo(250 + bx2 * 26, by + 26 + Math.sin(bx2 * 1.3 + b) * 10);
      g.closePath(); g.fill();
    }
    g.globalAlpha = 1;
    if (kind === 'body') {
      /* 白肚：正面 u=0.25 → x=128，大橢圓，邊緣毛茸茸鋸齒 */
      g.fillStyle = '#fff6ec';
      g.beginPath();
      for (var a = 0; a <= 40; a++) {
        var t = a / 40 * Math.PI * 2;
        var rr = 1 + Math.sin(t * 9) * 0.045 + Math.sin(t * 17) * 0.03;
        var ex = 128 + Math.cos(t) * 92 * rr, ey = 330 + Math.sin(t) * 168 * rr;
        if (a === 0) g.moveTo(ex, ey); else g.lineTo(ex, ey);
      }
      g.closePath(); g.fill();
      /* 肚緣橘色小斑點 */
      g.fillStyle = hex(furDark); g.globalAlpha = 0.5;
      for (var s2 = 0; s2 < 14; s2++) {
        var sa = rnd() * Math.PI * 2;
        g.beginPath();
        g.ellipse(128 + Math.cos(sa) * 96, 330 + Math.sin(sa) * 172, 7, 4, sa, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    } else {
      /* 頭：白口鼻區（正面下方）+ 額頭三紋 + 腮邊白 */
      g.fillStyle = '#fff6ec';
      g.beginPath(); g.ellipse(128, 392, 104, 92, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(52, 330, 42, 66, 0.4, 0, 7); g.fill();
      g.beginPath(); g.ellipse(204, 330, 42, 66, -0.4, 0, 7); g.fill();
      g.fillStyle = hex(furDark); g.globalAlpha = 0.75;
      [-34, 0, 34].forEach(function (dx) {
        g.beginPath();
        g.moveTo(128 + dx - 9, 58); g.lineTo(128 + dx + 9, 58);
        g.lineTo(128 + dx + 4, 148); g.lineTo(128 + dx - 4, 148);
        g.closePath(); g.fill();
      });
      g.globalAlpha = 1;
    }
    var tex = new THREE.CanvasTexture(cv);
    /* AI fur texture blend (batch4): soft overlay, canvas markings stay */
    try{var _img=new Image();_img.onload=function(){g.globalAlpha=0.28;g.globalCompositeOperation='overlay';g.drawImage(_img,0,0,S,S);g.globalAlpha=1;g.globalCompositeOperation='source-over';tex.needsUpdate=true;};_img.src='/assets/textures/tex-fur.webp';}catch(e){}
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  /* ---------- toon gradient + Fresnel rim ---------- */
  var _grad = null;
  function gradientMap() {
    if (_grad) return _grad;
    var data = new Uint8Array([168, 208, 238, 255]); /* 抬亮暗階: 舊90讓橘毛變深棕 */
    _grad = new THREE.DataTexture(data, 4, 1, THREE.LuminanceFormat);
    _grad.minFilter = _grad.magFilter = THREE.NearestFilter;
    _grad.needsUpdate = true;
    return _grad;
  }
  function toon(opts) {
    opts = opts || {}; opts.gradientMap = gradientMap();
    if (opts.emissive == null) opts.emissive = 0x331a05; /* 暖色自發光補暗部, 不吃燈光也亮 */
    if (opts.emissiveIntensity == null) opts.emissiveIntensity = 0.55;
    return new THREE.MeshToonMaterial(opts);
  }
  var RIM_VERT = 'varying vec3 vN; varying vec3 vV;' +
    'void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);' +
    ' vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);' +
    ' gl_Position = projectionMatrix * mv; }';
  var RIM_FRAG = 'varying vec3 vN; varying vec3 vV; uniform vec3 uColor; uniform float uPow;' +
    'void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPow);' +
    ' gl_FragColor = vec4(uColor, f * 0.30); }';
  function addRim(mesh, color) {
    var shell = new THREE.Mesh(mesh.geometry, new THREE.ShaderMaterial({
      vertexShader: RIM_VERT, fragmentShader: RIM_FRAG,
      uniforms: { uColor: { value: new THREE.Color(color || 0xffd9a0) }, uPow: { value: 3.4 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    shell.scale.setScalar(1.035);
    mesh.add(shell);
    return shell;
  }

  /* ---------- 有機變形球 ---------- */
  function organic(r, w, h, deform) {
    var geo = new THREE.SphereGeometry(r, w || 40, h || 28);
    var pos = geo.attributes.position, v = new THREE.Vector3();
    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      deform(v, r);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }
  function smooth(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  function createJumi(opts) {
    opts = opts || {};
    var fur = opts.fur != null ? opts.fur : 0xf59b3c;
    var furDark = opts.furDark != null ? opts.furDark : 0xd97a1f;
    var cataract = opts.cataract !== false;
    var WHITE = 0xfff6ec, PINK = 0xff9eb5;

    var bodyTex = makeFurTexture(fur, furDark, 'body');
    var headTex = makeFurTexture(fur, furDark, 'head');
    var furMat = toon({ map: bodyTex });
    var headMat = toon({ map: headTex });
    var plainFur = toon({ color: fur });
    var darkFur = toon({ color: furDark });
    var whiteMat = toon({ color: WHITE });
    var pinkMat = toon({ color: PINK });

    function mesh(geo, material, x, y, z) {
      var m = new THREE.Mesh(geo, material);
      m.position.set(x || 0, y || 0, z || 0);
      m.castShadow = true;
      return m;
    }

    var root = new THREE.Group();           /* bounce / spin */
    var body = new THREE.Group();           /* squash / flip */
    root.add(body);
    var P = { root: root, body: body };

    /* 身：梨形，肚子往前鼓、肩收窄、底部壓平坐穩 */
    var torsoGeo = organic(0.64, 44, 32, function (v, r) {
      var ny = v.y / r;                                   /* -1..1 */
      var pear = 1 + 0.16 * smooth(0.2, -0.9, ny);        /* 下寬上窄 */
      v.x *= pear * 1.02;
      v.z *= pear * 0.94;
      if (v.z > 0) v.z += 0.10 * r * smooth(0.5, -0.6, ny) * (v.z / r); /* 肚前鼓 */
      v.y *= 1.14;
      if (ny < -0.82) v.y = -0.82 * r * 1.14 - ( -0.82 - ny) * r * 0.25; /* 底壓平 */
    });
    var torso = mesh(torsoGeo, furMat, 0, 1.02, 0);
    body.add(torso); addRim(torso, 0xffc98a);
    P.torso = torso;

    /* 頭：腮幫往兩側下垂、額頭微平、下巴收 */
    var head = new THREE.Group();
    head.position.set(0, 2.06, 0.06);
    head.rotation.z = 0.24;                               /* 歪頭看清楚 */
    body.add(head); P.head = head;
    var skullGeo = organic(0.56, 44, 32, function (v, r) {
      var ny = v.y / r, nx = v.x / r;
      var cheek = smooth(0.25, -0.55, ny) * smooth(0.25, 0.95, Math.abs(nx));
      v.x *= 1.10 + cheek * 0.16;                         /* 腮幫外擴 */
      v.y -= cheek * 0.10 * r;                            /* 腮幫下垂 */
      v.y *= 0.95;
      if (ny > 0.72) v.y -= (ny - 0.72) * r * 0.35;       /* 額頭微平 */
      if (v.z > 0 && ny < -0.35) v.z *= 0.92;             /* 下巴收 */
      v.z *= 0.96;
    });
    var skull = mesh(skullGeo, headMat, 0, 0, 0);
    head.add(skull); addRim(skull, 0xffd9a0);
    P.skull = skull;

    /* 口鼻：圓角凸出 + 粉鼻 + 張口小牙（張牙） */
    var muzzle = mesh(organic(0.26, 32, 22, function (v, r) {
      v.x *= 1.22; v.y *= 0.72; if (v.z > 0) v.z *= 0.92;
    }), whiteMat, 0, -0.21, 0.42);
    head.add(muzzle);
    var nose = mesh(organic(0.075, 20, 14, function (v) { v.x *= 1.3; v.y *= 0.78; }),
      toon({ color: 0xff6b8a }), 0, -0.11, 0.63);
    head.add(nose);
    var mouth = mesh(organic(0.125, 24, 16, function (v) { v.x *= 1.05; v.y *= 0.9; v.z *= 0.5; }),
      toon({ color: 0x6b2237 }), 0, -0.345, 0.555);
    head.add(mouth); P.mouth = mouth;
    [-1, 1].forEach(function (s) {
      var fang = mesh(new THREE.ConeGeometry(0.034, 0.13, 10), whiteMat, s * 0.09, -0.335, 0.63);
      fang.rotation.x = Math.PI;
      head.add(fang);
    });
    /* 鬍鬚 */
    var whiskerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });
    [-1, 1].forEach(function (s) {
      for (var wi = 0; wi < 3; wi++) {
        var w = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.003, 0.52, 5), whiskerMat);
        w.position.set(s * 0.42, -0.16 - wi * 0.055, 0.52);
        w.rotation.z = s * (Math.PI / 2 - 0.16 + wi * 0.17);
        w.rotation.y = -s * 0.35;
        head.add(w);
      }
    });

    /* 眼：兩眼都霧程度不同。左深眼為主+內下側小塊灰霧；右整片深藍灰霧白內障，不修好 */
    function eye(side, isCataract) {
      var gEye = new THREE.Group();
      gEye.position.set(side * 0.225, 0.10, 0.47);
      var ballGeo = organic(0.105, 28, 20, function (v) { v.y *= 1.22; v.z *= 0.72; });
      var ball;
      if (isCataract) {
        ball = mesh(ballGeo, toon({ color: 0x5f7688, transparent: true, opacity: 0.98 }), 0, 0, 0);
        var fog = mesh(organic(0.118, 28, 20, function (v) { v.y *= 1.18; v.z *= 0.55; }),
          toon({ color: 0xa9bfcc, transparent: true, opacity: 0.5, depthWrite: false }), 0, 0, 0.018);
        fog.castShadow = false;
        gEye.add(ball, fog);
      } else {
        ball = mesh(ballGeo, new THREE.MeshStandardMaterial({
          color: 0x2a1a12, roughness: 0.18, metalness: 0.05
        }), 0, 0, 0);
        var iris = mesh(organic(0.052, 22, 16, function (v) { v.y *= 1.25; v.z *= 0.4; }),
          new THREE.MeshStandardMaterial({ color: 0x4a2c10, roughness: 0.3 }), 0, 0, 0.052);
        var shine = mesh(new THREE.SphereGeometry(0.028, 12, 10),
          new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.032, 0.05, 0.072);
        shine.castShadow = false;
        // 深眼也不是全清澈: 內下側一小塊灰霧 (真照片規格)
        var patch = mesh(organic(0.04, 18, 14, function (v) { v.y *= 1.1; v.z *= 0.4; }),
          toon({ color: 0xaebfcc, transparent: true, opacity: 0.55, depthWrite: false }), 0.038, -0.042, 0.062);
        patch.castShadow = false;
        gEye.add(ball, iris, shine, patch);
      }
      head.add(gEye);
      return gEye;
    }
    P.eyeL = eye(-1, false);
    P.eyeR = eye(1, cataract);

    /* 耳：圓角三角（變形球拉尖），粉內耳 */
    P.ears = [];
    [-1, 1].forEach(function (s) {
      var ear = new THREE.Group();
      ear.position.set(s * 0.37, 0.44, -0.02);
      ear.rotation.z = -s * 0.26;
      var outerGeo = organic(0.24, 28, 20, function (v, r) {
        var ny = v.y / r;
        var taper = 1 - smooth(-0.2, 1, ny) * 0.78;       /* 往上收尖但圓角 */
        v.x *= taper; v.z *= 0.42 * (1 - smooth(0, 1, ny) * 0.4);
        v.y *= 1.25;
      });
      var outer = mesh(outerGeo, plainFur, 0, 0.10, 0);
      var inner = mesh(organic(0.15, 22, 16, function (v, r) {
        var ny = v.y / r, taper = 1 - smooth(-0.2, 1, ny) * 0.75;
        v.x *= taper; v.z *= 0.3; v.y *= 1.2;
      }), pinkMat, 0, 0.06, 0.075);
      ear.add(outer, inner);
      head.add(ear); P.ears.push(ear);
    });

    /* 手臂：圓角掌 + 爪（舞爪），肩為樞紐 */
    function makeArm(side) {
      var sh = new THREE.Group();
      sh.position.set(side * 0.58, 1.40, 0.06);
      var armGeo = organic(0.16, 26, 20, function (v, r) {
        var ny = v.y / r;
        v.y *= 2.1;
        var taper = 1 - smooth(0.3, 1, ny) * 0.25 + smooth(-0.4, -1, ny) * 0.15;
        v.x *= taper; v.z *= taper;
      });
      var arm = mesh(armGeo, plainFur, 0, 0.32, 0);
      sh.add(arm);
      var pawGeo = organic(0.185, 28, 20, function (v) { v.y *= 0.92; v.z *= 1.05; });
      var paw = mesh(pawGeo, whiteMat, 0, 0.70, 0.02);
      sh.add(paw);
      for (var c = -1; c <= 1; c++) {
        var claw = mesh(new THREE.ConeGeometry(0.027, 0.13, 8), whiteMat, c * 0.09, 0.88, 0.06);
        claw.rotation.x = 0.4;
        sh.add(claw);
      }
      /* 粉肉墊 */
      var pad = mesh(organic(0.075, 18, 12, function (v) { v.y *= 0.85; v.z *= 0.45; }),
        pinkMat, 0, 0.68, 0.185);
      sh.add(pad);
      body.add(sh);
      return sh;
    }
    P.armL = makeArm(-1); P.armR = makeArm(1);

    /* 腿：短圓 + 白掌前伸 */
    function makeLeg(side) {
      var hip = new THREE.Group();
      hip.position.set(side * 0.31, 0.52, 0.04);
      var legGeo = organic(0.19, 26, 20, function (v) { v.y *= 1.75; v.x *= 1.05; });
      hip.add(mesh(legGeo, plainFur, 0, -0.24, 0));
      var pawGeo = organic(0.20, 28, 20, function (v, r) {
        v.y *= 0.58; v.z *= 1.4;
        if (v.y < -0.55 * r) v.y = -0.55 * r;             /* 掌底平 */
      });
      hip.add(mesh(pawGeo, whiteMat, 0, -0.475, 0.12));
      body.add(hip);
      return hip;
    }
    P.legL = makeLeg(-1); P.legR = makeLeg(1);

    /* 尾：5 段鏈，漸細、白尖、深紋段 */
    var tail = new THREE.Group();
    tail.position.set(0.30, 0.68, -0.48);
    body.add(tail); P.tail = tail;
    P.tailSegs = [];
    var parent = tail;
    for (var ti = 0; ti < 5; ti++) {
      var seg = new THREE.Group();
      seg.position.set(ti === 0 ? 0 : 0.045, ti === 0 ? 0 : 0.215, ti === 0 ? 0 : -0.04);
      var sr = 0.148 - ti * 0.014;
      var segGeo = organic(sr, 22, 16, function (v) { v.y *= 1.55; });
      var segMat = ti === 4 ? whiteMat : (ti % 2 === 1 ? darkFur : plainFur);
      seg.add(mesh(segGeo, segMat, 0, 0.13, 0));
      parent.add(seg);
      P.tailSegs.push(seg);
      parent = seg;
    }

    if (opts.scale) root.scale.setScalar(opts.scale);

    /* ---------- 狀態 + spring squash ---------- */
    var state = opts.state || 'idle';
    var sq = 0, sqV = 0;                                  /* squash 彈簧位移/速度 */
    var earV = [0, 0], earX = [0, 0];
    var blinkT = 2 + Math.random() * 3, blink = 0;
    var lastT = null;

    root.userData.parts = P;
    root.userData.setState = function (s) { state = s; };
    root.userData.getState = function () { return state; };
    root.userData.poke = function (force) { sqV -= 3.2 * (force || 1); };
    root.userData.update = function (t, dt) {
      if (dt == null) dt = lastT == null ? 0.016 : Math.min(0.05, t - lastT);
      lastT = t;
      var dance = state === 'dance';
      var energy = dance ? 1 : 0.22;
      /* spring squash：目標隨節奏，彈簧追趕 → 果凍回彈 */
      var target = dance ? Math.sin(t * 7.6) * 0.10 : Math.sin(t * 2.1) * 0.022;
      var k = 90, damp = 9;
      sqV += ((target - sq) * k - sqV * damp) * dt;
      sq += sqV * dt;
      var sy = 1 - sq, sxz = 1 + sq * 0.62;
      body.scale.set(sxz, sy, sxz);
      if (!root.userData.externalPose) {   /* 遊戲自己控制 root 時不搶 */
        root.position.y = dance ? Math.abs(Math.sin(t * 3.8)) * 0.14 : Math.sin(t * 2.1) * 0.015;
        root.rotation.y = Math.sin(t * (dance ? 1.7 : 0.5)) * (dance ? 0.30 : 0.08);
        root.rotation.z = dance ? Math.sin(t * 3.8) * 0.07 : 0;
      }
      head.rotation.z = 0.24 + Math.sin(t * (dance ? 4.6 : 1.3)) * (dance ? 0.13 : 0.035);
      head.rotation.y = Math.sin(t * (dance ? 2.6 : 0.7)) * (dance ? 0.28 : 0.10);
      head.position.y = 2.06 + Math.sin(t * (dance ? 7.6 : 2.1) + 0.6) * 0.02 * (dance ? 2 : 1);
      /* 舞爪 / idle 微擺 */
      P.armL.rotation.z = 0.55 + Math.sin(t * 6.4) * 0.62 * energy + (dance ? 0.35 : 0);
      P.armR.rotation.z = -0.55 - Math.cos(t * 6.4) * 0.62 * energy - (dance ? 0.35 : 0);
      P.armL.rotation.x = Math.sin(t * 4.5) * 0.45 * energy;
      P.armR.rotation.x = Math.cos(t * 4.5) * 0.45 * energy;
      P.legL.rotation.x = Math.sin(t * 7.6) * 0.5 * energy;
      P.legR.rotation.x = -Math.sin(t * 7.6) * 0.5 * energy;
      P.legL.rotation.z = 0.13; P.legR.rotation.z = -0.13;
      /* 尾 5 段波浪 */
      for (var i = 0; i < P.tailSegs.length; i++) {
        P.tailSegs[i].rotation.z = Math.sin(t * (dance ? 5.2 : 2.2) - i * 0.75) * (dance ? 0.34 : 0.16);
        P.tailSegs[i].rotation.x = -0.16 + Math.cos(t * (dance ? 4.1 : 1.8) - i * 0.6) * 0.10 * energy - 0.06;
      }
      /* 耳彈簧 flop */
      for (var e = 0; e < 2; e++) {
        var eTarget = Math.sin(t * (dance ? 6.4 : 2.0) + e * 2.4) * 0.20 * energy;
        earV[e] += ((eTarget - earX[e]) * 70 - earV[e] * 7) * dt;
        earX[e] += earV[e] * dt;
        P.ears[e].rotation.x = earX[e];
      }
      /* 眨眼（白內障眼也眨，霧還在） */
      blinkT -= dt;
      if (blinkT <= 0) { blink = 1; blinkT = 2.2 + Math.random() * 3.2; }
      if (blink > 0) blink = Math.max(0, blink - dt * 7);
      var eyeSy = 1 - Math.sin(Math.min(1, blink) * Math.PI) * 0.88;
      P.eyeL.scale.y = eyeSy; P.eyeR.scale.y = eyeSy;
      /* 張口呼吸 / 喊飯 */
      var mouthS = dance ? 1 + Math.max(0, Math.sin(t * 3.8)) * 0.55 : 1 + Math.sin(t * 2.1) * 0.08;
      mouth.scale.set(mouthS, mouthS, 1);
    };
    root.userData.update(0, 0.016);
    return root;
  }

  function aiTexture(name,rx,ry){var tx=new THREE.TextureLoader().load('/assets/textures/tex-'+name+'.webp');tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(rx||1,ry||1);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=4;return tx;}
  window.Jumi3DModel = { createJumi: createJumi, texture: aiTexture, version: 'mvp3-aitex' };
})();
