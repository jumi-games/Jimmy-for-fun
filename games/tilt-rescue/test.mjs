// 邏輯測試：抽 index.html 的 inline JS，在 node 裡跑 bot，證明能贏也能輸。
// 用法：node test.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.html"), "utf8");
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// 呈現層有 typeof document 守門，node 裡只會定義邏輯函式
const api = new Function(src + ";return {createGame,move,tick,setTilt,visibleHints,W,H,TREASURES,TIME_LIMIT,JUNK_PENALTY,BOXES};")();
const { createGame, move, tick, setTilt, visibleHints, W, H, TREASURES, JUNK_PENALTY } = api;

let fails = 0;
const check = (name, cond) => { console.log((cond ? "PASS" : "FAIL") + " " + name); if (!cond) fails++; };

// BFS 找路（bot 用；貨架是牆，箱子可踩）
function path(g, tx, ty, allowBoxes) {
  const prev = new Map(), q = [[g.cat.x, g.cat.y]];
  prev.set(g.cat.x + "," + g.cat.y, null);
  while (q.length) {
    const [x, y] = q.shift();
    if (x === tx && y === ty) {
      const steps = []; let k = x + "," + y;
      while (prev.get(k)) { const p = prev.get(k); steps.unshift([x0(k) - x0(p), y0(k) - y0(p)]); k = p; }
      return steps;
    }
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx, ny = y + dy, k = nx + "," + ny;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || g.walls.has(k) || prev.has(k)) continue;
      if (!allowBoxes && !(nx === tx && ny === ty) && g.boxes.some(b => !b.opened && b.x === nx && b.y === ny)) continue;
      prev.set(k, x + "," + y); q.push([nx, ny]);
    }
  }
  return allowBoxes ? null : path(g, tx, ty, true);
  function x0(k){ return +k.split(",")[0]; } function y0(k){ return +k.split(",")[1]; }
}

// --- Bot 1：歪頭看提示 → 放開衝過去，應該能贏（多個 seed） ---
for (const seed of [1, 42, 20261221]) {
  const g = createGame(seed);
  let guard = 0;
  while (g.state === "play" && guard++ < 500) {
    setTilt(g, true); tick(g, 0.4);              // 歪頭看 0.4 秒（時間照跑）
    const hints = visibleHints(g);
    if (!hints.length) break;
    setTilt(g, false);
    const steps = path(g, hints[0].x, hints[0].y);
    for (const [dx, dy] of steps) { move(g, dx, dy); tick(g, 0.17); if (g.state !== "play") break; }
  }
  check(`seed=${seed} bot 歪頭找寶物能贏 (state=${g.state} rescued=${g.rescued}/${TREASURES} 剩${g.time.toFixed(1)}s score=${g.score})`,
        g.state === "won" && g.rescued === TREASURES && g.score > 0);
}

// --- Bot 2：什麼都不做，倒數歸零判負、寶物永久消失 ---
{
  const g = createGame(7);
  while (g.state === "play") tick(g, 0.5);
  check(`閒置到倒數歸零判負 (state=${g.state} lost=${g.lost})`,
        g.state === "lost" && g.lost === TREASURES && g.time === 0);
}

// --- 機制檢查：不歪頭看不到提示、歪頭中不能走、翻垃圾扣時間 ---
{
  const g = createGame(99);
  check("不歪頭看不到寶物提示", visibleHints(g).length === 0);
  setTilt(g, true);
  check("歪頭才看得到 3 件寶物提示", visibleHints(g).length === TREASURES);
  const before = { ...g.cat };
  check("歪頭中不能移動", move(g, 0, -1) === "blocked" && g.cat.x === before.x && g.cat.y === before.y);
  setTilt(g, false);
  const junk = g.boxes.find(b => !b.treasure);
  const t0 = g.time;
  for (const [dx, dy] of path(g, junk.x, junk.y)) move(g, dx, dy);
  check(`翻到垃圾箱扣 ${JUNK_PENALTY} 秒 (${t0} -> ${g.time})`, g.time === t0 - JUNK_PENALTY);
}

// --- 退化玩法：不歪頭全翻 / 亂翻，勝率必須被壓下去（2026-12-22 調參閘門） ---
function degenerate(mode, seed) {
  const g = createGame(seed);
  let rngState = seed * 7 + 1;
  const rand = () => { rngState = (rngState * 1103515245 + 12345) & 0x7fffffff; return rngState / 0x7fffffff; };
  let guard = 0;
  while (g.state === "play" && guard++ < 100) {
    const open = g.boxes.filter(b => !b.opened);
    if (!open.length) break;
    const target = mode === "brute"
      ? open.sort((a, b) => path(g, a.x, a.y).length - path(g, b.x, b.y).length)[0]
      : open[(rand() * open.length) | 0];
    for (const [dx, dy] of path(g, target.x, target.y)) {
      move(g, dx, dy); tick(g, 0.3); // 0.3s/步含點擊延遲的人類模型
      if (g.state !== "play") break;
    }
  }
  return g.state === "won";
}
for (const mode of ["brute", "random"]) {
  let wins = 0; const N = 60;
  for (let s = 1; s <= N; s++) if (degenerate(mode, s)) wins++;
  check(`退化玩法 ${mode} 勝率 ${wins}/${N} 必須 < 50%`, wins < N / 2);
}

console.log(fails ? `\n${fails} 項失敗` : "\n全部通過：能贏、能輸、歪頭機制成立、退化玩法被壓制");
process.exit(fails ? 1 : 0);
