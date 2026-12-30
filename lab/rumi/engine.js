// JS port of rumi-core world.rs — same math, same xorshift rng,
// so the WASM-vs-JS bench compares engines, not algorithms.
export function createWorld(n, seed = 42) {
  let rng = Math.max(1, seed >>> 0);
  const rand = () => {
    rng ^= rng << 13; rng ^= rng >>> 17; rng ^= rng << 5; rng >>>= 0;
    return (rng >>> 8) / 16777216;
  };
  const cols = Math.max(1, Math.ceil(Math.sqrt(n)));
  const cats = [];
  for (let i = 0; i < n; i++) {
    cats.push({
      x: (i % cols) * 1.4 - cols * 0.7 + rand(),
      z: Math.floor(i / cols) * 1.4 - cols * 0.7 + rand(),
      vx: 0, vz: 0, phase: rand(), wander: rand() * Math.PI * 2,
      rng: Math.max(1, (seed + i * 2654435761) >>> 0),
    });
  }
  return { cats, tx: 14, tz: 0, tick: 0 };
}
function catRand(c) {
  let x = Math.max(1, c.rng >>> 0);
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0;
  c.rng = x;
  return (x >>> 8) / 16777216;
}
const GAITS = [
  { duty: 0.64, lift: 0.13, reach: 1.1 },
  { duty: 0.46, lift: 0.19, reach: 1.65 },
  { duty: 0.30, lift: 0.24, reach: 2.4 },
];
export function gaitIndex(speed) { return speed < 1.6 ? 0 : speed < 4.5 ? 1 : 2; }

export function stepWorld(w, dt) {
  const pos = w.cats.map(c => [c.x, c.z]);
  for (let i = 0; i < w.cats.length; i++) {
    const c = w.cats[i];
    let dx = w.tx - c.x, dz = w.tz - c.z;
    let l = Math.hypot(dx, dz);
    let ax = 0, az = 0;
    if (l >= 0.05) {
      const sp = 6 * Math.min(1, l / 4);
      ax = dx / l * sp; az = dz / l * sp;
    }
    let sx = 0, sz = 0;
    for (let j = 0; j < pos.length; j++) {
      if (i === j) continue;
      dx = c.x - pos[j][0]; dz = c.z - pos[j][1];
      l = Math.hypot(dx, dz);
      if (l > 2.5) continue;
      const dirx = l === 0 ? 1 : dx / l, dirz = l === 0 ? 0 : dz / l;
      const weight = 1 / Math.max(l, 0.05);
      sx += dirx * weight; sz += dirz * weight;
    }
    const idle = Math.hypot(ax, az) < 0.1;
    let hx = ax, hz = az;
    if (Math.hypot(hx, hz) === 0) { hx = 1; hz = 0; }
    const hl = Math.max(1e-6, Math.hypot(hx, hz)); hx /= hl; hz /= hl;
    c.wander += (catRand(c) * 2 - 1) * 5 * dt;
    const lx = Math.cos(c.wander), lz = Math.sin(c.wander);
    let wx = hx * 5 + hx * lx + (-hz) * lz;
    let wz = hz * 5 + hz * lx + hx * lz;
    const wl = Math.max(1e-6, Math.hypot(wx, wz)); wx /= wl; wz /= wl;
    let vx = ax + sx * 1.5 + (idle ? wx * 1.2 : 0);
    let vz = az + sz * 1.5 + (idle ? wz * 1.2 : 0);
    const vl = Math.hypot(vx, vz);
    if (vl > 6) { vx = vx / vl * 6; vz = vz / vl * 6; }
    c.vx = vx; c.vz = vz;
    c.x += vx * dt; c.z += vz * dt;
    const g = GAITS[gaitIndex(Math.hypot(vx, vz))];
    c.phase = (c.phase + Math.hypot(vx, vz) * g.duty / (0.25 * g.reach) * dt) % 1;
  }
  w.tick++;
}
export function checksum(w) {
  return w.cats.reduce((s, c) => s + c.x * 1.7 + c.z * 2.3 + c.phase, 0);
}
export function meanDist(w) {
  return w.cats.reduce((s, c) => s + Math.hypot(c.x - w.tx, c.z - w.tz), 0) / Math.max(1, w.cats.length);
}
