// 邏輯測試：bot 證明能贏能輸、抉擇成立、退化玩法被壓制。用法：node test.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.html"), "utf8");
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const api = new Function(src + ";return {createGame,tick,botInput,GOAL,START_POP};")();
const { createGame, tick, botInput, GOAL } = api;
let fails = 0;
const check = (n, c) => { console.log((c ? "PASS" : "FAIL") + " " + n); if (!c) fails++; };
function run(mode, seed) {
  const g = createGame(seed);
  let guard = 0;
  while (g.state === "play" && guard++ < 6000) tick(g, 1 / 30, mode === "idle" ? null : botInput(g, mode));
  return g;
}
for (const mode of ["skilled", "female", "male", "idle"]) {
  let wins = 0; const N = 120;
  for (let s = 1; s <= N; s++) if (run(mode, s * 7919).state === "won") wins++;
  console.log(`${mode}: ${wins}/${N} 勝`);
  if (mode === "skilled") check(`熟練抉擇 bot 勝率 ${wins}/${N} 在 25%~85%`, wins >= N * 0.25 && wins <= N * 0.85);
  if (mode === "female") check(`退化：永遠進雌果（絕後）勝率 ${wins}/${N} < 25%`, wins < N * 0.25);
  if (mode === "male") check(`退化：永遠進雄果（沒愛玉）勝率 ${wins}/${N} = 0`, wins === 0);
  if (mode === "idle") check(`退化：閒置勝率 ${wins}/${N} = 0`, wins === 0);
}
// 機制：進雌果出愛玉且族群-1；進雄果族群+2 淨增、無愛玉
{
  const g = createGame(42);
  const f = g.fruits.find(x => x.female);
  g.wasp.x = f.x; g.wasp.y = f.y; g.dragon.x = 380; g.dragon.y = 500;
  const pop0 = g.pop;
  for (let i = 0; i < 40 && g.jelly === 0; i++) tick(g, 1 / 30, { x: f.x, y: f.y });
  check(`進雌果出愛玉 jelly=${g.jelly} pop ${pop0}->${g.pop}`, g.jelly > 0 && g.pop === pop0 - 1);
}
{
  const g = createGame(43);
  const f = g.fruits.find(x => !x.female);
  g.wasp.x = f.x; g.wasp.y = f.y; g.dragon.x = 380; g.dragon.y = 500;
  const pop0 = g.pop;
  for (let i = 0; i < 40 && g.pop === pop0; i++) tick(g, 1 / 30, { x: f.x, y: f.y });
  check(`進雄果產卵 pop ${pop0}->${g.pop} jelly=${g.jelly}`, g.pop === pop0 + 2 && g.jelly === 0);
}
console.log(fails ? `\n${fails} 項失敗` : "\n全部通過");
process.exit(fails ? 1 : 0);
