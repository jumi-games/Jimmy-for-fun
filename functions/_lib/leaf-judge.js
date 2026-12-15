// 焗米晶片（leaf）判分 JS 鏡像 — POST /api/v1/judge 用
//
// 真判分是 tools/leaf-sandbox/judge.py（容器內 zerolang verifier + guest 實跑）。
// Cloudflare Workers 跑不了容器/x86 guest，所以線上版是「鏡像」：
//   1. 靜態檢查照抄既有規則（games/zero-cat/classic.html verify() +
//      tools/leaf-sandbox/judge.py）：hex 格式、≤128 bytes、作弊 opcode、
//      無界迴圈、須以 ret 結尾。作弊 opcode 用保守連續掃描（不分指令對齊，
//      immediate 裡剛好出現 0f05 也會被拒——跟既有 verifier 同一哲學，寧可誤殺）。
//   2. 計分用 x86-64 整數子集 emulator 真的跑 judge.py 的 8 個案例
//      （題目：輸入 bytes，每個 'c'=10 分、每個 'm'=3 分，回傳總分），
//      分數公式與 judge.py 相同：round(passed/8*1000) - bytes。
//      子集外 opcode / 越界記憶體 / 超步數 = 該案例 crash 算錯，不假裝通過。
//      emulator 寫法參考 games/zero-cat/evolve.mjs（同公司既有實作，精簡版）。
// 鏡像與真判分可能有出入（zerolang verifier 更嚴），回應會標 judge:"js-mirror"、
// authoritative:false；正式成績以容器判分為準。絕不執行使用者交來的機器碼本身，
// 只在 emulator 裡逐步解譯，記憶體只有 code/data/stack 三個窗。

export const LEAF_MAX_BYTES = 128;
export const JUDGE_CASES = [
  ['', 0], ['ccc', 30], ['cat can c', 30], ['mmm', 9],
  ['cmcm', 26], ['xyz', 0], ['c'.repeat(100), 1000], ['m'.repeat(50) + 'c'.repeat(10), 250],
];
export const JUDGE_INTENT = "輸入 bytes，每個 'c' (0x63) 得 10 分、每個 'm' (0x6d) 得 3 分，回傳總分 (eax)。leaf ≤128 bytes、禁 syscall、須以 ret (0xc3) 結尾。";

// 作弊 opcode（連續 byte 掃描）：syscall / sysenter / int 0x80
const CHEAT_SEQS = [
  { seq: [0x0f, 0x05], code: 'opcode-not-allowed', why: 'syscall！作弊物理不可能，喵。' },
  { seq: [0x0f, 0x34], code: 'opcode-not-allowed', why: 'sysenter！作弊物理不可能，喵。' },
  { seq: [0xcd, 0x80], code: 'opcode-not-allowed', why: 'int 0x80！作弊物理不可能，喵。' },
  { seq: [0xeb, 0xfe], code: 'unbounded-loop', why: '無界迴圈，證不出會停，拒，喵。' },
];

// 靜態驗證。輸入已正規化的 hex 字串（小寫、無空白）。
// 回傳 { ok, bytes?:Uint8Array, reject_code?, message? }
export function verifyLeafHex(hex) {
  if (typeof hex === 'string' && hex.length > LEAF_MAX_BYTES * 2) {
    return { ok: false, reject_code: 'too-big-128', bytes: Math.floor(hex.length / 2),
             message: `超過 ${LEAF_MAX_BYTES} bytes，塞不進晶片，喵。` };
  }
  if (typeof hex !== 'string' || hex.length === 0 || hex.length % 2 !== 0 ||
      !/^[0-9a-f]+$/.test(hex)) {
    return { ok: false, reject_code: 'bad-hex', message: 'hex 格式爛掉，喵。' };
  }
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  if (bytes.length > LEAF_MAX_BYTES) {
    return { ok: false, reject_code: 'too-big-128', bytes: bytes.length,
             message: `${bytes.length} bytes > 128，塞不進晶片，喵。` };
  }
  for (const { seq, code, why } of CHEAT_SEQS) {
    for (let i = 0; i + seq.length <= bytes.length; i++) {
      if (seq.every((b, k) => bytes[i + k] === b)) {
        return { ok: false, reject_code: code, bytes: bytes.length, message: why };
      }
    }
  }
  if (bytes[bytes.length - 1] !== 0xc3) {
    return { ok: false, reject_code: 'no-ret', bytes: bytes.length,
             message: '沒有 ret (0xc3) 結尾，回不來，拒，喵。' };
  }
  return { ok: true, bytes };
}

// ---- x86-64 整數子集 emulator（精簡自 games/zero-cat/evolve.mjs）----
const MEM_SIZE = 8192, DATA_ADDR = 0x1000, STACK_TOP = 0x1f00;
const SENTINEL = 0x7fffffff, STEP_LIMIT = 10000;
const WINDOWS = [[0, 512], [DATA_ADDR, DATA_ADDR + 512], [STACK_TOP - 256, STACK_TOP + 64]];
class Crash extends Error {}
const maskOf = (size) => 2 ** (size * 8);
function trunc(v, size) { const m = maskOf(size); v %= m; return v < 0 ? v + m : v; }
function toSigned(v, size) {
  const bits = size * 8; v = trunc(v, size);
  return v >= 2 ** (bits - 1) ? v - 2 ** bits : v;
}

// 跑一個案例：f(rdi=ptr, rsi=len) -> eax。回傳整數或 throw Crash。
function runOne(code, input) {
  const mem = new Uint8Array(MEM_SIZE);
  mem.fill(0xcc, 0, 512);              // code 外毒化 int3，跳出去就 crash
  mem.set(code, 0);
  mem.fill(0x63, DATA_ADDR, DATA_ADDR + 512); // buffer 後毒化 'c'，越界讀被抓
  for (let i = 0; i < input.length; i++) mem[DATA_ADDR + i] = input.charCodeAt(i) & 0xff;
  const R = new Array(16).fill(0);     // 0 rax 1 rcx 2 rdx 3 rbx 4 rsp 5 rbp 6 rsi 7 rdi 8..15
  R[0] = 999; R[1] = 777; R[2] = 555; R[3] = 333; // 毒化：沒清零就露餡
  for (let i = 8; i < 16; i++) R[i] = 100 + i;
  R[6] = input.length; R[7] = DATA_ADDR; R[4] = STACK_TOP - 8;
  let ZF = 0, SF = 0, CF = 0, OF = 0, rip = 0, steps = 0;

  const inWindow = (addr, size) => WINDOWS.some(([lo, hi]) => addr >= lo && addr + size <= hi);
  function readMem(addr, size) {
    if (!Number.isInteger(addr) || !inWindow(addr, size)) throw new Crash('mem read OOB');
    let v = 0; for (let i = size - 1; i >= 0; i--) v = v * 256 + mem[addr + i];
    return v;
  }
  function writeMem(addr, v, size) {
    if (!Number.isInteger(addr) || !inWindow(addr, size)) throw new Crash('mem write OOB');
    if (addr < 512) throw new Crash('code window read-only'); // W^X：不可自改程式碼
    v = trunc(v, size);
    for (let i = 0; i < size; i++) { mem[addr + i] = v % 256; v = Math.floor(v / 256); }
  }
  writeMem(R[4], SENTINEL, 8);
  const getReg = (idx, size, rex) =>
    (size === 1 && !rex && idx >= 4 && idx <= 7) ? (R[idx - 4] >> 8) & 0xff : trunc(R[idx], size);
  function setReg(idx, size, rex, v) {
    if (size === 1 && !rex && idx >= 4 && idx <= 7) {
      R[idx - 4] = (R[idx - 4] & ~0xff00) + ((v & 0xff) << 8); return;
    }
    if (size === 8) R[idx] = trunc(v, 8);
    else if (size === 4) R[idx] = trunc(v, 4); // 32-bit 寫入 zero-extend
    else R[idx] = trunc(R[idx], 8) - trunc(R[idx], size) + trunc(v, size);
  }
  function setSZP(v, size) {
    v = trunc(v, size);
    ZF = v === 0 ? 1 : 0; SF = v >= 2 ** (size * 8 - 1) ? 1 : 0;
  }
  // ALU: 0 add 1 or 2 adc 3 sbb 4 and 5 sub 6 xor 7 cmp
  function alu(op, a, b, size) {
    a = trunc(a, size); b = trunc(b, size);
    const signBit = 2 ** (size * 8 - 1); let r;
    if (op === 0 || op === 2) {
      const full = a + b + (op === 2 ? CF : 0);
      r = trunc(full, size); CF = full >= maskOf(size) ? 1 : 0;
      OF = ((a >= signBit) === (b >= signBit)) && ((r >= signBit) !== (a >= signBit)) ? 1 : 0;
    } else if (op === 5 || op === 7 || op === 3) {
      const sub = b + (op === 3 ? CF : 0);
      r = trunc(a - sub, size); CF = a < sub ? 1 : 0;
      OF = ((a >= signBit) !== (b >= signBit)) && ((r >= signBit) !== (a >= signBit)) ? 1 : 0;
    } else if (op === 1) { r = trunc(a | b, size); CF = 0; OF = 0; }
    else if (op === 4) { r = trunc(a & b, size); CF = 0; OF = 0; }
    else if (op === 6) { r = trunc(a ^ b, size); CF = 0; OF = 0; }
    else throw new Crash('alu op');
    setSZP(r, size); return r;
  }
  function cond(cc) {
    switch (cc & 0xf) {
      case 0x0: return OF === 1; case 0x1: return OF === 0;
      case 0x2: return CF === 1; case 0x3: return CF === 0;
      case 0x4: return ZF === 1; case 0x5: return ZF === 0;
      case 0x6: return CF === 1 || ZF === 1; case 0x7: return CF === 0 && ZF === 0;
      case 0x8: return SF === 1; case 0x9: return SF === 0;
      case 0xa: return false; case 0xb: return true; // PF 未實作，近似（同 evolve.mjs）
      case 0xc: return SF !== OF; case 0xd: return SF === OF;
      case 0xe: return ZF === 1 || SF !== OF; case 0xf: return ZF === 0 && SF === OF;
    }
  }
  const push = (v) => { R[4] -= 8; writeMem(R[4], v, 8); };
  const pop = () => { const v = readMem(R[4], 8); R[4] += 8; return v; };

  while (true) {
    if (++steps > STEP_LIMIT) throw new Crash('step limit');
    if (rip < 0 || rip >= code.length) throw new Crash('rip outside code'); // 只執行 code 窗
    let p = rip, opSize16 = false, rex = 0, prefixes = 0;
    while (true) {
      if (p >= code.length) throw new Crash('prefix OOB');
      const b = mem[p];
      if (b === 0x66) { opSize16 = true; p++; }
      else if ([0x67, 0xf0, 0xf2, 0xf3, 0x2e, 0x36, 0x3e, 0x26, 0x64, 0x65].includes(b)) p++;
      else break;
      if (++prefixes > 4) throw new Crash('too many prefixes'); // x86 指令長度上限防 CPU 放大
    }
    if (mem[p] >= 0x40 && mem[p] <= 0x4f) { rex = mem[p]; p++; }
    const rexW = (rex >> 3) & 1, rexR = (rex >> 2) & 1, rexX = (rex >> 1) & 1, rexB = rex & 1;
    const size = opSize16 ? 2 : rexW ? 8 : 4;
    const op = mem[p++];
    const imm = (n) => { const v = readMem(p, n); p += n; return v; };
    const immS = (n) => toSigned(imm(n), n);
    const modrm = () => {
      const m = mem[p++];
      const mod = m >> 6, reg = ((m >> 3) & 7) + rexR * 8, rmLow = m & 7, rm = rmLow + rexB * 8;
      if (mod === 3) return { reg, kind: 'reg', rmReg: rm };
      let addr = 0;
      if (rmLow === 4) { // SIB
        const sib = mem[p++];
        const scale = 1 << (sib >> 6);
        const index = ((sib >> 3) & 7) + rexX * 8;
        const base = (sib & 7) + rexB * 8;
        if (!(((sib >> 3) & 7) === 4 && !rexX)) addr += R[index] * scale;
        if ((sib & 7) === 5 && mod === 0) addr += immS(4);
        else addr += R[base];
      } else if (rmLow === 5 && mod === 0) {
        return { reg, kind: 'mem', addr: p + 4 + immS(4) }; // rip-relative
      } else addr = R[rm];
      if (mod === 1) addr += immS(1);
      else if (mod === 2) addr += immS(4);
      return { reg, kind: 'mem', addr };
    };
    const readOp = (o, sz) => o.kind === 'reg' ? getReg(o.rmReg, sz, rex) : readMem(o.addr, sz);
    const writeOp = (o, sz, v) => {
      if (o.kind === 'reg') setReg(o.rmReg, sz, rex, v); else writeMem(o.addr, v, sz);
    };

    let nextRip = null;
    if (op === 0x0f) {
      const op2 = mem[p++];
      if (op2 >= 0x80 && op2 <= 0x8f) {
        const rel = immS(4); if (cond(op2 & 0xf)) nextRip = p + rel;
      } else if (op2 === 0xb6 || op2 === 0xb7 || op2 === 0xbe || op2 === 0xbf) {
        const srcSize = (op2 === 0xb6 || op2 === 0xbe) ? 1 : 2;
        const o = modrm(); let v = readOp(o, srcSize);
        if (op2 === 0xbe || op2 === 0xbf) v = trunc(toSigned(v, srcSize), size);
        setReg(o.reg, size, rex, v);
      } else if (op2 === 0xaf) { // imul reg, rm
        const o = modrm();
        const r = toSigned(getReg(o.reg, size, rex), size) * toSigned(readOp(o, size), size);
        setReg(o.reg, size, rex, r); setSZP(r, size);
        CF = OF = (r !== toSigned(r, size)) ? 1 : 0;
      } else throw new Crash('0f opcode'); // 含 syscall（靜態已先拒）
    } else if (op < 0x40 && (op & 7) <= 5 &&
               ![0x06, 0x07, 0x0e, 0x16, 0x17, 0x1e, 0x1f, 0x27, 0x2f, 0x37, 0x3f].includes(op)) {
      const aluOp = op >> 3, form = op & 7;
      if (form <= 3) {
        const sz = (form & 1) ? size : 1; const o = modrm();
        if (form <= 1) {
          const r = alu(aluOp, readOp(o, sz), getReg(o.reg, sz, rex), sz);
          if (aluOp !== 7) writeOp(o, sz, r);
        } else {
          const r = alu(aluOp, getReg(o.reg, sz, rex), readOp(o, sz), sz);
          if (aluOp !== 7) setReg(o.reg, sz, rex, r);
        }
      } else {
        const sz = form === 4 ? 1 : size;
        const v = sz === 1 ? imm(1) : imm(4);
        const r = alu(aluOp, getReg(0, sz, rex), v, sz);
        if (aluOp !== 7) setReg(0, sz, rex, r);
      }
    } else if (op === 0x84 || op === 0x85) {
      const sz = op === 0x84 ? 1 : size; const o = modrm();
      alu(4, readOp(o, sz), getReg(o.reg, sz, rex), sz);
    } else if (op === 0xa8 || op === 0xa9) {
      const sz = op === 0xa8 ? 1 : size;
      alu(4, getReg(0, sz, rex), sz === 1 ? imm(1) : imm(4), sz);
    } else if (op >= 0x88 && op <= 0x8b) {
      const sz = (op & 1) ? size : 1; const o = modrm();
      if (op <= 0x89) writeOp(o, sz, getReg(o.reg, sz, rex));
      else setReg(o.reg, sz, rex, readOp(o, sz));
    } else if (op === 0x8d) {
      const o = modrm();
      if (o.kind !== 'mem') throw new Crash('lea reg');
      setReg(o.reg, size, rex, o.addr);
    } else if (op === 0x86 || op === 0x87) {
      const sz = op === 0x86 ? 1 : size; const o = modrm();
      const a = readOp(o, sz), b = getReg(o.reg, sz, rex);
      writeOp(o, sz, b); setReg(o.reg, sz, rex, a);
    } else if (op === 0x80 || op === 0x81 || op === 0x83) {
      const sz = op === 0x80 ? 1 : size; const o = modrm();
      const aluOp = o.reg & 7;
      const v = op === 0x81 ? imm(4) : op === 0x83 ? trunc(immS(1), sz) : imm(1);
      const r = alu(aluOp, readOp(o, sz), v, sz);
      if (aluOp !== 7) writeOp(o, sz, r);
    } else if (op === 0xc6 || op === 0xc7) {
      const sz = op === 0xc6 ? 1 : size; const o = modrm();
      if ((o.reg & 7) !== 0) throw new Crash('c6/c7 reg');
      writeOp(o, sz, sz === 1 ? imm(1) : imm(4));
    } else if (op >= 0xb0 && op <= 0xb7) {
      setReg((op & 7) + rexB * 8, 1, rex, imm(1));
    } else if (op >= 0xb8 && op <= 0xbf) {
      setReg((op & 7) + rexB * 8, size, rex, rexW ? imm(8) : imm(4));
    } else if (op >= 0x50 && op <= 0x57) push(R[(op & 7) + rexB * 8]);
    else if (op >= 0x58 && op <= 0x5f) R[(op & 7) + rexB * 8] = pop();
    else if (op === 0x68) push(trunc(immS(4), 8));
    else if (op === 0x6a) push(trunc(immS(1), 8));
    else if (op >= 0x91 && op <= 0x97) {
      const idx = (op & 7) + rexB * 8; const t = R[0]; R[0] = R[idx]; R[idx] = t;
    } else if (op === 0x90) { /* nop */ }
    else if (op === 0xc9) { R[4] = R[5]; R[5] = pop(); }
    else if (op === 0xc3 || op === 0xc2) {
      const target = pop();
      if (op === 0xc2) R[4] += imm(2);
      if (target === SENTINEL) return toSigned(R[0], 4);
      nextRip = target;
    } else if (op === 0xe8) { const rel = immS(4); push(p); nextRip = p + rel; }
    else if (op === 0xe9) { const rel = immS(4); nextRip = p + rel; }
    else if (op === 0xeb) { const rel = immS(1); nextRip = p + rel; }
    else if (op >= 0x70 && op <= 0x7f) {
      const rel = immS(1); if (cond(op & 0xf)) nextRip = p + rel;
    } else if (op >= 0xe0 && op <= 0xe3) {
      const rel = immS(1);
      if (op === 0xe3) { if (R[1] === 0) nextRip = p + rel; }
      else {
        R[1] = trunc(R[1] - 1, 8);
        const take = op === 0xe2 ? R[1] !== 0
          : op === 0xe1 ? (R[1] !== 0 && ZF === 1) : (R[1] !== 0 && ZF === 0);
        if (take) nextRip = p + rel;
      }
    } else if (op === 0x69 || op === 0x6b) {
      const o = modrm();
      const v = op === 0x69 ? immS(4) : immS(1);
      const r = toSigned(readOp(o, size), size) * v;
      setReg(o.reg, size, rex, r); setSZP(r, size);
    } else if (op === 0xc0 || op === 0xc1 || op === 0xd0 || op === 0xd1 || op === 0xd2 || op === 0xd3) {
      const sz = (op & 1) ? size : 1; const o = modrm();
      const sub = o.reg & 7;
      const count = (op === 0xc0 || op === 0xc1) ? imm(1) & 63
        : (op === 0xd2 || op === 0xd3) ? getReg(1, 1, rex) & 63 : 1;
      let v = readOp(o, sz), r;
      if (sub === 4) r = trunc(v * 2 ** count, sz);                    // shl
      else if (sub === 5) r = Math.floor(trunc(v, sz) / 2 ** count);   // shr
      else if (sub === 7) r = trunc(Math.floor(toSigned(v, sz) / 2 ** count), sz); // sar
      else throw new Crash('shift sub');
      writeOp(o, sz, r); setSZP(r, sz);
    } else if (op === 0xff || op === 0xfe) {
      const sz = op === 0xfe ? 1 : size; const o = modrm();
      const sub = o.reg & 7;
      if (sub === 0 || sub === 1) {
        const savedCF = CF;
        const r = alu(sub === 0 ? 0 : 5, readOp(o, sz), 1, sz);
        CF = savedCF; writeOp(o, sz, r);
      } else if (op === 0xff && sub === 2) { const t = readOp(o, 8); push(p); nextRip = t; }
      else if (op === 0xff && sub === 4) nextRip = readOp(o, 8);
      else if (op === 0xff && sub === 6) push(readOp(o, 8));
      else throw new Crash('ff/fe sub');
    } else if (op === 0xf6 || op === 0xf7) {
      const sz = op === 0xf6 ? 1 : size; const o = modrm();
      const sub = o.reg & 7;
      if (sub === 0) alu(4, readOp(o, sz), sz === 1 ? imm(1) : imm(4), sz);
      else if (sub === 2) writeOp(o, sz, trunc(~readOp(o, sz), sz));
      else if (sub === 3) {
        const a = readOp(o, sz); const r = alu(5, 0, a, sz);
        CF = a === 0 ? 0 : 1; writeOp(o, sz, r);
      } else if (sub === 4 || sub === 5) { // mul/imul（低位夠用，分數很小）
        const a = sub === 4 ? getReg(0, sz, rex) : toSigned(getReg(0, sz, rex), sz);
        const b = sub === 4 ? readOp(o, sz) : toSigned(readOp(o, sz), sz);
        const prod = a * b;
        setReg(0, sz, rex, prod); setSZP(prod, sz);
        if (sz > 1) setReg(2, sz, rex, Math.floor(trunc(prod, sz * 2) / maskOf(sz)));
      } else throw new Crash('f6/f7 sub'); // div/idiv 子集外，該案例算錯
    } else throw new Crash('unknown opcode 0x' + op.toString(16));

    rip = nextRip === null ? p : nextRip;
  }
}

// 完整判分（鏡像 judge.py judge() 的輸出形狀）。
// hexRaw: 使用者輸入（可含空白、大小寫）。回傳物件可直接 JSON 化。
export function judgeLeaf(hexRaw) {
  if (typeof hexRaw === 'string' && hexRaw.length > 4096) {
    return { verified: false, reject_code: 'too-big-128', message: '太長了，喵。',
             score: 0, bytes: Math.floor(hexRaw.length / 2), passed: 0,
             total: JUDGE_CASES.length, cases: [] };
  }
  const hex = typeof hexRaw === 'string' ? hexRaw.replace(/\s+/g, '').toLowerCase() : '';
  const v = verifyLeafHex(hex);
  if (!v.ok) {
    return { verified: false, reject_code: v.reject_code, message: v.message,
             score: 0, bytes: v.bytes ?? Math.floor(hex.length / 2),
             passed: 0, total: JUDGE_CASES.length, cases: [] };
  }
  const code = v.bytes;
  let passed = 0;
  const cases = JUDGE_CASES.map(([input, exp]) => {
    let got = null, ok = false;
    try { got = runOne(code, input); ok = got === exp; } catch { got = null; }
    if (ok) passed++;
    return { in: input.slice(0, 20), exp, got, ok };
  });
  return {
    verified: true, reject_code: null, bytes: code.length,
    passed, total: JUDGE_CASES.length,
    score: Math.round(passed / JUDGE_CASES.length * 1000) - code.length,
    cases,
  };
}
