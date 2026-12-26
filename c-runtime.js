/* A small C interpreter for beginners, written for this game.
   It really parses and runs the student's C code: types, integer division, overflow, printf and scanf behave as in C.
   It covers what the C module teaches (plus switch and simple functions). It has no arrays, pointers, structs or files.
   The whole thing is one function, so app.js can copy it into a Web Worker, away from the page. No eval is used. */
function CRuntime() {
'use strict';
const KEYWORDS = new Set('auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while _Bool'.split(' '));
const TYPE_WORDS = new Set('char const double float int long short signed unsigned void _Bool bool static register auto volatile'.split(' '));
const HEADERS = {'stdio.h':1,'conio.h':1,'math.h':1,'stdlib.h':1,'string.h':1,'ctype.h':1,'stdbool.h':1,'limits.h':1};
const LIB = {printf:'stdio.h',scanf:'stdio.h',puts:'stdio.h',putchar:'stdio.h',getchar:'stdio.h',getch:'conio.h',getche:'conio.h',clrscr:'conio.h',
  sqrt:'math.h',pow:'math.h',fabs:'math.h',ceil:'math.h',floor:'math.h',sin:'math.h',cos:'math.h',tan:'math.h',log:'math.h',log10:'math.h',exp:'math.h',abs:'stdlib.h',toupper:'ctype.h',tolower:'ctype.h'};
const MATH1 = {sqrt:Math.sqrt,fabs:Math.abs,ceil:Math.ceil,floor:Math.floor,sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log,log10:Math.log10,exp:Math.exp};
const RANK = {bool:0,char:1,uchar:1,short:2,ushort:2,int:3,uint:4,long:5,ulong:6,float:7,double:8};
const SIZE = {bool:1,char:1,uchar:1,short:2,ushort:2,int:4,uint:4,long:8,ulong:8,float:4,double:8};
const isF = t => t === 'float' || t === 'double', is64 = t => t === 'long' || t === 'ulong';
const SHOW = {uchar:'unsigned char',ushort:'unsigned short',uint:'unsigned int',long:'long long',ulong:'unsigned long long',bool:'_Bool'};
const show = t => SHOW[t] || t;

function err(line, en, bn, stage) { return {cErr:1, line, msg:[en, bn], stage:stage || 'compile'}; }

function near(a, b) { /* edit distance of at most 2, with swaps counted once */
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = [];
  for (let i = 0; i <= a.length; i++) { d[i] = [i]; for (let j = 1; j <= b.length; j++) {
    if (!i) { d[0][j] = j; continue; }
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
  } }
  return d[a.length][b.length];
}
function suggest(name, words) {
  let best = null, bd = 9;
  for (const w of words) { const d = w.toLowerCase() === name.toLowerCase() ? 0 : near(name.toLowerCase(), w); if (d < bd) { bd = d; best = w; } }
  return bd === 0 || bd === 1 && name.length > 2 || bd === 2 && name.length > 4 ? best : null;
}

/* ---------- reading the text into tokens ---------- */
const ESC = {n:'\n', t:'\t', '\\':'\\', '"':'"', "'":"'", a:'\x07', b:'\b', r:'\r', '0':'\0', f:'\f', v:'\v', '?':'?'};
const OPS = ['<<=','>>=','...','&&','||','==','!=','<=','>=','+=','-=','*=','/=','%=','&=','|=','^=','++','--','<<','>>','->','+','-','*','/','%','=','<','>','!','~','&','|','^','?',':',';',',','(',')','{','}','[',']','.'];
function lex(src, warns) {
  const T = [], inc = new Set(), macros = new Map();
  let i = 0, line = 1, lineHasToken = false;
  const n = src.length;
  function readStr(q) {
    const start = line; let s = ''; i++;
    for (;;) {
      if (i >= n || src[i] === '\n') throw q === '"'
        ? err(start, 'The text is not closed. Add a double quote " at its end.', 'লেখাটি বন্ধ করা হয়নি। শেষে একটি ডাবল কোট " দাও।')
        : err(start, "The character is not closed. Write it like 'A'.", "ক্যারেক্টারটি বন্ধ করা হয়নি। এভাবে লেখো: 'A'।");
      const c = src[i];
      if (c === q) { i++; return s; }
      if (c === '\\') {
        const e = src[i+1];
        if (ESC[e] === undefined) warns.push(err(line, `\\${e} is not an escape sequence that C knows.`, `\\${e} নামে C-তে কোনো এস্কেপ সিকোয়েন্স নেই।`));
        s += ESC[e] === undefined ? e : ESC[e]; i += 2; continue;
      }
      s += c; i++;
    }
  }
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; i++; lineHasToken = false; continue; }
    if (c === ' ' || c === '\t' || c === '\r' || c === '\u00a0') { i++; continue; }
    if (c === '/' && src[i+1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i+1] === '*') {
      const s = line; i += 2;
      while (i < n && !(src[i] === '*' && src[i+1] === '/')) { if (src[i] === '\n') line++; i++; }
      if (i >= n) throw err(s, 'The comment /* is not closed with */.', '/* দিয়ে শুরু করা কমেন্ট */ দিয়ে বন্ধ করা হয়নি।');
      i += 2; continue;
    }
    if (c === '#' && !lineHasToken) {
      let j = src.indexOf('\n', i); if (j < 0) j = n;
      const d = src.slice(i, j).replace(/\/\/.*|\/\*.*?\*\//g, '').trim(); i = j;
      let m;
      if (/^#\s*include\b/.test(d)) {
        m = d.match(/^#\s*include\s*(?:<\s*([^>]*?)\s*>|"([^"]*)")\s*(.*)$/);
        if (!m) throw err(line, 'Write the header inside < and >, like #include <stdio.h>.', 'হেডার ফাইল < ও >-এর ভেতরে লেখো, যেমন #include <stdio.h>।');
        const h = m[1] || m[2];
        if (m[3]) throw err(line, m[3][0] === ';' ? 'An #include line has no semicolon.' : 'Write only one header on this line.', m[3][0] === ';' ? '#include লাইনের শেষে সেমিকোলন বসে না।' : 'এই লাইনে শুধু একটি হেডার লেখো।');
        if (!HEADERS[h]) { const g = suggest(h, Object.keys(HEADERS)); throw err(line, `There is no header ${h} here.` + (g ? ` Did you mean ${g}?` : ''), `${h} নামে কোনো হেডার এখানে নেই।` + (g ? ` ${g} লিখতে চেয়েছিলে?` : '')); }
        inc.add(h);
      } else if ((m = d.match(/^#\s*define\s+([A-Za-z_]\w*)(\(?)(.*)$/))) {
        if (m[2]) throw err(line, 'Macros with brackets are not covered here.', 'বন্ধনীসহ ম্যাক্রো এখানে নেই।');
        const body = m[3].trim();
        if (/;$/.test(body)) throw err(line, 'A #define line has no semicolon.', '#define লাইনের শেষে সেমিকোলন বসে না।');
        if (/^=/.test(body)) throw err(line, 'A #define has no = sign. Write #define PI 3.14.', '#define-এ = চিহ্ন বসে না। লেখো #define PI 3.14।');
        macros.set(m[1], lex(body, warns).T.slice(0, -1));
      } else throw err(line, `C does not know this # line. Did you mean #include?`, `এই # লাইনটি C চেনে না। #include লিখতে চেয়েছিলে?`);
      continue;
    }
    lineHasToken = true;
    if (/[A-Za-z_]/.test(c)) {
      let j = i; while (j < n && /\w/.test(src[j])) j++;
      const v = src.slice(i, j); i = j;
      if (macros.has(v)) for (const t of macros.get(v)) T.push({...t, line, macro:v});
      else T.push({k:KEYWORDS.has(v) || v === 'bool' && inc.has('stdbool.h') ? 'kw' : 'id', v, line});
      continue;
    }
    if (/[0-9]/.test(c) || c === '.' && /[0-9]/.test(src[i+1] || '')) {
      const m = src.slice(i).match(/^(0[xX][0-9a-fA-F]+|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?)([uUlLfF]*)/);
      i += m[0].length;
      if (/\w/.test(src[i] || '')) { let j = i; while (/\w/.test(src[j] || '')) j++; const w = m[0] + src.slice(i, j); throw err(line, `${w} is not a valid name. A name cannot start with a digit.`, `${w} সঠিক নাম নয়। নামের শুরুতে সংখ্যা থাকতে পারে না।`); }
      const isHex = /^0[xX]/.test(m[1]), fl = !isHex && /[.eE]/.test(m[1]), sfx = m[2].toLowerCase();
      if (fl) T.push({k:'num', t:sfx === 'f' ? 'float' : 'double', v:sfx === 'f' ? Math.fround(+m[1]) : +m[1], line});
      else {
        if (/^0[0-9]*[89]/.test(m[1])) throw err(line, 'A whole number that starts with 0 is octal, so it cannot have 8 or 9.', '0 দিয়ে শুরু পূর্ণসংখ্যা অক্টাল, তাই এতে ৮ বা ৯ থাকতে পারে না।');
        const b = BigInt(/^0[0-7]+$/.test(m[1]) ? '0o' + m[1].slice(1) : m[1]);
        const u = sfx.includes('u'), l = sfx.includes('l');
        const t = l || b > (u || isHex ? 4294967295n : 2147483647n) ? (u || b > 9223372036854775807n ? 'ulong' : 'long') : u || b > 2147483647n ? 'uint' : 'int';
        T.push({k:'num', t, v:is64(t) ? b : Number(b), line});
      }
      continue;
    }
    if (c === '"') { const l = line; T.push({k:'str', v:readStr('"'), line:l}); continue; }
    if (c === "'") {
      const s = readStr("'");
      if (s.length !== 1) throw err(line, s.length ? "Single quotes hold one character only. Use double quotes for text." : "There is nothing between the single quotes.", s.length ? 'সিঙ্গেল কোটে মাত্র একটি ক্যারেক্টার থাকে। লেখার জন্য ডাবল কোট ব্যবহার করো।' : 'সিঙ্গেল কোটের ভেতরে কিছু নেই।');
      T.push({k:'num', t:'int', chr:1, v:(s.charCodeAt(0) << 24) >> 24, line}); continue;
    }
    if ('“”„‘’'.includes(c)) throw err(line, `Curly quote ${c} found. C needs the straight quote " or '.`, `বাঁকানো কোট ${c} পাওয়া গেছে। C-তে সোজা কোট " বা ' লাগে।`);
    if (/[০-৯]/.test(c)) throw err(line, 'Bangla digits found. Write numbers with 0 to 9.', 'বাংলা সংখ্যা পাওয়া গেছে। কোডে 0 থেকে 9 দিয়ে সংখ্যা লেখো।');
    if (c === '=' && src[i+1] === '<' || c === '=' && src[i+1] === '>') throw err(line, `Write ${src[i+1]}= , not =${src[i+1]} .`, `=${src[i+1]} নয়, ${src[i+1]}= লেখো।`);
    const op = OPS.find(o => src.startsWith(o, i));
    if (!op) throw err(line, `C does not know the character ${c} here.`, `${c} চিহ্নটি C এখানে চেনে না।`);
    T.push({k:'op', v:op, line}); i += op.length;
  }
  T.push({k:'eof', v:'', line});
  return {T, inc};
}

/* ---------- numbers ---------- */
function conv(from, to) {
  if (from === to) return null;
  const f64 = is64(from), ff = isF(from);
  switch (to) {
    case 'double': return f64 || from === 'float' ? Number : f64 ? Number : null;
    case 'float': return v => Math.fround(Number(v));
    case 'bool': return v => v ? 1 : 0;
    case 'long': return ff ? v => Number.isFinite(v) ? BigInt.asIntN(64, BigInt(Math.trunc(v))) : -9223372036854775808n : f64 ? v => BigInt.asIntN(64, v) : v => BigInt(v);
    case 'ulong': return ff ? v => Number.isFinite(v) ? BigInt.asUintN(64, BigInt(Math.trunc(v))) : 0n : v => BigInt.asUintN(64, BigInt(v));
  }
  const wrap = {int:v => v | 0, uint:v => v >>> 0, char:v => (v << 24) >> 24, uchar:v => v & 255, short:v => (v << 16) >> 16, ushort:v => v & 65535}[to];
  if (f64) return v => wrap(Number(BigInt.asIntN(32, v)));
  if (ff) return to === 'uint' ? v => Math.trunc(v) >>> 0 : v => { const x = Math.trunc(v); return x >= -2147483648 && x <= 2147483647 ? wrap(x) : wrap(-2147483648); };
  return RANK[from] < RANK[to] && !(to === 'uint' && from !== 'uchar' && from !== 'ushort' && from !== 'bool') && !(to === 'ushort' && from === 'char') ? null : wrap;
}
const promote = t => RANK[t] < 3 ? 'int' : t;
function common(a, b) { a = promote(a); b = promote(b); return RANK[a] >= RANK[b] ? a : b; }

/* exact decimal text of a double, rounded half to even as C libraries do */
function fixed(x, p) {
  if (x === 0) return p ? '0.' + '0'.repeat(p) : '0';
  const dv = new DataView(new ArrayBuffer(8)); dv.setFloat64(0, x);
  const bits = dv.getBigUint64(0), ex = Number(bits >> 52n & 2047n); let m = bits & 0xfffffffffffffn;
  if (ex) m |= 1n << 52n;
  const e = (ex || 1) - 1075; let q = m * 10n ** BigInt(p);
  if (e >= 0) q <<= BigInt(e);
  else { const den = 1n << BigInt(-e), r = q % den; q /= den; const two = r * 2n; if (two > den || two === den && q & 1n) q++; }
  let s = q.toString().padStart(p + 1, '0');
  return p ? s.slice(0, -p) + '.' + s.slice(-p) : s;
}
function expo(x, p) {
  if (x === 0) return fixed(0, p) + 'e+00';
  const dv = new DataView(new ArrayBuffer(8)); dv.setFloat64(0, x);
  const bits = dv.getBigUint64(0), ex = Number(bits >> 52n & 2047n), m = (bits & 0xfffffffffffffn) | (ex ? 1n << 52n : 0n), sh = (ex || 1) - 1075;
  let e = +x.toExponential(20).split('e')[1];
  for (;;) {
    let num = m, den = 1n; const k = p - e;
    if (sh >= 0) num <<= BigInt(sh); else den <<= BigInt(-sh);
    if (k >= 0) num *= 10n ** BigInt(k); else den *= 10n ** BigInt(-k);
    let q = num / den; const two = num % den * 2n; if (two > den || two === den && q & 1n) q++;
    const s = q.toString();
    if (s.length > p + 1) { e++; continue; }
    return s[0] + (p ? '.' + s.slice(1) : '') + 'e' + (e < 0 ? '-' : '+') + String(Math.abs(e)).padStart(2, '0');
  }
}
function general(x, p, alt) {
  if (x === 0) return '0'; p = p || 1;
  const e = +expo(x, p - 1).split('e')[1];
  let s = e < -4 || e >= p ? expo(x, p - 1) : fixed(x, p - 1 - e);
  if (!alt) s = s.replace(/(\.\d*?)0+(?=e|$)/, '$1').replace(/\.(?=e|$)/, '');
  return s;
}

/* ---------- printf and scanf formats ---------- */
function parseFormat(s, line, scan) {
  const parts = []; let lit = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== '%') { lit += s[i]; continue; }
    if (s[i+1] === '%') { lit += '%'; i++; continue; }
    const m = s.slice(i).match(/^%([-+ 0#]*)(\*|\d*)(?:\.(\d*))?(hh|h|ll|l|L)?([A-Za-z]?)/);
    const c = m[5];
    if (!c || !'dicfFeEgGuxXos'.includes(c)) throw err(line, `${m[0]} is not a format specifier. Common ones are %d, %f, %c and %lf.`, `${m[0]} কোনো ফরম্যাট স্পেসিফায়ার নয়। প্রচলিতগুলো হলো %d, %f, %c ও %lf।`);
    if (lit) parts.push(lit); lit = '';
    parts.push({flags:m[1], width:m[2] === '*' ? 0 : +m[2] || 0, skip:scan && m[2] === '*', prec:m[3] === undefined ? -1 : +m[3] || 0, len:m[4] || '', c, text:m[0]});
    i += m[0].length - 1;
  }
  if (lit) parts.push(lit);
  return parts;
}
const PRINT_SPEC = t => ({float:'%f', double:'%f', long:'%lld', ulong:'%llu', uint:'%u'})[t] || (t === 'char' ? '%c' : '%d');
const SCAN_SPEC = {int:'%d', float:'%f', double:'%lf', char:'%c', short:'%hd', long:'%lld', uint:'%u', ulong:'%llu'};
function formatOne(p, v) {
  let s, sign = '';
  const c = p.c;
  if (c === 'c') s = String.fromCharCode(Number(v) & 255);
  else if (c === 's') s = p.prec >= 0 ? v.slice(0, p.prec) : v;
  else if ('fFeEgG'.includes(c)) {
    const neg = v < 0 || Object.is(v, -0), a = Math.abs(v), pr = p.prec < 0 ? 6 : p.prec;
    s = !Number.isFinite(v) ? (Number.isNaN(v) ? 'nan' : 'inf') : c === 'f' || c === 'F' ? fixed(a, pr) : c === 'e' || c === 'E' ? expo(a, pr) : general(a, pr, p.flags.includes('#'));
    if (c === 'E' || c === 'G') s = s.toUpperCase();
    sign = neg ? '-' : p.flags.includes('+') ? '+' : p.flags.includes(' ') ? ' ' : '';
  } else {
    let b = BigInt(v); const w = p.len === 'l' || p.len === 'll' ? 64 : 32;
    if (c === 'd' || c === 'i') { b = BigInt.asIntN(w, b); sign = b < 0n ? '-' : p.flags.includes('+') ? '+' : p.flags.includes(' ') ? ' ' : ''; s = (b < 0n ? -b : b).toString(); }
    else { b = BigInt.asUintN(w, b); s = b.toString(c === 'u' ? 10 : c === 'o' ? 8 : 16); if (c === 'X') s = s.toUpperCase(); if (p.flags.includes('#') && b) s = (c === 'o' ? '0' : c === 'u' ? '' : '0' + c) + s; }
    if (p.prec >= 0) s = s.padStart(p.prec, '0');
  }
  const zero = p.flags.includes('0') && !p.flags.includes('-') && !'cs'.includes(c) && !('diuxXo'.includes(c) && p.prec >= 0);
  if (zero) s = s.padStart(p.width - sign.length, '0');
  s = sign + s;
  return p.flags.includes('-') ? s.padEnd(p.width) : s.padStart(p.width);
}

/* ---------- turning tokens into something that runs ---------- */
function compile(src, R) {
  const warns = R.warns, {T, inc} = lex(src.replace(/\r\n?/g, '\n'), warns);
  let p = 0, scopes = [new Map()], cur = null, loopDepth = 0, switchDepth = 0, G = 0;
  const fns = new Map(), W = (line, en, bn) => { if (warns.length < 8) warns.push(err(line, en, bn)); };
  const peek = (v, o = 0) => { const t = T[p+o]; return t && (t.k === 'op' || t.k === 'kw') && t.v === v; };
  const prevLine = () => T[Math.max(0, p - 1)].line;
  const what = t => t.k === 'eof' ? ['the end of the program', 'প্রোগ্রামের শেষ'] : t.k === 'str' ? [`"${t.v}"`, `"${t.v}"`] : t.k === 'num' ? [t.macro || (t.chr ? `'${String.fromCharCode(t.v)}'` : String(t.v)), t.macro || String(t.v)] : [t.v, t.v];
  const eat = v => peek(v) ? T[p++] : null;
  function need(v, en, bn) {
    if (peek(v)) return T[p++];
    const w = what(T[p]);
    throw err(v === ';' || v === ')' ? prevLine() : T[p].line, en || `Expected ${v} but found ${w[0]}.`, bn || `${v} দরকার ছিল, পাওয়া গেছে ${w[1]}।`);
  }
  function semi() {
    if (eat(';')) return;
    if (peek(')')) throw err(T[p].line, 'There is an extra ) here.', 'এখানে একটি অতিরিক্ত ) আছে।');
    throw err(prevLine(), 'A semicolon ; is missing at the end of this line.', 'এই লাইনের শেষে সেমিকোলন ; নেই।');
  }
  const lookup = n => { for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(n)) return scopes[i].get(n); };
  const visible = () => { const m = new Map(); for (const s of scopes) for (const [n, v] of s) m.set(n, v); return [...m.values()]; };
  function unknown(t, call) {
    const n = t.v, low = n.toLowerCase();
    if (low === 'elseif' || low === 'elif') throw err(t.line, `Write else if as two words.`, `else if দুটি আলাদা শব্দে লেখো।`);
    if (n !== low && (KEYWORDS.has(low) || LIB[low] || low === 'main')) throw err(t.line, `C is case-sensitive. Write ${low}, not ${n}.`, `C-তে ছোট-বড় হাতের অক্ষর আলাদা। ${n} নয়, ${low} লেখো।`);
    if (call && LIB[n]) throw err(t.line, `${n}() needs #include <${LIB[n]}> at the top.`, `${n}() ব্যবহার করতে উপরে #include <${LIB[n]}> লাগবে।`);
    const g = suggest(n, [...visible().map(v => v.name), ...KEYWORDS, ...Object.keys(LIB), ...fns.keys()]);
    throw call ? err(t.line, `C does not know the function ${n}().` + (g ? ` Did you mean ${g}?` : ''), `${n}() ফাংশনটি C চেনে না।` + (g ? ` ${g} লিখতে চেয়েছিলে?` : ''))
      : err(t.line, `${n} has not been declared.` + (g ? ` Did you mean ${g}?` : ` Write its type first, like int ${n};`), `${n} ডিক্লেয়ার করা হয়নি।` + (g ? ` ${g} লিখতে চেয়েছিলে?` : ` আগে টাইপসহ লেখো, যেমন int ${n};`));
  }
  const isType = (o = 0) => { const t = T[p+o]; return t.k === 'kw' && TYPE_WORDS.has(t.v); };
  function readType() {
    const line = T[p].line, w = {}; let cst = false, any = 0;
    while (T[p].k === 'kw' && (TYPE_WORDS.has(T[p].v) || /^(struct|union|enum|typedef|extern)$/.test(T[p].v))) {
      const v = T[p].v;
      if (/^(struct|union|enum|typedef|extern)$/.test(v)) throw err(line, `${v} is not covered in this game's C.`, `এই গেমের C-তে ${v} নেই।`);
      p++;
      if (v === 'const') { cst = true; continue; }
      if (/^(static|register|auto|volatile)$/.test(v)) { if (v === 'static') w.static = 1; continue; }
      w[v] = (w[v] || 0) + 1; any = 1;
    }
    if (!any) throw err(line, 'A type such as int is missing here.', 'এখানে int-এর মতো একটি টাইপ নেই।');
    const base = ['void','char','float','double','_Bool','bool'].filter(x => w[x]);
    if (base.length > 1 || (w.int || 0) > 1 || base.length && w.int) throw err(line, 'Two types are written together. Keep one.', 'দুটি টাইপ একসাথে লেখা হয়েছে। একটি রাখো।');
    let t;
    if (w.void) t = 'void'; else if (w.float) t = 'float'; else if (w.double) t = 'double'; else if (w._Bool || w.bool) t = 'bool';
    else if (w.char) t = w.unsigned ? 'uchar' : 'char'; else if (w.short) t = w.unsigned ? 'ushort' : 'short'; else if (w.long) t = w.unsigned ? 'ulong' : 'long'; else t = w.unsigned ? 'uint' : 'int';
    return {t, cst, stat:w.static};
  }
  const to = (e, t) => { if (e.t === 'void') throw err(e.line, 'This function gives back no value.', 'এই ফাংশন কোনো মান ফেরত দেয় না।'); if (e.t === 'str') throw err(e.line, 'Text in double quotes cannot be used as a number here.', 'ডাবল কোটের লেখা এখানে সংখ্যা হিসেবে ব্যবহার করা যায় না।'); if (e.addr) throw err(e.line, '& is only needed inside scanf().', '& শুধু scanf()-এর ভেতরে লাগে।'); const c = conv(e.t, t), f = e.f; return c ? () => c(f()) : f; };
  const load = (v, line) => {
    const s = v.slot, bad = () => R.eof ? err(line, `${v.name} got no value, because the input ended. Give the program enough input.`, `ইনপুট শেষ হয়ে যাওয়ায় ${v.name} কোনো মান পায়নি। প্রোগ্রামকে পর্যাপ্ত ইনপুট দাও।`, 'run')
      : err(line, `${v.name} is used before it has a value. A real compiler would show a garbage value here.`, `মান দেওয়ার আগেই ${v.name} ব্যবহার করা হয়েছে। আসল কম্পাইলারে এখানে গার্বেজ (এলোমেলো) মান আসত।`, 'run');
    return v.global ? () => { const x = R.G[s]; if (x === undefined) throw bad(); return x; } : () => { const x = R.F[s]; if (x === undefined) throw bad(); return x; };
  };
  const store = v => { const s = v.slot; return v.global ? x => (R.G[s] = x) : x => (R.F[s] = x); };

  function arith(op, a, b, line) {
    const t = op === '<<' || op === '>>' ? promote(a.t) : common(a.t, b.t);
    if (isF(a.t) || isF(b.t)) if (['%','&','|','^','<<','>>'].includes(op)) throw err(line, `${op} works only with whole numbers (int).`, `${op} শুধু পূর্ণসংখ্যায় (int) কাজ করে।`);
    const x = to(a, t), y = to(b, op === '<<' || op === '>>' ? 'int' : t);
    const zero = () => err(line, 'Division by zero. The program crashes here.', 'শূন্য দিয়ে ভাগ করা হয়েছে। প্রোগ্রাম এখানে ক্র্যাশ করে।', 'run');
    let f;
    if (isF(t)) { const r = t === 'float' ? Math.fround : null;
      f = op === '+' ? () => x() + y() : op === '-' ? () => x() - y() : op === '*' ? () => x() * y() : () => { const u = x(); return u / y(); };
      if (r) { const g = f; f = () => r(g()); } }
    else if (is64(t)) { const w = t === 'long' ? v => BigInt.asIntN(64, v) : v => BigInt.asUintN(64, v);
      f = {'+':() => w(x() + y()), '-':() => w(x() - y()), '*':() => w(x() * y()), '/':() => { const u = x(), d = y(); if (!d) throw zero(); return w(u / d); }, '%':() => { const u = x(), d = y(); if (!d) throw zero(); return w(u % d); },
        '&':() => w(x() & y()), '|':() => w(x() | y()), '^':() => w(x() ^ y()), '<<':() => w(x() << BigInt(y() & 63)), '>>':() => w(x() >> BigInt(y() & 63))}[op]; }
    else { const u = t === 'uint', w = u ? v => v >>> 0 : v => v | 0;
      f = {'+':() => w(x() + y()), '-':() => w(x() - y()), '*':() => w(Math.imul(x(), y())), '/':() => { const q = x(), d = y(); if (!d) throw zero(); return w(q / d); }, '%':() => { const q = x(), d = y(); if (!d) throw zero(); return w(q % d); },
        '&':() => w(x() & y()), '|':() => w(x() | y()), '^':() => w(x() ^ y()), '<<':() => w(x() << y()), '>>':u ? () => x() >>> y() : () => x() >> y()}[op]; }
    return {t, f, line};
  }
  const truth = e => { if (e.t === 'void' || e.t === 'str' || e.addr) to(e, 'int'); const f = e.f; return () => f() ? 1 : 0; };
  const PREC = [['||'],['&&'],['|'],['^'],['&'],['==','!='],['<','>','<=','>='],['<<','>>'],['+','-'],['*','/','%']];
  function binary(l) {
    if (l === PREC.length) return unary();
    let a = binary(l + 1);
    while (T[p].k === 'op' && PREC[l].includes(T[p].v)) {
      const op = T[p].v, line = T[p++].line, b = binary(l + 1);
      if (l < 2) { const x = truth(a), y = truth(b); a = {t:'int', line, f:op === '||' ? () => x() || y() : () => x() && y()}; }
      else if (l === 5 || l === 6) {
        if (l === 6 && a.rel) W(line, `C does not check a range like this. Write two conditions joined with &&.`, `C এভাবে রেঞ্জ যাচাই করে না। && দিয়ে দুটি শর্ত আলাদা করে লেখো।`);
        const t = common(a.t === 'str' || a.t === 'void' ? to(a) : a.t, b.t === 'str' || b.t === 'void' ? to(b) : b.t), x = to(a, t), y = to(b, t);
        a = {t:'int', line, rel:l === 6, cmp:1, f:{'==':() => x() === y() ? 1 : 0, '!=':() => x() !== y() ? 1 : 0, '<':() => x() < y() ? 1 : 0, '>':() => x() > y() ? 1 : 0, '<=':() => x() <= y() ? 1 : 0, '>=':() => x() >= y() ? 1 : 0}[op]};
      } else { to(a, 'double'); to(b, 'double'); a = arith(op, a, b, line); a.pure = 1; }
    }
    return a;
  }
  function assignTo(a, line) {
    if (!a.v) throw err(line, 'The left side of = must be a variable.', '=-এর বাম পাশে একটি ভেরিয়েবল থাকতে হবে।');
    if (a.v.cst) throw err(line, `${a.v.name} is const, so its value cannot change.`, `${a.v.name} একটি const, তাই এর মান বদলানো যায় না।`);
  }
  function lossy(e, t, line) { if (!isF(t) && isF(e.t) && e.lit !== undefined && !Number.isInteger(e.lit)) W(line, `${show(t)} keeps only whole numbers, so ${e.lit} becomes ${Math.trunc(e.lit)}.`, `${show(t)} শুধু পূর্ণসংখ্যা রাখে, তাই ${e.lit} হয়ে যাবে ${Math.trunc(e.lit)}।`); }
  function assign() {
    const a = ternary(), t = T[p];
    if (t.k !== 'op' || !/^(=|[-+*/%&|^]=|<<=|>>=)$/.test(t.v)) return a;
    p++; assignTo(a, t.line);
    const b = assign(), v = a.v, set = store(v);
    if (t.v === '=') { lossy(b, v.t, t.line); const f = to(b, v.t); return {t:v.t, line:t.line, asg:1, act:1, f:() => set(f())}; }
    const r = arith(t.v.slice(0, -1), {t:v.t, f:load(v, t.line), line:t.line}, b, t.line), f = to(r, v.t);
    return {t:v.t, line:t.line, act:1, f:() => set(f())};
  }
  function ternary() {
    const c = binary(0);
    if (!peek('?')) return c;
    const line = T[p++].line, a = expr(); need(':'); const b = ternary();
    if (a.t === 'void' && b.t === 'void') { const x = truth(c); return {t:'void', line, act:1, f:() => { x() ? a.f() : b.f(); }}; }
    const t = common(a.t, b.t), x = truth(c), y = to(a, t), z = to(b, t);
    return {t, line, act:a.act || b.act, f:() => x() ? y() : z()};
  }
  function expr() {
    let a = assign();
    while (peek(',')) { p++; const l = a, b = assign(); a = {...b, v:null, act:1, f:() => { l.f(); return b.f(); }}; }
    return a;
  }
  function step(a, d, post, line) {
    assignTo(a, line);
    const v = a.v, get = load(v, line), set = store(v), one = is64(v.t) ? BigInt(d) : d;
    const up = conv(is64(v.t) ? 'ulong' : 'int', v.t), w = is64(v.t) ? x => v.t === 'long' ? BigInt.asIntN(64, x) : BigInt.asUintN(64, x) : isF(v.t) ? (v.t === 'float' ? Math.fround : x => x) : v.t === 'int' ? x => x | 0 : up;
    return {t:v.t, line, act:1, f:post ? () => { const x = get(); set(w(x + one)); return x; } : () => set(w(get() + one))};
  }
  function unary() {
    const t = T[p];
    if (t.k === 'op') {
      if (t.v === '++' || t.v === '--') { p++; return step(unary(), t.v === '++' ? 1 : -1, false, t.line); }
      if (t.v === '-' || t.v === '+' || t.v === '~') {
        p++; const a = unary(), ty = promote(a.t === 'str' ? to(a) : a.t), f = to(a, ty);
        if (t.v === '~' && isF(ty)) throw err(t.line, '~ works only with whole numbers.', '~ শুধু পূর্ণসংখ্যায় কাজ করে।');
        const w = ty === 'int' ? x => x | 0 : ty === 'uint' ? x => x >>> 0 : ty === 'long' ? x => BigInt.asIntN(64, x) : ty === 'ulong' ? x => BigInt.asUintN(64, x) : x => x;
        return {t:ty, line:t.line, pure:1, lit:a.lit !== undefined && t.v === '-' ? -a.lit : a.lit, f:t.v === '-' ? () => w(-f()) : t.v === '~' ? () => w(~f()) : f};
      }
      if (t.v === '!') { p++; const f = truth(unary()); return {t:'int', line:t.line, f:() => f() ? 0 : 1}; }
      if (t.v === '&') { p++; const a = unary(); if (!a.v) throw err(t.line, '& must be followed by a variable name.', '&-এর পরে একটি ভেরিয়েবলের নাম থাকতে হবে।'); return {t:a.t, addr:1, v:a.v, line:t.line, f:a.f}; }
      if (t.v === '*') throw err(t.line, 'Something is missing before *. (Pointers are not covered here.)', '*-এর আগে কিছু একটা বাদ পড়েছে। (পয়েন্টার এখানে নেই।)');
      if (t.v === '(' && isType(1)) { p++; const ty = readType().t; need(')'); const a = unary(); if (ty === 'void') return {...a, t:'void', act:1}; return {t:ty, line:t.line, f:to(a, ty), pure:1}; }
    }
    if (t.k === 'kw' && t.v === 'sizeof') { p++; let ty; if (peek('(') && isType(1)) { p++; ty = readType().t; need(')'); } else { const a = unary(); ty = a.t; } const n = BigInt(SIZE[ty] || 1); return {t:'ulong', line:t.line, size:1, f:() => n}; }
    let a = primary();
    while (peek('++') || peek('--')) { const o = T[p++]; a = step(a, o.v === '++' ? 1 : -1, true, o.line); }
    if (peek('[')) throw err(T[p].line, 'Arrays are not covered in this game yet.', 'এই গেমে এখনো অ্যারে নেই।');
    return a;
  }
  function primary() {
    const t = T[p];
    if (t.k === 'num') { p++; const v = t.v; return {t:t.t, line:t.line, lit:is64(t.t) ? Number(v) : v, pure:1, f:() => v}; }
    if (t.k === 'str') { p++; let s = t.v; while (T[p].k === 'str') s += T[p++].v; return {t:'str', line:t.line, s, f:() => s}; }
    if (peek('(')) { p++; const a = expr(); closeParen(); return a; }
    if (t.k === 'id') {
      p++;
      if (peek('(')) return call(t);
      const v = lookup(t.v);
      if (v) return {t:v.t, line:t.line, v, pure:1, f:load(v, t.line)};
      const K = {INT_MAX:2147483647, INT_MIN:-2147483648, CHAR_MAX:127, CHAR_MIN:-128}[t.v];
      if (K !== undefined && inc.has('limits.h')) return {t:'int', line:t.line, f:() => K};
      if ((t.v === 'true' || t.v === 'false') && inc.has('stdbool.h')) return {t:'int', line:t.line, f:() => t.v === 'true' ? 1 : 0};
      if (t.v === 'EOF' && inc.has('stdio.h')) return {t:'int', line:t.line, f:() => -1};
      if (LIB[t.v]) throw err(t.line, `${t.v} needs brackets ( ) after it.`, `${t.v}-এর পরে বন্ধনী ( ) লাগবে।`);
      unknown(t);
    }
    if (t.k === 'kw' && t.v === 'else') throw err(t.line, 'This else has no if before it. Check for an extra ; or missing { }.', 'এই else-এর আগে কোনো if নেই। বাড়তি ; বা বাদ পড়া { } আছে কি না দেখো।');
    const w = what(t);
    if (t.k === 'eof') throw err(prevLine(), 'The program ends too early. Something is missing here.', 'প্রোগ্রাম আগেই শেষ হয়ে গেছে। এখানে কিছু বাদ পড়েছে।');
    throw err(peek(')') || peek(';') || peek('}') ? prevLine() : t.line, `A value is missing before ${w[0]}.`, `${w[1]}-এর আগে একটি মান বাদ পড়েছে।`);
  }
  function closeParen() { if (eat(')')) return; throw err(prevLine(), 'A closing bracket ) is missing.', 'একটি শেষ বন্ধনী ) বাদ পড়েছে।'); }
  function call(t) {
    const name = t.v, line = t.line; p++;
    const own = fns.get(name);
    if (!own && !(LIB[name] && (inc.has(LIB[name]) || name === 'abs' && inc.has('math.h')))) unknown(t, true);
    const A = [];
    if (!peek(')')) for (;;) {
      if (isType()) throw err(T[p].line, 'Do not write the type again when you use a variable.', 'ভেরিয়েবল ব্যবহারের সময় আবার টাইপ লিখতে হয় না।');
      A.push(assign());
      if (eat(',')) continue;
      if (peek(')')) break;
      if (['id','num','str'].includes(T[p].k) && T[p].line === prevLine() || peek('&')) throw err(T[p].line, `A comma , is missing before ${what(T[p])[0]}.`, `${what(T[p])[1]}-এর আগে কমা , বাদ পড়েছে।`);
      break;
    }
    closeParen();
    const count = (n) => { if (A.length !== n) throw err(line, `${name}() needs ${n} value${n === 1 ? '' : 's'}, but it got ${A.length}.`, `${name}()-এ ${n}টি মান লাগে, দেওয়া হয়েছে ${A.length}টি।`); };
    if (own) {
      count(own.params.length);
      const g = A.map((a, i) => to(a, own.params[i]));
      return {t:own.t, line, act:1, f:() => {
        if (!own.body) throw err(line, `${name}() is declared but has no body.`, `${name}() ডিক্লেয়ার করা হয়েছে, কিন্তু এর ভেতরের কোড নেই।`, 'run');
        const fr = new Array(own.slots); for (let i = 0; i < g.length; i++) fr[i] = g[i]();
        const old = R.F; if (++R.depth > 400) throw err(line, `${name}() keeps calling itself without stopping.`, `${name}() না থেমে নিজেকেই বারবার ডাকছে।`, 'run');
        R.F = fr; R.ret = undefined; own.body(); R.F = old; R.depth--;
        const v = R.ret; R.ret = undefined; if (own.t !== 'void' && v === undefined) return is64(own.t) ? 0n : 0; return v;
      }};
    }
    if (name === 'printf') {
      if (!A.length || A[0].t !== 'str') throw err(line, 'printf() must start with text in double quotes, like printf("%d", a).', 'printf()-এর শুরুতে ডাবল কোটে লেখা থাকতে হবে, যেমন printf("%d", a)।');
      const F = parseFormat(A[0].s, line), specs = F.filter(x => typeof x !== 'string'), V = A.slice(1);
      if (V.length < specs.length) throw err(line, `${specs[V.length].text} has no value. Add a value after the quotes.`, `${specs[V.length].text}-এর জন্য কোনো মান নেই। কোটের পরে মান দাও।`);
      if (V.length > specs.length) W(line, `There are more values than format specifiers, so ${V.length - specs.length} will not print.`, `ফরম্যাট স্পেসিফায়ারের চেয়ে মান বেশি, তাই ${V.length - specs.length}টি মান প্রিন্ট হবে না।`);
      const g = V.map((a, i) => {
        const s = specs[i]; if (!s) return a.f;
        if (a.addr) throw err(line, `Remove the & in printf(). It belongs in scanf().`, `printf()-এ & দেবে না। এটি scanf()-এ লাগে।`);
        if (a.t === 'str') { if (s.c === 's') return a.f; throw err(line, `${s.text} cannot print text in quotes. Use %s, or put the text in the first part.`, `${s.text} দিয়ে কোটের লেখা প্রিন্ট হয় না। %s দাও, অথবা লেখাটি প্রথম অংশে বসাও।`); }
        if (a.t === 'void') to(a);
        const fl = 'fFeEgG'.includes(s.c), L = s.len === 'l' || s.len === 'll', ok = fl ? isF(a.t) : s.c === 's' ? false : s.c === 'c' ? !isF(a.t) && !is64(a.t) : !isF(a.t) && (L === is64(a.t));
        if (!ok) throw err(line, `${s.text} does not match ${a.v ? a.v.name + ', which is ' + show(a.t) : 'a value of type ' + show(a.t)}. Use ${PRINT_SPEC(a.t)}.`, `${s.text} মেলে না, কারণ ${a.v ? a.v.name + ' হলো ' + show(a.t) : 'মানটি ' + show(a.t) + ' টাইপের'}। ${PRINT_SPEC(a.t)} ব্যবহার করো।`);
        return fl ? to(a, 'double') : a.f;
      });
      return {t:'int', line, act:1, f:() => { const vs = g.map(x => x()); let s = '', i = 0; for (const x of F) s += typeof x === 'string' ? x : formatOne(x, vs[i++]); print(s, line); return s.length; }};
    }
    if (name === 'scanf') {
      if (!A.length || A[0].t !== 'str') throw err(line, 'scanf() must start with a format in double quotes, like scanf("%d", &a).', 'scanf()-এর শুরুতে ডাবল কোটে ফরম্যাট থাকতে হবে, যেমন scanf("%d", &a)।');
      const F = parseFormat(A[0].s, line, true), specs = F.filter(x => typeof x !== 'string' && !x.skip), V = A.slice(1);
      if (/\s$/.test(A[0].s)) W(line, 'Do not end a scanf() format with a space or \\n. A real program would keep waiting.', 'scanf()-এর ফরম্যাটের শেষে স্পেস বা \\n দেবে না। আসল প্রোগ্রাম অপেক্ষা করতেই থাকবে।');
      if (V.length !== specs.length) throw err(line, `scanf() has ${specs.length} format specifier(s) but ${V.length} variable(s). The numbers must match.`, `scanf()-এ ফরম্যাট স্পেসিফায়ার ${specs.length}টি, কিন্তু ভেরিয়েবল ${V.length}টি। সংখ্যা সমান হতে হবে।`);
      V.forEach((a, i) => {
        if (!a.addr) throw a.v ? err(line, `Put & before ${a.v.name}: &${a.v.name}. scanf() needs the variable's address.`, `${a.v.name}-এর আগে & দাও: &${a.v.name}। scanf()-এর ভেরিয়েবলের ঠিকানা লাগে।`) : err(line, 'scanf() needs a variable with &, like &a.', 'scanf()-এ &-সহ ভেরিয়েবল লাগে, যেমন &a।');
        if (a.v.cst) assignTo(a, line);
        const s = specs[i], got = '%' + (s.len === 'l' && !'fFeEgG'.includes(s.c) ? 'll' : s.len) + (s.c === 'i' ? 'd' : 'eEgGF'.includes(s.c) ? 'f' : s.c), want = SCAN_SPEC[a.v.t];
        if (got !== want) throw err(line, `${s.text} does not match ${a.v.name}, which is ${show(a.v.t)}. Use ${want}.`, `${s.text} মেলে না, কারণ ${a.v.name} হলো ${show(a.v.t)}। ${want} ব্যবহার করো।`);
      });
      const sets = V.map(a => store(a.v)), I = R;
      return {t:'int', line, act:1, f:() => {
        let n = 0, k = 0; const ws = () => { while (I.ip < I.input.length && /\s/.test(I.input[I.ip])) I.ip++; };
        const end = () => { if (I.ip >= I.input.length) { I.eof = true; return n ? n : -1; } return n; };
        for (const x of F) {
          if (typeof x === 'string') { for (const c of x) { if (/\s/.test(c)) ws(); else if (I.input[I.ip] === c) I.ip++; else return end(); } continue; }
          if (x.c !== 'c') ws();
          if (I.ip >= I.input.length) return end();
          let v;
          if (x.c === 'c') v = (I.input.charCodeAt(I.ip++) << 24) >> 24;
          else {
            const fl = 'fFeEgG'.includes(x.c), rest = I.input.slice(I.ip, x.width ? I.ip + x.width : undefined), m = rest.match(fl ? /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/ : /^[-+]?\d+/);
            if (!m) { I.bad = rest.split(/\s/)[0]; return n; }
            I.ip += m[0].length;
            const ty = x.skip ? 'int' : V[k].v.t;
            v = fl ? (ty === 'float' ? Math.fround(+m[0]) : +m[0]) : is64(ty) ? BigInt.asIntN(64, BigInt(m[0].replace('+', ''))) : ty === 'uint' ? +m[0] >>> 0 : conv('double', ty)(+m[0]);
          }
          if (!x.skip) { sets[k++](v); n++; }
        }
        return n;
      }};
    }
    if (name === 'puts') { count(1); if (A[0].t !== 'str') throw err(line, 'puts() prints text in double quotes.', 'puts() ডাবল কোটের লেখা প্রিন্ট করে।'); return {t:'int', line, act:1, f:() => { print(A[0].s + '\n', line); return 1; }}; }
    if (name === 'putchar') { count(1); const f = to(A[0], 'int'); return {t:'int', line, act:1, f:() => { const v = f(); print(String.fromCharCode(v & 255), line); return v & 255; }}; }
    if (name === 'getchar') { count(0); return {t:'int', line, act:1, f:() => { if (R.ip >= R.input.length) { R.eof = true; return -1; } return R.input.charCodeAt(R.ip++) & 255; }}; }
    if (name === 'getch' || name === 'getche' || name === 'clrscr') { count(0); return {t:name === 'clrscr' ? 'void' : 'int', line, act:1, f:() => 0}; }
    if (name === 'pow') { count(2); const x = to(A[0], 'double'), y = to(A[1], 'double'); return {t:'double', line, f:() => Math.pow(x(), y())}; }
    if (name === 'abs') { count(1); const f = to(A[0], 'int'); return {t:'int', line, f:() => Math.abs(f()) | 0}; }
    if (name === 'toupper' || name === 'tolower') { count(1); const f = to(A[0], 'int'), up = name === 'toupper'; return {t:'int', line, f:() => { const v = f(); return up ? v >= 97 && v <= 122 ? v - 32 : v : v >= 65 && v <= 90 ? v + 32 : v; }}; }
    count(1); const g = MATH1[name], x = to(A[0], 'double'); return {t:'double', line, f:() => g(x())};
  }
  function print(s, line) {
    R.out += s;
    if (R.out.length > R.maxOut) { R.out = R.out.slice(0, R.maxOut); throw err(line, 'Too much output. Check when your loop should stop.', 'অনেক বেশি আউটপুট। লুপটি কখন থামবে দেখো।', 'limit'); }
  }
  function tick(line) { if (++R.steps > R.maxSteps) throw err(line, 'The program did not stop, so it was ended. Check the loop condition and the change.', 'প্রোগ্রাম থামছিল না, তাই বন্ধ করা হয়েছে। লুপের শর্ত ও পরিবর্তন দেখো।', 'limit'); }
  function mark(line) { /* remembers a step for the step-by-step view */
    if (!R.trace) return null;
    const vs = visible().filter(v => v.name);
    return cond => { if (R.trace.length < 400) R.trace.push({line, cond, out:R.out.length, vars:vs.map(v => [v.name, (x => x === undefined ? null : v.t === 'char' ? `'${x === 10 ? '\\n' : x === 0 ? '\\0' : String.fromCharCode(x & 255)}'` : isF(v.t) ? String(+Number(x).toPrecision(v.t === 'float' ? 7 : 12)) : String(x))(v.global ? R.G[v.slot] : R.F[v.slot])])}); };
  }

  /* ---------- statements: each returns 0 go on, 1 break, 2 continue, 3 return ---------- */
  function declare(ty, first) {
    const line = T[p].line, inits = [];
    if (ty.t === 'void') throw err(line, 'A variable cannot have the type void.', 'ভেরিয়েবলের টাইপ void হতে পারে না।');
    for (;;) {
      const t = T[p];
      if (peek('*')) throw err(t.line, 'Pointers are not covered in this game.', 'এই গেমে পয়েন্টার নেই।');
      if (t.k === 'kw') throw err(t.line, `${t.v} is a keyword, so it cannot be a variable name.`, `${t.v} একটি কিওয়ার্ড, তাই ভেরিয়েবলের নাম হতে পারে না।`);
      if (t.k !== 'id') throw err(t.macro ? t.line : prevLine(), t.macro ? `${t.macro} is already a #define constant.` : 'A variable name is missing after the type.', t.macro ? `${t.macro} আগেই #define দিয়ে ধ্রুবক করা হয়েছে।` : 'টাইপের পরে ভেরিয়েবলের নাম নেই।');
      p++;
      if (peek('[')) throw err(t.line, 'Arrays are not covered in this game yet.', 'এই গেমে এখনো অ্যারে নেই।');
      if (T[p].k === 'id' && T[p].line === t.line) throw err(t.line, `A name cannot have a space. Write ${t.v}_${T[p].v}, or put a comma between two variables.`, `নামের ভেতরে ফাঁকা জায়গা রাখা যায় না। ${t.v}_${T[p].v} লেখো, অথবা দুটি ভেরিয়েবলের মাঝে কমা দাও।`);
      const sc = scopes[scopes.length - 1];
      if (sc.has(t.v)) throw err(t.line, `${t.v} is already declared on line ${sc.get(t.v).line}. Declare it once only.`, `${t.v} আগেই ${sc.get(t.v).line} নম্বর লাইনে ডিক্লেয়ার করা হয়েছে। একবারই করতে হয়।`);
      const global = !cur, v = {name:t.v, t:ty.t, cst:ty.cst, line:t.line, global, slot:global ? G++ : cur.slots++};
      if (peek('=')) {
        p++; if (peek('{')) throw err(t.line, 'Arrays are not covered in this game yet.', 'এই গেমে এখনো অ্যারে নেই।');
        const e = assign(); lossy(e, ty.t, t.line); sc.set(t.v, v); const f = to(e, ty.t), set = store(v);
        if (ty.stat && !global) { let done = false, keep; throw err(t.line, 'static variables are not covered here.', 'static ভেরিয়েবল এখানে নেই।'); }
        inits.push(() => set(f()));
      } else {
        sc.set(t.v, v);
        if (ty.cst) W(t.line, `Give the constant ${t.v} its value here. It cannot be set later.`, `ধ্রুবক ${t.v}-এর মান এখানেই দাও। পরে দেওয়া যাবে না।`);
        const set = store(v), z = is64(ty.t) ? 0n : 0; inits.push(global ? () => set(z) : () => set(undefined));
      }
      if (eat(',')) { if (isType()) throw err(T[p].line, 'After a comma, write only the name. End with ; to start a new type.', 'কমার পরে শুধু নাম লেখো। নতুন টাইপ শুরু করতে আগে ; দাও।'); continue; }
      break;
    }
    if (T[p].k === 'num' || T[p].k === 'str') throw err(T[p].line, 'Use = to give a variable its value.', 'ভেরিয়েবলে মান দিতে = ব্যবহার করো।');
    semi();
    return inits;
  }
  function condition(word) {
    const line = T[p].line;
    if (!peek('(')) throw err(prevLine(), `${word} needs its condition inside brackets ( ).`, `${word}-এর শর্ত বন্ধনীর ( ) ভেতরে লিখতে হয়।`);
    p++; if (peek(')')) throw err(line, `${word} needs a condition inside the brackets.`, `${word}-এর বন্ধনীর ভেতরে একটি শর্ত লাগবে।`);
    const e = expr(); closeParen(); condWarn(e); return {f:truth(e), line};
  }
  function condWarn(e) { if (e.asg) W(e.line, 'A single = stores a value. To compare, use ==.', 'একটি = মান রাখে। তুলনা করতে == ব্যবহার করো।'); }
  function emptyBody(word) { if (peek(';')) W(T[p].line, `The ; right after ${word}( ) ends it, so the next lines are not part of it.`, `${word}( )-এর ঠিক পরের ; এটিকে শেষ করে দেয়, তাই পরের লাইন এর অংশ থাকে না।`); }
  function block(open) {
    const line = open.line, S = [];
    while (!peek('}')) {
      if (T[p].k === 'eof') throw err(line, 'The { on this line is never closed. Add a }.', 'এই লাইনের { বন্ধ করা হয়নি। একটি } দাও।');
      S.push(statement());
    }
    p++;
    if (S.length === 1) return S[0];
    return () => { for (let i = 0; i < S.length; i++) { const r = S[i](); if (r) return r; } return 0; };
  }
  function scoped(f) { scopes.push(new Map()); const r = f(); scopes.pop(); return r; }
  function body() { return scoped(() => { if (isType()) throw err(T[p].line, 'Put { } around a declaration here.', 'এখানে ডিক্লেয়ারেশনের চারপাশে { } দাও।'); return statement(); }); }
  function statement() {
    const t = T[p], line = t.line;
    if (peek('{')) { p++; return scoped(() => block(t)); }
    if (eat(';')) return () => 0;
    if (isType()) {
      const pre = mark(line), I = declare(readType());
      return () => { tick(line); if (pre) pre(); for (const f of I) f(); return 0; };
    }
    if (t.k === 'kw') switch (t.v) {
      case 'if': {
        p++; const m = mark(line), c = condition('if'); emptyBody('if'); const a = body(); let b = null;
        if (peek('else')) { p++; if (peek('(')) throw err(T[p].line, 'else has no condition. Use else if (condition).', 'else-এর কোনো শর্ত থাকে না। else if (শর্ত) লেখো।'); b = body(); }
        return () => { tick(line); const x = c.f(); if (m) m(!!x); return x ? a() : b ? b() : 0; };
      }
      case 'while': {
        p++; const m = mark(line), c = condition('while'); emptyBody('while'); loopDepth++; const a = body(); loopDepth--;
        return () => { for (;;) { tick(line); const x = c.f(); if (m) m(!!x); if (!x) return 0; const r = a(); if (r === 1) return 0; if (r === 3) return 3; } };
      }
      case 'do': {
        p++; loopDepth++; const a = body(); loopDepth--;
        if (!peek('while')) throw err(T[p].line, 'A do loop must end with while (condition);', 'do লুপ শেষ হয় while (শর্ত); দিয়ে।');
        const l = T[p++].line, m = mark(l), c = condition('while'); semi();
        return () => { for (;;) { tick(line); const r = a(); if (r === 1) return 0; if (r === 3) return 3; const x = c.f(); if (m) m(!!x); if (!x) return 0; } };
      }
      case 'for': return scoped(() => {
        p++; if (!peek('(')) throw err(line, 'for needs brackets: for (start; condition; change).', 'for-এ বন্ধনী লাগে: for (শুরু; শর্ত; পরিবর্তন)।');
        p++; let init = null, c = null, inc = null;
        const part = () => { if (eat(';')) return; throw err(line, 'Inside for ( ), separate the three parts with semicolons ;', 'for ( )-এর ভেতরে তিনটি অংশ সেমিকোলন ; দিয়ে আলাদা করো।'); };
        if (isType()) { const semiNear = p; const I = (() => { try { return declare(readType()); } catch (e) { if (e.msg && /semicolon ; is missing/.test(e.msg[0])) part(); throw e; } })(); init = () => { for (const f of I) f(); }; }
        else if (peek(';')) p++; else { const e = expr(); part(); init = e.f; }
        const m = mark(line);
        if (peek(';')) p++; else { const e = expr(); condWarn(e); part(); c = truth(e); }
        if (!peek(')')) { const e = expr(); if (!e.act) W(line, 'The last part of this for does not change the variable, so the loop may never end.', 'এই for-এর শেষ অংশ ভেরিয়েবলের মান বদলায় না, তাই লুপ শেষ না-ও হতে পারে।'); inc = e.f; }
        closeParen(); emptyBody('for'); loopDepth++; const a = body(); loopDepth--;
        return () => { if (init) init(); for (;;) { tick(line); const x = c ? c() : 1; if (m) m(!!x); if (!x) return 0; const r = a(); if (r === 1) return 0; if (r === 3) return 3; if (inc) inc(); } };
      });
      case 'switch': {
        p++; const c = condition2(), S = [], cases = new Map(); let def = -1;
        const open = need('{'); switchDepth++;
        scopes.push(new Map());
        while (!peek('}')) {
          if (T[p].k === 'eof') throw err(open.line, 'The { on this line is never closed. Add a }.', 'এই লাইনের { বন্ধ করা হয়নি। একটি } দাও।');
          if (peek('case')) { const l = T[p++].line, e = ternary(); if (e.lit === undefined) throw err(l, 'case needs a fixed value, like case 1:', 'case-এ নির্দিষ্ট মান লাগে, যেমন case 1:'); need(':', 'Put a colon : after the case value.', 'case-এর মানের পরে কোলন : দাও।'); cases.set(Number(e.lit), S.length); }
          else if (peek('default')) { p++; need(':', 'Put a colon : after default.', 'default-এর পরে কোলন : দাও।'); def = S.length; }
          else S.push(statement());
        }
        p++; scopes.pop(); switchDepth--;
        return () => { tick(line); const v = Number(c()); let i = cases.has(v) ? cases.get(v) : def; if (i < 0) return 0; for (; i < S.length; i++) { const r = S[i](); if (r === 1) return 0; if (r) return r; } return 0; };
      }
      case 'case': case 'default': throw err(line, `${t.v} can only be used inside switch.`, `${t.v} শুধু switch-এর ভেতরে ব্যবহার করা যায়।`);
      case 'break': p++; if (!loopDepth && !switchDepth) throw err(line, 'break can only be used inside a loop or switch.', 'break শুধু লুপ বা switch-এর ভেতরে ব্যবহার করা যায়।'); { const m = mark(line); semi(); return () => { tick(line); if (m) m(); return 1; }; }
      case 'continue': p++; if (!loopDepth) throw err(line, 'continue can only be used inside a loop.', 'continue শুধু লুপের ভেতরে ব্যবহার করা যায়।'); { const m = mark(line); semi(); return () => { tick(line); if (m) m(); return 2; }; }
      case 'return': {
        p++; const fn = cur, m = mark(line); let f = null;
        if (!peek(';')) { const e = expr(); if (fn.t === 'void') { if (fn.name !== 'main') throw err(line, 'A void function cannot return a value.', 'void ফাংশন কোনো মান ফেরত দিতে পারে না।'); f = e.f; } else f = to(e, fn.t); }
        semi(); return () => { tick(line); if (m) m(); if (f) R.ret = f(); return 3; };
      }
      case 'goto': throw err(line, 'goto is not covered in this game.', 'এই গেমে goto নেই।');
      case 'else': return primary();
    }
    if (t.k === 'id' && T[p+1].k === 'id' && !lookup(t.v)) unknown(t);
    if (t.k === 'id' && T[p+1].k === 'op' && T[p+1].v === ':' ) throw err(line, 'goto labels are not covered in this game.', 'এই গেমে goto লেবেল নেই।');
    const m = mark(line), e = expr(); semi();
    if (e.addr) to(e);
    if (e.cmp) W(line, '== only compares. To store a value, use a single =.', '== শুধু তুলনা করে। মান রাখতে একটি = দাও।');
    else if (!e.act) W(line, 'This line does nothing with its value.', 'এই লাইনটি এর মান দিয়ে কিছুই করে না।');
    return () => { tick(line); if (m) m(); e.f(); return 0; };
  }
  function condition2() { if (!peek('(')) throw err(prevLine(), 'switch needs brackets ( ).', 'switch-এ বন্ধনী ( ) লাগে।'); p++; const e = expr(); closeParen(); if (isF(e.t)) throw err(e.line, 'switch works with int or char only.', 'switch শুধু int বা char নিয়ে কাজ করে।'); to(e, 'int'); return e.f; }

  /* ---------- the whole file ---------- */
  const globals = [];
  while (T[p].k !== 'eof') {
    const t = T[p];
    if (eat(';')) continue;
    if (peek('}')) throw err(t.line, 'There is an extra } here.', 'এখানে একটি অতিরিক্ত } আছে।');
    if (peek('{')) throw err(t.line, 'A { is here with no function before it. Is there a ; after main()?', 'এই {-এর আগে কোনো ফাংশন নেই। main()-এর পরে ; দিয়েছ কি?');
    if (t.k === 'id' && t.v === 'include' ) throw err(t.line, 'Put # before include.', 'include-এর আগে # দাও।');
    let ty, name;
    if (t.k === 'id' && t.v === 'main' && T[p+1].v === '(') { ty = {t:'int'}; }
    else if (isType() || t.k === 'kw' && /^(struct|union|enum|typedef|extern)$/.test(t.v)) ty = readType();
    else if (t.k === 'id' && /^(int|void|main|float|char|double)$/i.test(t.v)) unknown(t);
    else throw err(t.line, `${what(t)[0]} must be inside main() { }.`, `${what(t)[1]} অবশ্যই main() { }-এর ভেতরে থাকতে হবে।`);
    name = T[p];
    if (name.k === 'id' && T[p+1].k === 'op' && T[p+1].v === '(') {
      p += 2;
      if (name.v !== 'main' && name.v.toLowerCase() === 'main') unknown(name);
      if (name.v !== 'main' && near(name.v, 'main') <= 1) throw err(name.line, `Did you mean main? The program starts from main().`, `main লিখতে চেয়েছিলে? প্রোগ্রাম main() থেকে শুরু হয়।`);
      if (LIB[name.v]) throw err(name.line, `${name.v} is a library function. Use another name.`, `${name.v} একটি লাইব্রেরি ফাংশন। অন্য নাম দাও।`);
      const params = [], names = new Map(), fn = {name:name.v, t:ty.t, params, slots:0, body:null, line:name.line};
      if (peek('void') && T[p+1].v === ')') p++;
      else if (!peek(')')) for (;;) {
        const q = readType(); if (peek('*') || T[p+1].v === '[') throw err(name.line, 'Pointers and arrays are not covered in this game.', 'এই গেমে পয়েন্টার ও অ্যারে নেই।');
        params.push(q.t); if (T[p].k === 'id') { names.set(T[p].v, {name:T[p].v, t:q.t, cst:q.cst, line:T[p].line, slot:fn.slots++}); p++; } else fn.slots++;
        if (!eat(',')) break;
      }
      closeParen();
      const old = fns.get(name.v);
      if (peek(';') && T[p+1].v !== '{') { p++; if (!old) fns.set(name.v, fn); continue; }
      if (peek(';')) throw err(T[p].line, `Remove the ; after ${name.v}().`, `${name.v}()-এর পরের ; মুছে দাও।`);
      if (old && old.body) throw err(name.line, `${name.v}() is written twice.`, `${name.v}() দুবার লেখা হয়েছে।`);
      const F = old || fn; F.slots = fn.slots; F.params = params; fns.set(name.v, F);
      if (!peek('{')) throw err(name.line, `${name.v}() needs an opening brace {.`, `${name.v}()-এর পরে একটি { লাগবে।`);
      cur = F; scopes.push(names); const b = block(T[p++]); scopes.pop(); cur = null; F.body = b;
    } else globals.push(...declare(ty));
  }
  const main = fns.get('main');
  if (!main || !main.body) throw err(1, 'Every C program needs a main() function.', 'প্রতিটি C প্রোগ্রামে main() ফাংশন লাগে।');
  if (main.t === 'void') W(main.line, 'void main() works in many books, but the standard form is int main().', 'অনেক বইয়ে void main() থাকে, তবে প্রমিত নিয়ম হলো int main()।');
  return () => { globals.forEach(f => f()); R.F = new Array(main.slots); main.body(); };
}

function run(src, input, opt) {
  opt = opt || {};
  const R = {out:'', warns:[], steps:0, maxSteps:opt.maxSteps || 3e6, maxOut:opt.maxOut || 20000, input:String(input || ''), ip:0, eof:false, bad:null, G:[], F:[], depth:0, ret:undefined, trace:opt.trace ? [] : null};
  const res = {ok:false, out:'', error:null, warnings:[], trace:null, noInput:false};
  try { const go = compile(String(src), R); go(); res.ok = true; }
  catch (e) {
    if (e && e.cErr) res.error = {line:e.line, msg:e.msg, stage:e.stage};
    else if (e instanceof RangeError) res.error = {line:0, msg:['The program is too deep to run.', 'প্রোগ্রামটি চালানোর জন্য অতিরিক্ত গভীর।'], stage:'run'};
    else res.error = {line:0, msg:['The C runner could not understand this program.', 'C রানার এই প্রোগ্রামটি বুঝতে পারেনি।'], stage:'internal', detail:String(e && e.stack || e)};
  }
  if (R.trace && res.ok) R.trace.push({line:0, out:R.out.length, vars:R.trace.length ? R.trace[R.trace.length - 1].vars : []});
  if (R.bad !== null) R.warns.push({line:0, msg:[`scanf() could not read "${R.bad}" as a number.`, `scanf() "${R.bad}"-কে সংখ্যা হিসেবে পড়তে পারেনি।`]});
  res.out = R.out; res.noInput = R.eof; res.trace = R.trace; res.warnings = R.warns.map(w => ({line:w.line, msg:w.msg}));
  return res;
}
return {run, tokens:src => lex(src, []).T, KEYWORDS};
}
if (typeof module !== 'undefined') module.exports = CRuntime;
