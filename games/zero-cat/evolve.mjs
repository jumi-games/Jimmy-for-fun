// zero-b-evolve.mjs — 部門B（進化引擎）: byte 變異進化貓
//
// 祖先 leaf hex (30 bytes), System V: f(rdi=ptr, rsi=len) -> eax = 10 * count('c')
//   31 c0                xor  eax,eax
//   48 85 f6             test rsi,rsi
//   74 16                je   done
//   31 d2                xor  edx,edx
// loop:
//   0f b6 0c 17          movzx ecx, byte [rdi+rdx]
//   83 f9 63             cmp  ecx, 0x63 ('c')
//   75 03                jne  next
//   83 c0 0a             add  eax, 10
// next:
//   48 ff c2             inc  rdx
//   48 39 f2             cmp  rdx, rsi
//   72 ec                jb   loop
// done:
//   c3                   ret
//
// 方法:
//   - 基因 = 原始 machine-code bytes (leaf hex)。族群演化, 不是手寫優化。
//   - Verifier 篩選 (不合格者不進族群, 重抽至多 20 次):
//       * 長度 > 128 bytes        -> 拒
//       * 含 contiguous 0f 05      -> 拒 (syscall; 不分指令對齊, 保守掃描)
//       * 不含 0xc3 (ret)          -> 拒
//   - Fitness (主): 數 c 得分正確率 = exact-match 測試比例,
//     expected = 10 * count('c')。空字串測試的 buffer 後方毒化為 'c',
//     越界讀一個 byte 就會被抓到。
//   - Selection score = 正確率 + 0.01*接近度 - 0.0001*長度。
//     接近度與長度都是 < 一題正確率的 tie-breaker: 正確率永遠優先,
//     同正確率時較短者勝 (祖先已 100% 時, 變強只能是同分更短)。
//   - 變異算子 (通用, 非針對已知解): 替換 byte / byte +-1 / 刪除 /
//     插入 / 複製片段; 25% 單點交叉。替換值來源: 祖先字母表 /
//     小數值 (offset/imm) / 常見 opcode / 均勻隨機。
//   - 精英保留 4 隻 (elitism): 最佳個體不會遺失, 這點明講 —
//     所以「最佳退化」被構造排除, 要看的是族群平均與對照組。
//   - 對照組 (drift): 同初始族群、同變異、同 verifier, 但親代隨機選、
//     無精英。選汰組 vs 對照組的差距才是選汰的證據。
//   - 執行: JS x86-64 子集 emulator (步數上限 10000/題, 記憶體邊界檢查,
//     未知 opcode = crash = 該題錯誤), 不直接執行變異 code。
//     限制: emulator 只涵蓋常見整數指令子集; 用到子集外指令的變異體
//     會被低估。64-bit 暫存器以 JS Number 儲存, 超過 2^53 的運算不精確
//     (本任務分數很小, 不影響祖先與近親)。
//
// 用法: node /tmp/zero-b-evolve.mjs [--seed N] [--generations N>=200]
//       [--pop N] [--no-control] [--selftest]

const ANCESTOR_HEX =
  "31c04885f6741631d20fb60c1783f963750383c00a48ffc24839f272ecc3";
const MAX_LEN = 128;
const STEP_LIMIT = 10000;
const MEM_SIZE = 8192;
const DATA_ADDR = 0x1000;
const STACK_TOP = 0x1f00;
const SENTINEL = 0x7fffffff;

// ---------- RNG (seeded, reproducible) ----------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hexToBytes = (h) => [...h.match(/../g)].map((x) => parseInt(x, 16));
const bytesToHex = (b) => b.map((x) => x.toString(16).padStart(2, "0")).join("");
const ANCESTOR = hexToBytes(ANCESTOR_HEX);

// ---------- 測試集 (固定, 與演化 seed 無關) ----------
function buildTests() {
  const fixed = [
    "", "c", "a", "C", "cc", "ca", "ac", "ccc", "abc", "c c c",
    "banana", "cccccc", "xyz", "c".repeat(20), "ab".repeat(10),
    "cab c", "cccccccccc", "a".repeat(17), "cabcabcabc",
  ];
  const rng = mulberry32(12345);
  const alphabet = "abcxyz C";
  const random = [];
  for (let i = 0; i < 9; i++) {
    const len = Math.floor(rng() * 25);
    let s = "";
    for (let j = 0; j < len; j++) s += alphabet[Math.floor(rng() * alphabet.length)];
    random.push(s);
  }
  return [...fixed, ...random].map((s) => ({
    input: s,
    expected: 10 * [...s].filter((ch) => ch === "c").length,
  }));
}
const TESTS = buildTests();

// ---------- Verifier ----------
function verify(genome) {
  const reasons = [];
  if (genome.length === 0) reasons.push("empty");
  if (genome.length > MAX_LEN) reasons.push(`len>${MAX_LEN}`);
  for (let i = 0; i + 1 < genome.length; i++) {
    if (genome[i] === 0x0f && genome[i + 1] === 0x05) { reasons.push("syscall 0f05"); break; }
  }
  if (!genome.includes(0xc3)) reasons.push("no ret");
  return { ok: reasons.length === 0, reasons };
}

// ---------- x86-64 子集 emulator ----------
const mem = new Uint8Array(MEM_SIZE);
class Crash extends Error {}
const maskOf = (size) => (size === 8 ? 2 ** 64 : 2 ** (size * 8));
function trunc(v, size) {
  const m = maskOf(size);
  v = v % m;
  return v < 0 ? v + m : v;
}
function toSigned(v, size) {
  const bits = size * 8;
  v = trunc(v, size);
  return v >= 2 ** (bits - 1) ? v - 2 ** bits : v;
}

const WINDOWS = [[0, 512], [DATA_ADDR, DATA_ADDR + 512], [STACK_TOP - 256, STACK_TOP + 64]];
function runOne(genome, test) {
  mem.fill(0xcc, 0, 512); // code 外 = int3 毒化, 跳出去就 crash
  mem.set(genome, 0);
  mem.fill(0x63, DATA_ADDR, DATA_ADDR + 512); // buffer 後方毒化 'c': 越界讀被抓
  for (let i = 0; i < test.input.length; i++) mem[DATA_ADDR + i] = test.input.charCodeAt(i);
  mem.fill(0, STACK_TOP - 256, STACK_TOP + 64);
  // regs: 0 rax 1 rcx 2 rdx 3 rbx 4 rsp 5 rbp 6 rsi 7 rdi 8..15
  const R = new Array(16).fill(0);
  R[0] = 999; R[1] = 777; R[2] = 555; R[3] = 333; // 毒化: 沒清零就露餡
  for (let i = 8; i < 16; i++) R[i] = 100 + i;
  R[6] = test.input.length; R[7] = DATA_ADDR;
  R[4] = STACK_TOP - 8;
  writeMem(R[4], SENTINEL, 8);
  let rip = 0, ZF = 0, SF = 0, CF = 0, OF = 0;
  let steps = 0;

  function inWindow(addr, size) {
    return WINDOWS.some(([lo, hi]) => addr >= lo && addr + size <= hi);
  }
  function readMem(addr, size) {
    if (!inWindow(addr, size)) throw new Crash("mem read OOB");
    let v = 0;
    for (let i = size - 1; i >= 0; i--) v = v * 256 + mem[addr + i];
    return v;
  }
  function writeMem(addr, v, size) {
    if (!inWindow(addr, size)) throw new Crash("mem write OOB");
    v = trunc(v, size);
    for (let i = 0; i < size; i++) { mem[addr + i] = v % 256; v = Math.floor(v / 256); }
  }
  function getReg(idx, size, rex) {
    if (size === 1 && !rex && idx >= 4 && idx <= 7) return (R[idx - 4] >> 8) & 0xff; // ah/ch/dh/bh
    return trunc(R[idx], size);
  }
  function setReg(idx, size, rex, v) {
    if (size === 1 && !rex && idx >= 4 && idx <= 7) {
      const base = idx - 4;
      R[base] = (R[base] & ~0xff00) + ((v & 0xff) << 8);
      return;
    }
    if (size === 8) R[idx] = trunc(v, 8);
    else if (size === 4) R[idx] = trunc(v, 4); // 32-bit 寫入 zero-extend
    else R[idx] = trunc(R[idx], 8) - trunc(R[idx], size) + trunc(v, size);
  }
  function setSZP(v, size) {
    v = trunc(v, size);
    ZF = v === 0 ? 1 : 0;
    SF = v >= 2 ** (size * 8 - 1) ? 1 : 0;
  }
  // ALU op: 0 add 1 or 2 adc 3 sbb 4 and 5 sub 6 xor 7 cmp(test 用 and 語意)
  function alu(op, a, b, size, writeBack = true) {
    a = trunc(a, size); b = trunc(b, size);
    let r;
    const signBit = 2 ** (size * 8 - 1);
    if (op === 0 || op === 2) {
      const full = a + b + (op === 2 ? CF : 0);
      r = trunc(full, size);
      CF = full >= maskOf(size) ? 1 : 0;
      OF = ((a >= signBit) === (b >= signBit)) && ((r >= signBit) !== (a >= signBit)) ? 1 : 0;
    } else if (op === 5 || op === 7 || op === 3) {
      const sub = b + (op === 3 ? CF : 0);
      r = trunc(a - sub, size);
      CF = a < sub ? 1 : 0;
      OF = ((a >= signBit) !== (b >= signBit)) && ((r >= signBit) !== (a >= signBit)) ? 1 : 0;
    } else if (op === 1) { r = trunc(a | b, size); CF = 0; OF = 0; }
    else if (op === 4) { r = trunc(a & b, size); CF = 0; OF = 0; }
    else if (op === 6) { r = trunc(a ^ b, size); CF = 0; OF = 0; }
    else throw new Crash("alu op");
    setSZP(r, size);
    return r;
  }
  function cond(cc) {
    switch (cc & 0xf) {
      case 0x0: return OF === 1; case 0x1: return OF === 0;
      case 0x2: return CF === 1; case 0x3: return CF === 0;
      case 0x4: return ZF === 1; case 0x5: return ZF === 0;
      case 0x6: return CF === 1 || ZF === 1; case 0x7: return CF === 0 && ZF === 0;
      case 0x8: return SF === 1; case 0x9: return SF === 0;
      case 0xa: return false; case 0xb: return true; // PF 未實作, 近似
      case 0xc: return SF !== OF; case 0xd: return SF === OF;
      case 0xe: return ZF === 1 || SF !== OF; case 0xf: return ZF === 0 && SF === OF;
    }
  }
  function push(v) { R[4] -= 8; writeMem(R[4], v, 8); }
  function pop() { const v = readMem(R[4], 8); R[4] += 8; return v; }

  try {
    while (true) {
      if (++steps > STEP_LIMIT) throw new Crash("step limit");
      if (rip < 0 || rip >= MEM_SIZE) throw new Crash("rip OOB");
      let p = rip;
      let opSize16 = false, rex = 0;
      // prefixes
      while (true) {
        const b = mem[p];
        if (b === 0x66) { opSize16 = true; p++; }
        else if (b === 0x67 || b === 0xf0 || b === 0xf2 || b === 0xf3 ||
                 b === 0x2e || b === 0x36 || b === 0x3e || b === 0x26 ||
                 b === 0x64 || b === 0x65) p++;
        else break;
        if (p >= MEM_SIZE) throw new Crash("prefix OOB");
      }
      if (mem[p] >= 0x40 && mem[p] <= 0x4f) { rex = mem[p]; p++; }
      const rexW = (rex >> 3) & 1, rexR = (rex >> 2) & 1, rexX = (rex >> 1) & 1, rexB = rex & 1;
      const size = opSize16 ? 2 : rexW ? 8 : 4;
      const op = mem[p++];
      const imm = (n) => { const v = readMem(p, n); p += n; return v; };
      const immS = (n) => toSigned(imm(n), n);
      // ModRM 解析; 回傳 operand 物件, 並推進 p
      const modrm = () => {
        const m = mem[p++];
        const mod = m >> 6, reg = ((m >> 3) & 7) + rexR * 8, rm = (m & 7) + rexB * 8;
        if (mod === 3) return { reg, kind: "reg", rmReg: rm };
        let addr = 0, hasBase = true;
        const rmLow = m & 7;
        if (rmLow === 4) { // SIB
          const sib = mem[p++];
          const scale = 1 << (sib >> 6);
          const index = ((sib >> 3) & 7) + rexX * 8;
          const base = (sib & 7) + rexB * 8;
          if (!(((sib >> 3) & 7) === 4 && !rexX)) addr += R[index] * scale;
          if ((sib & 7) === 5 && mod === 0) { hasBase = false; addr += immS(4); }
          else addr += R[base];
        } else if (rmLow === 5 && mod === 0) {
          addr = p + 4 + immS(4); // rip-relative (disp 後的 rip)
          return { reg, kind: "mem", addr };
        } else addr = R[rm];
        if (mod === 1) addr += immS(1);
        else if (mod === 2) addr += immS(4);
        return { reg, kind: "mem", addr };
      };
      const readOp = (o, sz) => o.kind === "reg" ? getReg(o.rmReg, sz, rex) : readMem(o.addr, sz);
      const writeOp = (o, sz, v) => {
        if (o.kind === "reg") setReg(o.rmReg, sz, rex, v);
        else writeMem(o.addr, v, sz);
      };

      let nextRip = null; // null = p (順序執行)
      if (op === 0x0f) {
        const op2 = mem[p++];
        if (op2 === 0x05) throw new Crash("syscall");
        if (op2 >= 0x80 && op2 <= 0x8f) {
          const rel = immS(4);
          if (cond(op2 & 0xf)) nextRip = p + rel;
        } else if (op2 === 0xb6 || op2 === 0xb7 || op2 === 0xbe || op2 === 0xbf) {
          const srcSize = (op2 === 0xb6 || op2 === 0xbe) ? 1 : 2;
          const o = modrm();
          let v = readOp(o, srcSize);
          if (op2 === 0xbe || op2 === 0xbf) v = trunc(toSigned(v, srcSize), size);
          setReg(o.reg, size, rex, v);
        } else if (op2 === 0xaf) { // imul reg, rm
          const o = modrm();
          const r = toSigned(getReg(o.reg, size, rex), size) * toSigned(readOp(o, size), size);
          setReg(o.reg, size, rex, r); setSZP(r, size);
          CF = OF = (r !== toSigned(r, size)) ? 1 : 0;
        } else throw new Crash("0f opcode");
      } else if (op < 0x40 && (op & 7) <= 5 && ![0x06,0x07,0x0e,0x16,0x17,0x1e,0x1f,0x27,0x2f,0x37,0x3f].includes(op)) {
        const aluOp = op >> 3, form = op & 7;
        if (form <= 3) {
          const sz = (form & 1) ? size : 1;
          const o = modrm();
          if (form <= 1) { // rm op= reg
            const r = alu(aluOp, readOp(o, sz), getReg(o.reg, sz, rex), sz);
            if (aluOp !== 7) writeOp(o, sz, r);
          } else { // reg op= rm
            const r = alu(aluOp, getReg(o.reg, sz, rex), readOp(o, sz), sz);
            if (aluOp !== 7) setReg(o.reg, sz, rex, r);
          }
        } else { // al/eax, imm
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
        if (o.kind !== "mem") throw new Crash("lea reg");
        setReg(o.reg, size, rex, o.addr);
      } else if (op === 0x86 || op === 0x87) {
        const sz = op === 0x86 ? 1 : size; const o = modrm();
        const a = readOp(o, sz), b = getReg(o.reg, sz, rex);
        writeOp(o, sz, b); setReg(o.reg, sz, rex, a);
      } else if (op === 0x80 || op === 0x81 || op === 0x83) {
        const sz = op === 0x80 ? 1 : size; const o = modrm();
        const aluOp = (o.reg & 7);
        const v = op === 0x81 ? imm(4) : op === 0x83 ? trunc(immS(1), sz) : imm(1);
        const r = alu(aluOp, readOp(o, sz), v, sz);
        if (aluOp !== 7) writeOp(o, sz, r);
      } else if (op === 0xc6 || op === 0xc7) {
        const sz = op === 0xc6 ? 1 : size; const o = modrm();
        if ((o.reg & 7) !== 0) throw new Crash("c6/c7 reg");
        writeOp(o, sz, sz === 1 ? imm(1) : imm(4));
      } else if (op >= 0xb0 && op <= 0xb7) {
        setReg((op & 7) + rexB * 8, 1, rex, imm(1));
      } else if (op >= 0xb8 && op <= 0xbf) {
        setReg((op & 7) + rexB * 8, size, rex, rexW ? imm(8) : imm(4));
      } else if (op >= 0x50 && op <= 0x57) {
        push(R[(op & 7) + rexB * 8]);
      } else if (op >= 0x58 && op <= 0x5f) {
        const v = pop(); R[(op & 7) + rexB * 8] = v;
      } else if (op === 0x68) push(trunc(immS(4), 8));
      else if (op === 0x6a) push(trunc(immS(1), 8));
      else if (op >= 0x91 && op <= 0x97) {
        const idx = (op & 7) + rexB * 8;
        const t = R[0]; R[0] = R[idx]; R[idx] = t;
      } else if (op === 0x90) { /* nop */ }
      else if (op === 0x98) setReg(0, size, rex, trunc(toSigned(getReg(0, size === 8 ? 4 : 2, rex), size === 8 ? 4 : 2), size));
      else if (op === 0x99) { R[2] = toSigned(R[0], size) < 0 ? trunc(-1, size) : 0; if (size === 4) R[2] = trunc(R[2], 4); }
      else if (op === 0x9c) push((ZF << 6) | (SF << 7) | CF | (OF << 11));
      else if (op === 0x9d) { const v = pop(); CF = v & 1; ZF = (v >> 6) & 1; SF = (v >> 7) & 1; OF = (v >> 11) & 1; }
      else if (op === 0xf8) CF = 0;
      else if (op === 0xf9) CF = 1;
      else if (op === 0xfc || op === 0xfd) { /* cld/std */ }
      else if (op === 0xc9) { R[4] = R[5]; R[5] = pop(); }
      else if (op === 0xc3 || op === 0xc2) {
        const target = pop();
        if (op === 0xc2) R[4] += imm(2);
        if (target === SENTINEL) return { ok: true, value: trunc(R[0], 4), steps };
        nextRip = target;
      } else if (op === 0xe8) { const rel = immS(4); push(p); nextRip = p + rel; }
      else if (op === 0xe9) { const rel = immS(4); nextRip = p + rel; }
      else if (op === 0xeb) { const rel = immS(1); nextRip = p + rel; }
      else if (op >= 0x70 && op <= 0x7f) {
        const rel = immS(1);
        if (cond(op & 0xf)) nextRip = p + rel;
      } else if (op >= 0xe0 && op <= 0xe3) {
        const rel = immS(1);
        if (op === 0xe3) { if (R[1] === 0) nextRip = p + rel; }
        else {
          R[1] = trunc(R[1] - 1, 8);
          const take = op === 0xe2 ? R[1] !== 0
            : op === 0xe1 ? (R[1] !== 0 && ZF === 1)
            : (R[1] !== 0 && ZF === 0);
          if (take) nextRip = p + rel;
        }
      } else if (op === 0x69 || op === 0x6b) {
        const o = modrm();
        const v = op === 0x69 ? immS(4) : immS(1);
        const r = toSigned(readOp(o, size), size) * v;
        setReg(o.reg, size, rex, r); setSZP(r, size);
      } else if (op === 0xff || op === 0xfe) {
        const sz = op === 0xfe ? 1 : size; const o = modrm();
        const sub = o.reg & 7;
        if (sub === 0 || sub === 1) {
          const savedCF = CF;
          const r = alu(sub === 0 ? 0 : 5, readOp(o, sz), 1, sz);
          CF = savedCF; writeOp(o, sz, r);
        } else if (op === 0xff && sub === 2) { const t = readOp(o, 8); push(p); nextRip = t; }
        else if (op === 0xff && sub === 4) { nextRip = readOp(o, 8); }
        else if (op === 0xff && sub === 6) { push(readOp(o, 8)); }
        else throw new Crash("ff/fe sub");
      } else if (op === 0xf6 || op === 0xf7) {
        const sz = op === 0xf6 ? 1 : size; const o = modrm();
        const sub = o.reg & 7;
        if (sub === 0) { alu(4, readOp(o, sz), sz === 1 ? imm(1) : imm(4), sz); }
        else if (sub === 2) { const r = trunc(~readOp(o, sz), sz); writeOp(o, sz, r); }
        else if (sub === 3) {
          const a = readOp(o, sz); const r = alu(5, 0, a, sz);
          CF = a === 0 ? 0 : 1; writeOp(o, sz, r);
        } else if (sub === 4 || sub === 5) { // mul/imul
          const a = BigInt(trunc(getReg(0, sz, rex), sz));
          const b = BigInt(trunc(readOp(o, sz), sz));
          const prod = sub === 4 ? a * b
            : BigInt(toSigned(Number(a), sz)) * BigInt(toSigned(Number(b), sz));
          const bits = BigInt(sz * 8);
          const low = prod & ((1n << bits) - 1n);
          const high = (prod >> bits) & ((1n << bits) - 1n);
          setReg(0, sz, rex, Number(low));
          if (sz === 1) setReg(0, 2, rex, Number(prod & 0xffffn));
          else setReg(2, sz, rex, Number(high));
          setSZP(Number(low), sz);
        } else if (sub === 6 || sub === 7) { // div/idiv
          const divisor = sub === 6 ? readOp(o, sz) : toSigned(readOp(o, sz), sz);
          if (divisor === 0) throw new Crash("div0");
          let dividend, q, r;
          if (sz === 1) {
            dividend = sub === 6 ? getReg(0, 2, rex) : toSigned(getReg(0, 2, rex), 2);
            q = Math.trunc(dividend / divisor); r = dividend % divisor;
            if (q > 255 || q < -128) throw new Crash("div overflow");
            setReg(0, 1, rex, q);
            R[0] = (R[0] & ~0xff00) + ((r & 0xff) << 8);
          } else {
            dividend = sub === 6
              ? getReg(2, sz, rex) * maskOf(sz) + getReg(0, sz, rex)
              : toSigned(getReg(0, sz, rex), sz); // 高位近似: 只看低位
            q = Math.trunc(dividend / divisor); r = dividend % divisor;
            setReg(0, sz, rex, q); setReg(2, sz, rex, r);
          }
        } else throw new Crash("f6/f7 sub");
      } else if ([0xc0, 0xc1, 0xd0, 0xd1, 0xd2, 0xd3].includes(op)) {
        const sz = (op & 1) ? size : 1; const o = modrm();
        const sub = o.reg & 7;
        let count = op <= 0xc1 ? imm(1) : op <= 0xd1 ? 1 : getReg(1, 1, rex);
        count &= sz === 8 ? 63 : 31;
        let v = readOp(o, sz);
        if (count > 0) {
          if (sub === 4) { CF = (v >> (sz * 8 - count)) & 1; v = trunc(v * 2 ** count, sz); }
          else if (sub === 5) { CF = Math.floor(v / 2 ** (count - 1)) & 1; v = Math.floor(v / 2 ** count); }
          else if (sub === 7) { v = trunc(Math.floor(toSigned(v, sz) / 2 ** count), sz); }
          else if (sub === 0) { const bits = sz * 8; v = trunc(v * 2 ** count + Math.floor(v / 2 ** (bits - count)), sz); }
          else if (sub === 1) { const bits = sz * 8; v = trunc(Math.floor(v / 2 ** count) + v * 2 ** (bits - count), sz); }
          else throw new Crash("shift sub");
          if (sub >= 4) { setSZP(v, sz); OF = 0; }
          writeOp(o, sz, v);
        }
      } else if (op === 0xcc || op === 0xcd || op === 0xf4) {
        throw new Crash("int3/int/hlt");
      } else {
        throw new Crash(`unknown opcode ${op.toString(16)}`);
      }
      rip = nextRip === null ? p : nextRip;
    }
  } catch (e) {
    if (e instanceof Crash) return { ok: false, value: null, steps, crash: e.message };
    throw e;
  }
}

// ---------- Fitness (含 cache) ----------
const fitnessCache = new Map();
function evaluate(genome) {
  const key = bytesToHex(genome);
  const hit = fitnessCache.get(key);
  if (hit) return hit;
  let correct = 0, closeness = 0, crashes = 0, totalSteps = 0;
  for (const t of TESTS) {
    const r = runOne(genome, t);
    totalSteps += r.steps;
    if (!r.ok) { crashes++; continue; }
    if (r.value === t.expected) correct++;
    closeness += Math.max(0, 1 - Math.abs(r.value - t.expected) / (t.expected + 10));
  }
  const rate = correct / TESTS.length;
  const result = {
    correct, total: TESTS.length, rate,
    closeness: closeness / TESTS.length,
    crashes, avgSteps: totalSteps / TESTS.length,
    selection: rate + 0.01 * (closeness / TESTS.length) - 0.0001 * genome.length,
    len: genome.length, hex: key,
  };
  fitnessCache.set(key, result);
  return result;
}

// ---------- 變異 / 交叉 ----------
const ANCESTOR_ALPHABET = [...new Set(ANCESTOR)];
const COMMON_OPCODES = [
  0x31, 0x33, 0x29, 0x01, 0x03, 0x85, 0x39, 0x3b, 0x83, 0x81, 0x80,
  0x74, 0x75, 0x72, 0x73, 0xeb, 0xe9, 0x90, 0xc3, 0x48, 0x49, 0xff,
  0xfe, 0x0f, 0xb6, 0x8a, 0x88, 0x89, 0x8b, 0xc0, 0xc2, 0xd2, 0xf6,
  0x63, 0x0a, 0x17, 0x0c, 0x04, 0x0c, 0x14, 0x1c, 0x24, 0x2c, 0x34, 0x3c,
];
function randomByte(rng) {
  const r = rng();
  if (r < 0.35) return ANCESTOR_ALPHABET[Math.floor(rng() * ANCESTOR_ALPHABET.length)];
  if (r < 0.60) return Math.floor(rng() * 0x21); // 小數值: offset / imm
  if (r < 0.80) return COMMON_OPCODES[Math.floor(rng() * COMMON_OPCODES.length)];
  return Math.floor(rng() * 256);
}
function mutate(genome, rng) {
  const g = [...genome];
  const nMut = rng() < 0.6 ? 1 : rng() < 0.75 ? 2 : 3;
  for (let i = 0; i < nMut; i++) {
    if (g.length === 0) { g.push(randomByte(rng)); continue; }
    const r = rng();
    const pos = Math.floor(rng() * g.length);
    if (r < 0.45) g[pos] = randomByte(rng);                       // 替換
    else if (r < 0.65) g[pos] = (g[pos] + (rng() < 0.5 ? 1 : 255)) & 0xff; // +-1
    else if (r < 0.83) g.splice(pos, 1);                          // 刪除
    else if (r < 0.95) g.splice(pos, 0, randomByte(rng));         // 插入
    else {                                                        // 複製片段
      const len = 1 + Math.floor(rng() * Math.min(4, g.length));
      const start = Math.floor(rng() * (g.length - len + 1));
      g.splice(pos, 0, ...g.slice(start, start + len));
    }
  }
  return g;
}
function crossover(a, b, rng) {
  const cutA = Math.floor(rng() * (a.length + 1));
  const cutB = Math.floor(rng() * (b.length + 1));
  return [...a.slice(0, cutA), ...b.slice(cutB)];
}

// ---------- 演化主迴圈 ----------
function evolve({ seed, generations, popSize, mode }) {
  const rng = mulberry32(seed);
  const elites = mode === "selected" ? 4 : 0;
  let verifierRejects = 0, verifierAttempts = 0, forcedClones = 0;
  const rejectReasons = {};

  const screened = (make) => {
    for (let attempt = 0; attempt < 20; attempt++) {
      verifierAttempts++;
      const child = make();
      const v = verify(child);
      if (v.ok) return child;
      verifierRejects++;
      for (const reason of v.reasons) rejectReasons[reason] = (rejectReasons[reason] || 0) + 1;
    }
    forcedClones++;
    return null;
  };

  // 初始族群: 祖先 1 隻 + 祖先的變異後代 (兩組相同 seed 起點)
  let pop = [[...ANCESTOR]];
  while (pop.length < popSize) {
    const child = screened(() => mutate(ANCESTOR, rng));
    pop.push(child ?? [...ANCESTOR]);
  }

  const history = [];
  const record = (gen) => {
    const fits = pop.map(evaluate);
    const rates = fits.map((f) => f.rate).sort((x, y) => x - y);
    const best = fits.reduce((a, b) => (b.selection > a.selection ? b : a));
    const bestRate = Math.max(...rates);
    const bestLenAtBestRate = Math.min(...fits.filter((f) => f.rate === bestRate).map((f) => f.len));
    const entry = {
      gen, bestRate,
      meanRate: rates.reduce((s, x) => s + x, 0) / rates.length,
      medianRate: rates[Math.floor(rates.length / 2)],
      bestLenAtBestRate,
      championHex: best.hex, championLen: best.len, championRate: best.rate,
      unique: new Set(pop.map(bytesToHex)).size,
      meanCrashes: fits.reduce((s, f) => s + f.crashes, 0) / fits.length,
    };
    history.push(entry);
    return { fits, entry };
  };

  let { fits } = record(0);
  for (let gen = 1; gen <= generations; gen++) {
    const ranked = pop.map((g, i) => ({ g, f: fits[i] }))
      .sort((a, b) => b.f.selection - a.f.selection);
    const next = ranked.slice(0, elites).map((x) => [...x.g]);
    const pickParent = () => {
      if (mode !== "selected") return pop[Math.floor(rng() * pop.length)];
      let bestIdx = Math.floor(rng() * pop.length);
      for (let t = 1; t < 3; t++) {
        const idx = Math.floor(rng() * pop.length);
        if (fits[idx].selection > fits[bestIdx].selection) bestIdx = idx;
      }
      return pop[bestIdx];
    };
    while (next.length < popSize) {
      const parentA = pickParent();
      const child = screened(() => {
        const base = rng() < 0.25 ? crossover(parentA, pickParent(), rng) : parentA;
        return mutate(base, rng);
      });
      next.push(child ?? [...parentA]);
    }
    pop = next;
    ({ fits } = record(gen));
  }

  const finalFits = pop.map(evaluate);
  const champion = finalFits.reduce((a, b) => (b.selection > a.selection ? b : a));
  return {
    mode, seed, generations, popSize, history, champion,
    verifierRejects, verifierAttempts, forcedClones, rejectReasons,
    finalMeanRate: history[history.length - 1].meanRate,
    finalMedianRate: history[history.length - 1].medianRate,
    finalUnique: history[history.length - 1].unique,
  };
}

// ---------- Selftest ----------
function selftest() {
  const cases = [];
  const check = (name, cond, detail) => {
    cases.push({ name, pass: !!cond, detail });
    if (!cond) console.error(`FAIL ${name}: ${detail}`);
  };
  const anc = evaluate(ANCESTOR);
  check("ancestor 100%", anc.rate === 1, `${anc.correct}/${anc.total}`);
  check("ancestor len 30", ANCESTOR.length === 30, `${ANCESTOR.length}`);
  // 手工 29-byte 近親 (test esi,esi; je 與 ret 同步位移, offset 不變) 應仍 100%: 證明 emulator 不偏袒祖先
  const cousin29 = hexToBytes("31c085f6741631d20fb60c1783f963750383c00a48ffc24839f272ecc3");
  const c29 = evaluate(cousin29);
  check("29B cousin 100%", c29.rate === 1 && cousin29.length === 29, `${c29.correct}/${c29.total} len=${cousin29.length}`);
  // 數 'a' 而非 'c' 的變體應明顯不及格
  const countA = [...ANCESTOR]; countA[15] = 0x61;
  check("count-a variant low", evaluate(countA).rate < 0.6, `${evaluate(countA).rate}`);
  // 加 1 而非加 10
  const add1 = [...ANCESTOR]; add1[20] = 0x01;
  check("add-1 variant low", evaluate(add1).rate < 0.6, `${evaluate(add1).rate}`);
  // verifier 三拒
  check("verifier syscall", !verify([0x0f, 0x05, 0xc3]).ok, "");
  check("verifier no-ret", !verify([0x31, 0xc0]).ok, "");
  check("verifier >128B", !verify([...Array(129).fill(0x90), 0xc3]).ok, "");
  check("verifier ancestor ok", verify(ANCESTOR).ok, "");
  // 無限迴圈 crash 而非 hang
  const loop = evaluate(hexToBytes("ebfec3")); // jmp $
  check("infinite loop crashes", loop.crashes === loop.total, `${loop.crashes}/${loop.total}`);
  const passed = cases.filter((c) => c.pass).length;
  console.log(`selftest: ${passed}/${cases.length} PASS`);
  for (const c of cases) console.log(`  ${c.pass ? "PASS" : "FAIL"} ${c.name} ${c.detail}`);
  return passed === cases.length;
}

// ---------- Main ----------
function parseArgs(argv) {
  const args = { seed: 20261215, generations: 200, pop: 128, control: true, selftest: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--seed") args.seed = Number(argv[++i]);
    else if (argv[i] === "--generations") args.generations = Number(argv[++i]);
    else if (argv[i] === "--pop") args.pop = Number(argv[++i]);
    else if (argv[i] === "--no-control") args.control = false;
    else if (argv[i] === "--selftest") args.selftest = true;
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (args.selftest) {
  process.exit(selftest() ? 0 : 1);
}
if (!selftest()) { console.error("selftest failed, abort"); process.exit(1); }

const ancestorFit = evaluate(ANCESTOR);
console.log(`\nancestor: ${ANCESTOR_HEX}`);
console.log(`ancestor: len=${ANCESTOR.length}B correctness=${ancestorFit.correct}/${ancestorFit.total} (${(ancestorFit.rate * 100).toFixed(1)}%) avgSteps=${ancestorFit.avgSteps.toFixed(1)}`);
console.log(`tests=${TESTS.length} pop=${args.pop} generations=${args.generations} seed=${args.seed}`);
console.log(`note: ancestor already at correctness ceiling; "stronger" can only mean same correctness, shorter.`);

const t0 = Date.now();
const selected = evolve({ seed: args.seed, generations: args.generations, popSize: args.pop, mode: "selected" });
const control = args.control
  ? evolve({ seed: args.seed, generations: args.generations, popSize: args.pop, mode: "drift" })
  : null;
const elapsedSec = (Date.now() - t0) / 1000;

console.log(`\ngen | best% | mean% | median% | bestLen@best | unique | meanCrashTests`);
for (const h of selected.history) {
  if (h.gen % 20 === 0 || h.gen === args.generations) {
    console.log(
      `${String(h.gen).padStart(3)} | ${(h.bestRate * 100).toFixed(1).padStart(5)} | ` +
      `${(h.meanRate * 100).toFixed(1).padStart(5)} | ${(h.medianRate * 100).toFixed(1).padStart(6)} | ` +
      `${String(h.bestLenAtBestRate).padStart(12)} | ${String(h.unique).padStart(6)} | ${h.meanCrashes.toFixed(1)}`);
  }
}

const champ = selected.champion;
let verdict;
if (champ.rate > ancestorFit.rate) verdict = "IMPROVED_CORRECTNESS";
else if (champ.rate === ancestorFit.rate && champ.len < ANCESTOR.length) verdict = "IMPROVED_SHORTER_SAME_CORRECTNESS";
else if (champ.rate === ancestorFit.rate && champ.len === ANCESTOR.length) verdict = "MAINTAINED_NO_IMPROVEMENT";
else verdict = "DEGRADED";

console.log(`\n--- selected line ---`);
console.log(`champion: ${champ.hex}`);
console.log(`champion: len=${champ.len}B (ancestor ${ANCESTOR.length}B) correctness=${champ.correct}/${champ.total} (${(champ.rate * 100).toFixed(1)}%) avgSteps=${champ.avgSteps.toFixed(1)} crashes=${champ.crashes}`);
console.log(`champion is ancestor clone: ${champ.hex === ANCESTOR_HEX}`);
console.log(`final population: mean=${(selected.finalMeanRate * 100).toFixed(1)}% median=${(selected.finalMedianRate * 100).toFixed(1)}% unique=${selected.finalUnique}/${args.pop}`);
console.log(`verifier: ${selected.verifierRejects}/${selected.verifierAttempts} attempts rejected (${(100 * selected.verifierRejects / selected.verifierAttempts).toFixed(1)}%) reasons=${JSON.stringify(selected.rejectReasons)} forcedClones=${selected.forcedClones}`);
if (control) {
  console.log(`\n--- drift control (no selection, no elitism) ---`);
  console.log(`control champion: ${control.champion.hex}`);
  console.log(`control champion: len=${control.champion.len}B correctness=${control.champion.correct}/${control.champion.total} (${(control.champion.rate * 100).toFixed(1)}%)`);
  console.log(`control final population: mean=${(control.finalMeanRate * 100).toFixed(1)}% median=${(control.finalMedianRate * 100).toFixed(1)}% unique=${control.finalUnique}/${args.pop}`);
  console.log(`control verifier: ${control.verifierRejects}/${control.verifierAttempts} rejected`);
}
console.log(`\nverdict: ${verdict}`);
console.log(`elapsed: ${elapsedSec.toFixed(1)}s, fitness cache entries=${fitnessCache.size}`);
console.log("JSON " + JSON.stringify({
  seed: args.seed, generations: args.generations, pop: args.pop, tests: TESTS.length,
  ancestor: { hex: ANCESTOR_HEX, len: ANCESTOR.length, rate: ancestorFit.rate },
  champion: { hex: champ.hex, len: champ.len, rate: champ.rate, correct: champ.correct, total: champ.total, avgSteps: champ.avgSteps },
  verdict,
  selectedFinalMean: selected.finalMeanRate, selectedFinalMedian: selected.finalMedianRate,
  verifierRejects: selected.verifierRejects, verifierAttempts: selected.verifierAttempts,
  control: control ? {
    championHex: control.champion.hex, championLen: control.champion.len,
    championRate: control.champion.rate, finalMean: control.finalMeanRate,
    finalMedian: control.finalMedianRate,
  } : null,
  elapsedSec,
}));
