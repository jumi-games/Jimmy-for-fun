// 邏輯測試：bot 證明能贏能輸、抉擇成立、退化玩法被壓制。用法：node test.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.html"), "utf8");
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const api = new Function(src + ";return {createGame,tick,botInput,fruitPos,GOAL,START_POP,MEAL_TIMES,MEAL_QUOTA,H};")();
const { createGame, tick, botInput, fruitPos, GOAL, MEAL_TIMES, MEAL_QUOTA, H } = api;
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
// 焗米機制 1：霧眼歪頭聞果——會指果、歪頭方向對、而且真的會聞錯（霧眼不是裝飾）
{
  let correct = 0, wrong = 0, tiltOk = 0, sniffed = 0;
  for (let s = 1; s <= 60; s++) {
    const g = createGame(s * 3313);
    g.dragon.x = 380; g.dragon.y = 500;
    for (let i = 0; i < 30 * 8 && !g.events.some(e => e.type === "jumiSniff"); i++)
      tick(g, 1 / 30, { x: 60, y: 80 });
    const e = g.events.find(e => e.type === "jumiSniff");
    if (!e) continue;
    sniffed++;
    if (e.correct) correct++; else wrong++;
    if (Math.sign(e.x - g.jumi.x) === e.tilt || e.x === g.jumi.x) tiltOk++;
    // 聞到的果若標 correct 必須真雌果，wrong 必須真雄果
    const f = g.fruits[g.jumi.sniffIdx];
    if (f && e.correct !== f.female) check(`聞果標記與真雌雄一致 seed=${s}`, false);
  }
  check(`焗米會歪頭聞果 ${sniffed}/60 局有聞`, sniffed >= 55);
  check(`霧眼會聞錯：對 ${correct} 錯 ${wrong}（兩者都要 >0）`, correct > 0 && wrong > 0);
  check(`歪頭方向朝著聞到的果 ${tiltOk}/${sniffed}`, tiltOk === sniffed);
}
// 焗米機制 2：吵餓配額——碗不夠到點大吵掉花粉，夠了呼嚕補花粉
{
  const g = createGame(7);
  g.elapsed = MEAL_TIMES[0] - 0.01; g.jelly = 0; g.wasp.pollen = 80;
  g.dragon.x = 380; g.dragon.y = 500;
  tick(g, 1 / 30, null);
  check(`配額不夠焗米大吵 yowl=${g.events.some(e => e.type === "jumiYowl")} 花粉 80->${Math.round(g.wasp.pollen)}`,
    g.events.some(e => e.type === "jumiYowl") && g.wasp.pollen < 70);
}
{
  const g = createGame(8);
  g.elapsed = MEAL_TIMES[0] - 0.01; g.jelly = MEAL_QUOTA[0] + 10; g.wasp.pollen = 50;
  g.dragon.x = 380; g.dragon.y = 500;
  tick(g, 1 / 30, null);
  check(`配額夠焗米呼嚕補花粉 purr=${g.events.some(e => e.type === "jumiPurr")} 花粉 50->${Math.round(g.wasp.pollen)}`,
    g.events.some(e => e.type === "jumiPurr") && g.wasp.pollen > 65);
}
// 焗米機制 3：蹭藤亂流——低空小蜂被吹、蜻蜓被趕出低空、果子晃幅變大
{
  const mk = () => { const g = createGame(9); g.wasp.x = 200; g.wasp.y = H - 100; g.wasp.vx = 0; g.wasp.vy = 0;
    g.dragon.x = 300; g.dragon.y = H - 120; g.dragon.vx = 0; g.dragon.vy = 0;
    g.jumi.nextSniff = 999; g.jumi.nextRub = 999; g.wind = 0; g.windT = 999; return g; };
  const calm = mk(); tick(calm, 1 / 30, null);
  const rub = mk(); rub.jumi.rubT = 2; rub.jumi.rubDir = 1; tick(rub, 1 / 30, null);
  check(`蹭藤吹低空小蜂 vx 平靜=${calm.wasp.vx.toFixed(1)} 蹭藤=${rub.wasp.vx.toFixed(1)}`,
    rub.wasp.vx > calm.wasp.vx + 3);
  check(`蹭藤趕蜻蜓出低空 vy 平靜=${calm.dragon.vy.toFixed(1)} 蹭藤=${rub.dragon.vy.toFixed(1)}`,
    rub.dragon.vy < calm.dragon.vy - 5);
  const f = rub.fruits[0];
  let calmAmp = 0, rubAmp = 0;
  for (let t = 0; t < 6.28; t += 0.1) {
    calm.elapsed = t; rub.elapsed = t;
    calmAmp = Math.max(calmAmp, Math.abs(fruitPos(calm, f).x - f.x));
    rubAmp = Math.max(rubAmp, Math.abs(fruitPos(rub, f).x - f.x));
  }
  check(`蹭藤果晃變大 平靜±${calmAmp.toFixed(0)} 蹭藤±${rubAmp.toFixed(0)}`, rubAmp > calmAmp * 3);
}
console.log(fails ? `\n${fails} 項失敗` : "\n全部通過");
process.exit(fails ? 1 : 0);
