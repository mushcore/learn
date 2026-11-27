// Film-style playback animations for MATH 3042 Quiz 10 (confidence intervals for a mean, the t table), built
// on app/playback.js in the Quiz 9 film look (widgets-q9b.js `ci-flip-play`). Each frame is a pure function of
// the playback position, drawn on a cream 960 × 540 stage with one colour per quantity: pink the truth (mu),
// blue one sample's mean (x-bar), green the width of the pile (s/sqrt(n) guessed, sigma/sqrt(n) known), purple
// the critical value (t or z), orange the margin of error and the arm, grey raw data, red a miss.
//   ci-mean-play  : the six lines of an interval for a mean (defaults page 96: n 8, x-bar 21.25, s 2.416 ->
//                   s/sqrt(n) 0.854, t 2.3646, E 2.02, 19.23 to 23.27).
//   ci-cover-play : forty arms of differing lengths against the hidden truth; what the level and n do
//                   (defaults mu 100, sigma 15, n 10: 38 of 40 cover at 95%).
import { el, esc } from "./dom.js";
import { createPlayback } from "./playback.js";

const SVG_NS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs = {}) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}
const C = { cream: "#fdf8ee", ink: "#2b2b33", pink: "#e64980", blue: "#3b5bdb", green: "#2b9e5f", orange: "#f08c00", purple: "#7048e8", tint: "#e5dbff", grey: "#868e96", light: "#e9ecef", red: "#e03131" };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (f) => f * f * (3 - 2 * f);
const stepProg = (pos, i) => ease(clamp(pos - i, 0, 1));
/** Progress of a sub-phase [a, b] inside a step's progress t, eased. */
const sub = (t, a, b) => ease(clamp((t - a) / (b - a), 0, 1));
const HALO = { stroke: "#fdf8ee", "stroke-width": 6, "stroke-linejoin": "round", "paint-order": "stroke" };
const XB_ = "x̄";
const MU = "μ";
const MINUS = "−";
/** Fixed decimals with a real minus sign. */
const fix = (v, d) => (v < 0 && Math.abs(v) >= 0.5 * 10 ** -d ? MINUS : "") + Math.abs(v).toFixed(d);
/** Up to d decimals, trailing zeros dropped, real minus sign. */
const trim = (v, d = 4) => { const r = Number(v.toFixed(d)); return (r < 0 ? MINUS : "") + String(Math.abs(r)); };
/** Decimals in a number as written (21.25 -> 2, 4049 -> 0). */
function decOf(v) {
  const s = String(v);
  if (/e/i.test(s)) { const m = s.match(/^-?\d*(?:\.(\d+))?e([+-]\d+)$/i); return m ? Math.max(0, (m[1] || "").length - Number(m[2])) : 4; }
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
}
/** Decimals that give about three significant figures, never fewer than 2 (0.854, 2.02, 253.70). */
const decFor = (v) => clamp(2 - Math.floor(Math.log10(Math.abs(v) || 1)), 2, 8);
const pct = (v) => trim(v * 100, 2) + "%";
let uid = 0;

/** Small seeded generator: the same frames on every visit. */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(rng) { const u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

// ---------- the printed Students' t-table (D:/BCIT/MATH3042/text/t-table.txt), every row as printed ----------
// Columns: area (alpha) in TWO tails.
const T_COLS = ["0.5", "0.2", "0.1", "0.05", "0.02", "0.01", "0.0050", "0.0010", "0.0005"];
const T_ROWS = [
  "1 1.0000 3.0777 6.3137 12.706 31.821 63.655 127.32 636.57 1273.1", "2 0.8165 1.8856 2.9200 4.3027 6.9645 9.9250 14.089 31.599 44.703",
  "3 0.7649 1.6377 2.3534 3.1824 4.5407 5.8408 7.4532 12.924 16.326", "4 0.7407 1.5332 2.1318 2.7765 3.7469 4.6041 5.5975 8.6101 10.305",
  "5 0.7267 1.4759 2.0150 2.5706 3.3649 4.0321 4.7733 6.8685 7.9756", "6 0.7176 1.4398 1.9432 2.4469 3.1427 3.7074 4.3168 5.9587 6.7882",
  "7 0.7111 1.4149 1.8946 2.3646 2.9979 3.4995 4.0294 5.4081 6.0815", "8 0.7064 1.3968 1.8595 2.3060 2.8965 3.3554 3.8325 5.0414 5.6170",
  "9 0.7027 1.3830 1.8331 2.2622 2.8214 3.2498 3.6896 4.7809 5.2911", "10 0.6998 1.3722 1.8125 2.2281 2.7638 3.1693 3.5814 4.5868 5.0489",
  "11 0.6974 1.3634 1.7959 2.2010 2.7181 3.1058 3.4966 4.4369 4.8633", "12 0.6955 1.3562 1.7823 2.1788 2.6810 3.0545 3.4284 4.3178 4.7166",
  "13 0.6938 1.3502 1.7709 2.1604 2.6503 3.0123 3.3725 4.2209 4.5972", "14 0.6924 1.3450 1.7613 2.1448 2.6245 2.9768 3.3257 4.1403 4.4995",
  "15 0.6912 1.3406 1.7531 2.1315 2.6025 2.9467 3.2860 4.0728 4.4168", "16 0.6901 1.3368 1.7459 2.1199 2.5835 2.9208 3.2520 4.0149 4.3464",
  "17 0.6892 1.3334 1.7396 2.1098 2.5669 2.8982 3.2224 3.9651 4.2858", "18 0.6884 1.3304 1.7341 2.1009 2.5524 2.8784 3.1966 3.9217 4.2332",
  "19 0.6876 1.3277 1.7291 2.0930 2.5395 2.8609 3.1737 3.8833 4.1869", "20 0.6870 1.3253 1.7247 2.0860 2.5280 2.8453 3.1534 3.8496 4.1461",
  "21 0.6864 1.3232 1.7207 2.0796 2.5176 2.8314 3.1352 3.8193 4.1095", "22 0.6858 1.3212 1.7171 2.0739 2.5083 2.8188 3.1188 3.7922 4.0769",
  "23 0.6853 1.3195 1.7139 2.0687 2.4999 2.8073 3.1040 3.7676 4.0475", "24 0.6848 1.3178 1.7109 2.0639 2.4922 2.7970 3.0905 3.7454 4.0207",
  "25 0.6844 1.3163 1.7081 2.0595 2.4851 2.7874 3.0782 3.7251 3.9965", "26 0.6840 1.3150 1.7056 2.0555 2.4786 2.7787 3.0669 3.7067 3.9744",
  "27 0.6837 1.3137 1.7033 2.0518 2.4727 2.7707 3.0565 3.6895 3.9540", "28 0.6834 1.3125 1.7011 2.0484 2.4671 2.7633 3.0470 3.6739 3.9348",
  "29 0.6830 1.3114 1.6991 2.0452 2.4620 2.7564 3.0380 3.6595 3.9177", "30 0.6828 1.3104 1.6973 2.0423 2.4573 2.7500 3.0298 3.6460 3.9017",
  "31 0.6825 1.3095 1.6955 2.0395 2.4528 2.7440 3.0221 3.6335 3.8865", "32 0.6822 1.3086 1.6939 2.0369 2.4487 2.7385 3.0149 3.6218 3.8728",
  "33 0.6820 1.3077 1.6924 2.0345 2.4448 2.7333 3.0082 3.6109 3.8597", "34 0.6818 1.3070 1.6909 2.0322 2.4411 2.7284 3.0020 3.6007 3.8475",
  "35 0.6816 1.3062 1.6896 2.0301 2.4377 2.7238 2.9961 3.5911 3.8362", "36 0.6814 1.3055 1.6883 2.0281 2.4345 2.7195 2.9905 3.5821 3.8254",
  "37 0.6812 1.3049 1.6871 2.0262 2.4314 2.7154 2.9853 3.5737 3.8155", "38 0.6810 1.3042 1.6860 2.0244 2.4286 2.7116 2.9803 3.5657 3.8059",
  "39 0.6808 1.3036 1.6849 2.0227 2.4258 2.7079 2.9756 3.5581 3.7969", "40 0.6807 1.3031 1.6839 2.0211 2.4233 2.7045 2.9712 3.5510 3.7884",
  "45 0.6800 1.3007 1.6794 2.0141 2.4121 2.6896 2.9521 3.5203 3.7521", "50 0.6794 1.2987 1.6759 2.0086 2.4033 2.6778 2.9370 3.4960 3.7230",
  "60 0.6786 1.2958 1.6706 2.0003 2.3901 2.6603 2.9146 3.4602 3.6808", "70 0.6780 1.2938 1.6669 1.9944 2.3808 2.6479 2.8987 3.4350 3.6508",
  "80 0.6776 1.2922 1.6641 1.9901 2.3739 2.6387 2.8870 3.4164 3.6287", "90 0.6772 1.2910 1.6620 1.9867 2.3685 2.6316 2.8779 3.4019 3.6118",
  "100 0.6770 1.2901 1.6602 1.9840 2.3642 2.6259 2.8707 3.3905 3.5984", "110 0.6767 1.2893 1.6588 1.9818 2.3607 2.6213 2.8648 3.3811 3.5873",
  "120 0.6765 1.2886 1.6576 1.9799 2.3578 2.6174 2.8599 3.3734 3.5783", "130 0.6764 1.2881 1.6567 1.9784 2.3554 2.6142 2.8557 3.3670 3.5705",
  "200 0.6757 1.2858 1.6525 1.9718 2.3451 2.6006 2.8385 3.3398 3.5387", "300 0.6753 1.2844 1.6499 1.9670 2.3388 2.5923 2.8279 3.3233 3.5192",
  "inf 0.6745 1.2816 1.6449 1.9600 2.3264 2.5758 2.8071 3.2906 3.4808",
].map((r) => { const p = r.split(" "); return { label: p[0], df: p[0] === "inf" ? Infinity : Number(p[0]), cells: p.slice(1) }; });
const INF_ROW = T_ROWS.length - 1;
/** Confidence level -> printed column index (80% -> 0.2, ..., 99% -> 0.01). */
const LEVEL_COL = [[0.8, 1], [0.9, 2], [0.95, 3], [0.98, 4], [0.99, 5]];
const colFor = (level) => { for (const [l, c] of LEVEL_COL) if (Math.abs(level - l) < 1e-9) return c; return -1; };
/** The printed row a student uses for df: exact, else the closest (ties go to the smaller df), inf above 300. */
function rowFor(df) {
  if (df > 300) return { idx: INF_ROW, exact: false, why: "inf" };
  let best = 0;
  for (let i = 0; i < INF_ROW; i++) {
    const d = Math.abs(T_ROWS[i].df - df), b = Math.abs(T_ROWS[best].df - df);
    if (d < b - 1e-9) best = i;
  }
  return { idx: best, exact: T_ROWS[best].df === df, why: T_ROWS[best].df === df ? "exact" : "closest" };
}

// ---------- Student's t: R's pt / qt (port of spec/math3042/q10/tq.py) ----------
const LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function lgamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
  x -= 1;
  let a = LANCZOS[0];
  const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}
function betacf(a, b, x) {
  const tiny = 1e-300, qab = a + b, qap = a + 1, qam = a - 1;
  let c = 1, d = 1 - (qab * x) / qap;
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m < 400; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const de = d * c;
    h *= de;
    if (Math.abs(de - 1) < 1e-15) break;
  }
  return h;
}
function ibeta(a, b, x) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(a, b, x)) / a : 1 - (bt * betacf(b, a, 1 - x)) / b;
}
function pt(t, df) {
  const tail = 0.5 * ibeta(df / 2, 0.5, df / (df + t * t));
  return t >= 0 ? 1 - tail : tail;
}
const QT_CACHE = new Map();
/** R's qt(p, df): the t value with area p to its left (bisection on pt). */
function qt(p, df) {
  const key = p + "|" + df;
  if (QT_CACHE.has(key)) return QT_CACHE.get(key);
  let r = 0;
  if (p !== 0.5) {
    let lo = -1e4, hi = 1e4;
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (pt(mid, df) < p) lo = mid; else hi = mid; }
    r = (lo + hi) / 2;
  }
  QT_CACHE.set(key, r);
  return r;
}
/** Critical t for a level and df: the printed cell when both are printed, else R's qt. */
function tCrit(level, df) {
  const c = colFor(level);
  if (c >= 0) for (const r of T_ROWS) if (r.df === df) return Number(r.cells[c]);
  return qt(1 - (1 - level) / 2, df);
}

// ---------- scales ----------
const NICE = [1, 2, 2.5, 5];
/** A tick step giving 4 to 6 ticks inside [a, b]. */
function tickStep(a, b) {
  const steps = [];
  const e0 = Math.floor(Math.log10((b - a) / 5));
  for (let e = e0 - 1; e <= e0 + 1; e++) for (const m of NICE) steps.push(m * 10 ** e);
  let best = steps[0], bestScore = Infinity;
  for (const st of steps) {
    const k = Math.floor(b / st + 1e-9) - Math.ceil(a / st - 1e-9) + 1;
    const score = (k < 4 || k > 6 ? 100 : 0) + Math.abs(k - 5) + (String(st).includes("25") ? 0.6 : 0);
    if (score < bestScore) { bestScore = score; best = st; }
  }
  return best;
}
function ticksFor(a, b, step) {
  const out = [];
  for (let t = Math.ceil(a / step - 1e-9) * step; t <= b + 1e-9; t += step) out.push(Number(t.toFixed(10)));
  return out;
}
const decimalsOf = (step) => Math.max(0, decOf(Number(step.toPrecision(6))));

// ---------- drawing helpers (fixed stage colours, never CSS variables) ----------
function txt(g, x, y, s, a = {}) {
  const t = svgEl("text", { x, y, fill: C.ink, "font-size": 22, "text-anchor": "middle", ...a });
  t.textContent = s;
  g.append(t);
  return t;
}
/** One text line built from parts: a string, or { t, fill, weight, size, op }. */
function rich(g, x, y, parts, a = {}) {
  const t = svgEl("text", { x, y, fill: C.ink, "font-size": 22, "text-anchor": "middle", ...a });
  t.style.whiteSpace = "pre"; // keep the gaps between the parts
  for (const p of parts) {
    const q = typeof p === "string" ? { t: p } : p;
    const ts = svgEl("tspan", {});
    ts.textContent = q.t;
    if (q.fill) ts.setAttribute("fill", q.fill);
    if (q.weight) ts.setAttribute("font-weight", q.weight);
    if (q.size) ts.setAttribute("font-size", q.size);
    if (q.op != null && q.op < 1) ts.setAttribute("fill-opacity", Math.max(0, q.op).toFixed(3));
    t.append(ts);
  }
  g.append(t);
  return t;
}
function line(g, x1, y1, x2, y2, stroke, w = 3, a = {}) {
  const l = svgEl("line", { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke, "stroke-width": w, "stroke-linecap": "round", ...a });
  g.append(l);
  return l;
}
function dot(g, x, y, r, fill, a = {}) {
  const c = svgEl("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: Math.max(0, r).toFixed(2), fill, ...a });
  g.append(c);
  return c;
}
/** An arrowhead at (x, y) pointing in direction dir (+1 right, −1 left). */
function head(g, x, y, dir, stroke, w = 3.5, a = {}) {
  g.append(svgEl("path", { d: `M${(x - dir * 12).toFixed(1)},${y - 8}L${x.toFixed(1)},${y}L${(x - dir * 12).toFixed(1)},${y + 8}`, fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...a }));
}
function group(parent, opacity = 1, a = {}) {
  const g = svgEl("g", a);
  if (opacity < 1) g.setAttribute("opacity", Math.max(0, opacity).toFixed(3));
  parent.append(g);
  return g;
}

/** The film scaffold: optional title, scene line, stage, caption; the bar and controls are appended later. */
function filmShell(box, cfg) {
  if (typeof cfg.title === "string" && cfg.title.trim()) box.append(el("h4", null, cfg.title));
  const root = el("div", "film");
  const scene = el("p", "film-scene");
  const svg = svgEl("svg", { viewBox: "0 0 960 540", class: "film-stage", role: "img", "aria-label": "" });
  const caption = el("p", "film-caption");
  root.append(scene, svg, caption);
  box.append(root);
  function paint(sceneText, captionHtml) {
    if (scene.textContent !== sceneText) scene.textContent = sceneText;
    if (caption.innerHTML !== captionHtml) {
      caption.innerHTML = captionHtml; // built only from this file's strings, computed numbers and escaped cfg text
      svg.setAttribute("aria-label", caption.textContent);
    }
  }
  function clear() {
    svg.textContent = "";
    svg.append(svgEl("rect", { x: 0, y: 0, width: 960, height: 540, fill: C.cream }));
  }
  return { root, svg, paint, clear };
}
const span = (cls, s) => `<span class="${cls}">${s}</span>`;
function buttonRow(row, labels, onPick, prefix) {
  if (prefix) row.append(el("span", null, prefix));
  const btns = labels.map((l, i) => {
    const b = el("button", "viz-btn", l);
    b.type = "button";
    b.addEventListener("click", () => onPick(i));
    row.append(b);
    return b;
  });
  return { btns, active(i) { btns.forEach((b, k) => { b.classList.toggle("active", k === i); b.setAttribute("aria-pressed", String(k === i)); }); } };
}
const okNum = (v) => typeof v === "number" && Number.isFinite(v);

// =====================================================================================================
// ci-mean-play: the six lines of a confidence interval for a mean, built on the stage.
// =====================================================================================================
const MEAN_DEF = { n: 8, xbar: 21.25, s: 2.416, level: 0.95, unit: "years", what: "age of a BCIT student" };

function meanModel(cfg) {
  let usedDef = false, data = null, n, xbar, xbarS, spread, spreadS, known = false, sum = null, dd = 0;
  const sOk = okNum(cfg.s) && cfg.s > 0, gOk = okNum(cfg.sigma) && cfg.sigma > 0;
  if (Array.isArray(cfg.data) && cfg.data.length >= 2 && cfg.data.length <= 200 && cfg.data.every(okNum)) {
    const d = cfg.data.slice(), m = d.reduce((a, b) => a + b, 0) / d.length;
    const sd = Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / (d.length - 1));
    if (sd > 0 || sOk || gOk) {
      data = d; n = d.length; dd = Math.min(6, Math.max(...d.map(decOf)));
      sum = d.reduce((a, b) => a + b, 0);
      if (okNum(cfg.xbar)) { xbar = cfg.xbar; xbarS = trim(cfg.xbar, 8); } else { xbar = m; xbarS = fix(m, dd + 2); }
      if (gOk && !sOk) { known = true; spread = cfg.sigma; spreadS = trim(cfg.sigma, 8); }
      else if (sOk) { spread = cfg.s; spreadS = trim(cfg.s, 8); }
      else { spread = sd; spreadS = fix(sd, dd + 2); }
    }
  }
  if (!data) {
    if (Number.isInteger(cfg.n) && cfg.n >= 2 && cfg.n <= 100000 && okNum(cfg.xbar) && (sOk || gOk)) {
      n = cfg.n; xbar = cfg.xbar; xbarS = trim(xbar, 8);
      if (sOk) { spread = cfg.s; } else { spread = cfg.sigma; known = true; }
      spreadS = trim(spread, 8);
    } else {
      usedDef = true; n = MEAN_DEF.n; xbar = MEAN_DEF.xbar; xbarS = trim(xbar, 8); spread = MEAN_DEF.s; spreadS = trim(spread, 8);
    }
  }
  const str = (v, d, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : d);
  const unit = str(cfg.unit, usedDef ? MEAN_DEF.unit : "", 24);
  const what = str(cfg.what, usedDef ? MEAN_DEF.what : "variable", 80);
  let level = MEAN_DEF.level;
  if (okNum(cfg.level) && colFor(cfg.level) >= 0) level = cfg.level;
  const col = colFor(level), alpha = Number((1 - level).toFixed(2)), df = n - 1;
  let row, crit, critS;
  if (known) {
    row = { idx: INF_ROW, exact: true, why: "known" };
    crit = Number(Number(T_ROWS[INF_ROW].cells[col]).toFixed(3)); critS = trim(crit, 3);
  } else {
    row = rowFor(df);
    critS = T_ROWS[row.idx].cells[col]; crit = Number(critS);
  }
  const se = spread / Math.sqrt(n), seD = decFor(se), E = crit * se, eD = decFor(E);
  const lo = xbar - E, hi = xbar + E;
  return {
    data, n, xbar, xbarS, spread, spreadS, known, sum, dd, unit, what, level, col, alpha, df, row, crit, critS,
    se, seS: fix(se, seD), E, ES: fix(E, eD), lo, hi, loS: fix(lo, eD), hiS: fix(hi, eD),
  };
}

function ciMeanPlay(box, cfg) {
  const M = meanModel(cfg);
  const { n, known } = M;
  const SP = known ? "σ" : "s"; // the spread symbol
  const unitW = M.unit ? " " + M.unit : "";
  const XA = 70, XB = 870, AY = 450;
  // the axis: the interval fills about 60% of it, unless the data need more room
  let rMin = M.lo, rMax = M.hi;
  if (M.data) { rMin = Math.min(rMin, ...M.data); rMax = Math.max(rMax, ...M.data); }
  const span0 = Math.max((M.hi - M.lo) / 0.6, (rMax - rMin) * 1.12);
  const mid = M.data ? (rMin + rMax) / 2 : M.xbar;
  const A0 = mid - span0 / 2, A1 = mid + span0 / 2;
  const X = (v) => XA + ((v - A0) / (A1 - A0)) * (XB - XA);
  const step = tickStep(A0, A1), tdec = decimalsOf(step), ticks = ticksFor(A0, A1, step);
  // the data dots, stacked where they would overlap
  const R = 9, dots = [];
  if (M.data) {
    const tops = [];
    for (const v of M.data.slice().sort((a, b) => a - b)) {
      const x = X(v);
      let lev = 0;
      while (tops[lev] != null && x - tops[lev] < 2 * R + 1.5) lev++;
      tops[lev] = x;
      dots.push({ v, x, y: AY - R - 3 - lev * (2 * R + 2) });
    }
  }
  const shell = filmShell(box, cfg);
  const clipId = `q10b-mean-${++uid}`;
  const NAMES = ["the sample", "one number for the centre", known ? "the known width" : "the guessed width", "the condition", "the number from the table", "the arm", "the two ends", "the sentence"];
  const what = esc(M.what), unitE = esc(M.unit), uW = M.unit ? " " + unitE : "";
  const L = pct(M.level), rowLab = T_ROWS[M.row.idx].label;
  const sqrtN = `√${n}`;

  function captionFor(k) {
    const cS = known ? "z" : "t";
    switch (k) {
      case 0: return `One sample, and one question: what is the true mean ${what}, ${span("pink", MU)}? Six lines answer it. Build them one at a time.`;
      case 1: return M.data
        ? `The sample: ${n} values of the ${what}${uW ? `, in${uW}` : ""}, one grey dot each.`
        : `The sample, boiled down to three numbers: n = ${n}, ${XB_} = ${M.xbarS}${uW}, ${SP} = ${M.spreadS}${uW}. The question is the mean ${what}.`;
      case 2: return M.data
        ? `The ${n} dots fall into one number for the centre, their average: ${span("blue", `${XB_} = ${trim(M.sum, M.dd)} / ${n} = ${M.xbarS}`)}${uW}. This is your one dot.`
        : `One number for the centre: the sample mean, ${span("blue", `${XB_} = ${M.xbarS}`)}${uW}. This is your one dot.`;
      case 3: return known
        ? `You are told σ = ${M.spreadS}, the spread of single values. The spread of an AVERAGE of ${n} is ${span("green", `σ/${sqrtN} = ${M.seS}`)}. That is the known width of the pile, no guessing.`
        : `The spread of single values is s = ${M.spreadS}${M.data ? " (your calculator's sx)" : ""}. The spread of an AVERAGE of ${n} is ${span("green", `s/${sqrtN} = ${M.seS}`)}. That is your guess at the width of the pile.`;
      case 4: return n >= 30
        ? `Line one, the condition: X normal or n ≥ 30. Here n = ${n} ≥ 30, so the pile of averages is a bell whatever X looks like.`
        : `Line one, the condition: X normal or n ≥ 30. Here n = ${n} is under 30, so this needs a normal population. The question must tell you: a QQ plot that follows the line, or "assume normal".`;
      case 5: {
        const head5 = `Lines two and three: 1 − α = ${M.level}, so α = ${M.alpha}, the column.`;
        if (known) return `${head5} σ is known, so there is no price for guessing: use the bottom row of the table, ${span("purple", `z = ${M.critS}`)}${M.critS !== T_ROWS[INF_ROW].cells[M.col] ? ` (printed ${T_ROWS[INF_ROW].cells[M.col]})` : ""}.`;
        const rowTxt = M.row.why === "exact" ? `df = n − 1 = ${M.df}, the row.` : M.row.why === "inf" ? `df = n − 1 = ${M.df} is past the last printed row, 300, so use the bottom row, inf.` : `df = n − 1 = ${M.df} is not printed, so use the closest row, ${rowLab}.`;
        return `${head5} ${rowTxt} The cell is ${span("purple", `t = ${M.critS}`)}: the arm must reach ${M.critS} ${known ? "" : "guessed "}widths.`;
      }
      case 6: return `Line four, the arm: ${span("orange", `E = ${cS} · ${SP}/√n = ${M.critS} × ${M.seS} = ${M.ES}`)}${uW}. It reaches the same distance out on each side of your dot.`;
      case 7: {
        const ops = M.data ? ["", ""] : [`${M.xbarS} − ${M.ES} = `, `${M.xbarS} + ${M.ES} = `];
        return `Line five, the limits: ${XB_} − E = ${ops[0]}${M.loS} and ${XB_} + E = ${ops[1]}${M.hiS}. The interval is ${M.loS} &lt; ${span("pink", MU)} &lt; ${M.hiS}.`;
      }
      default: return `We are ${L} confident that the mean ${what} is between ${M.loS}${uW} and ${M.hiS}${uW}.`;
    }
  }

  // the ledger: the working, one line per scene, upper left
  const LX = 40, LY = [70, 112, 154, 196, 238, 280];
  function ledger(g, s) {
    const big = { "text-anchor": "start", "font-size": 23 };
    const sm = (t, fill = C.grey) => ({ t, fill, size: 19 });
    // r1: the sample
    const o1 = sub(s[0], 0.15, 0.6);
    if (o1 > 0) {
      const parts = M.data ? [`the data: n = ${n} values`] : [`given: n = ${n},  ${XB_} = ${M.xbarS},  ${SP} = ${M.spreadS}`];
      rich(group(g, o1), LX, LY[0], parts, { ...big, fill: C.grey });
    }
    // r2: the centre
    const o2 = sub(s[1], 0.6, 0.95);
    if (o2 > 0) {
      const t = M.data ? `${XB_} = Σx / n = ${trim(M.sum, M.dd)} / ${n} = ${M.xbarS}` : `${XB_} = ${M.xbarS}`;
      rich(group(g, o2), LX, LY[1], [{ t, weight: 600 }], { ...big, fill: C.blue });
    }
    // r3: the spread and the width of the pile
    const o3a = sub(s[2], 0.05, 0.3), o3b = sub(s[2], 0.75, 1);
    if (o3a > 0) {
      rich(g, LX, LY[2], [
        { t: `${SP} = ${M.spreadS}`, fill: C.grey, op: o3a },
        { t: ",   ", op: o3b },
        { t: `${SP}/√n = ${M.spreadS}/${sqrtN} = ${M.seS}`, fill: C.green, weight: 600, op: o3b },
      ], big);
    }
    // r4: the condition
    const o4 = sub(s[3], 0.1, 0.5), o4b = sub(s[3], 0.5, 0.85);
    if (o4 > 0) {
      rich(group(g, o4), LX, LY[3], [
        "X normal  or  n ≥ 30   ",
        { t: "✓", weight: 700, op: o4b },
        { ...sm(n >= 30 ? `    n = ${n} ≥ 30` : `    n = ${n} < 30: is X normal?`), op: o4b },
      ], big);
    }
    // r5: the critical value
    const o5 = sub(s[4], 0.8, 1);
    if (o5 > 0) {
      const note = known ? "    σ known: bottom row" : `    row ${rowLab}, column ${T_COLS[M.col]}`;
      rich(group(g, o5), LX, LY[4], [{ t: `${known ? "z" : "t"} = ${M.critS}`, fill: C.purple, weight: 600 }, sm(note)], big);
    }
    // r6: the arm
    const o6 = sub(s[5], 0.65, 0.95);
    if (o6 > 0) {
      rich(group(g, o6), LX, LY[5], [
        { t: `E = ${known ? "z" : "t"} · ${SP}/√n = `, fill: C.orange },
        { t: M.critS, fill: C.purple },
        { t: " × ", fill: C.orange },
        { t: M.seS, fill: C.green },
        { t: ` = ${M.ES}`, fill: C.orange },
      ], { ...big, "font-weight": 600 });
    }
  }

  // the slice of the printed table (scenes 5 and 6), upper right
  function tableSlice(g, s5) {
    const PX = 625;
    const o1 = sub(s5, 0, 0.25), o2 = sub(s5, 0.2, 0.45), o3 = sub(s5, 0.4, 0.7), hl = sub(s5, 0.65, 0.85);
    if (o1 > 0) rich(group(g, o1), PX, 58, [`1 − α = ${M.level}  →  α = ${M.alpha}`], { "text-anchor": "start", "font-size": 21 });
    if (o2 > 0) {
      const t = known ? "σ known → bottom row, inf" : M.row.why === "exact" ? `df = n − 1 = ${M.df}` : M.row.why === "inf" ? `df = ${M.df} > 300 → row inf` : `df = ${M.df}: not printed → row ${rowLab}`;
      rich(group(g, o2), PX, 90, [t], { "text-anchor": "start", "font-size": 21 });
    }
    if (o3 > 0) {
      const gt = group(g, o3);
      const r0 = clamp(M.row.idx - 1, 0, T_ROWS.length - 3), c0 = M.col - 1;
      const dfX = 660, cX = (j) => 745 + j * 80, hy = 134, ry = (i) => 172 + i * 34;
      txt(gt, dfX, hy, "df", { fill: C.grey, "font-size": 19 });
      for (let j = 0; j < 3; j++) {
        const isCol = c0 + j === M.col;
        txt(gt, cX(j), hy, T_COLS[c0 + j], { fill: isCol ? lerpColor(C.grey, C.purple, hl) : C.grey, "font-size": 19, "font-weight": isCol && hl > 0.5 ? 700 : 400 });
      }
      line(gt, 630, hy + 12, 930, hy + 12, C.grey, 1.5);
      line(gt, 695, hy - 18, 695, ry(2) + 10, C.grey, 1.5);
      for (let i = 0; i < 3; i++) {
        const r = T_ROWS[r0 + i], isRow = r0 + i === M.row.idx;
        txt(gt, dfX, ry(i), r.label, { fill: isRow ? lerpColor(C.ink, C.purple, hl) : C.ink, "font-size": 20, "font-weight": isRow && hl > 0.5 ? 700 : 400 });
        for (let j = 0; j < 3; j++) {
          const isCell = isRow && c0 + j === M.col;
          if (isCell && hl > 0) gt.append(svgEl("rect", { x: cX(j) - 38, y: ry(i) - 23, width: 76, height: 31, rx: 6, fill: C.tint, opacity: hl.toFixed(3) }));
          txt(gt, cX(j), ry(i), r.cells[c0 + j], { fill: isCell ? lerpColor(C.ink, C.purple, hl) : C.ink, "font-size": 20, "font-weight": isCell && hl > 0.5 ? 700 : 400 });
        }
      }
      txt(gt, 780, ry(2) + 36, "area (α) in two tails", { fill: C.grey, "font-size": 17 });
    }
  }

  function frame(pos) {
    pos = clamp(pos, 0, 8);
    const s = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => stepProg(pos, i));
    shell.clear();
    const svg = shell.svg;
    const defs = svgEl("defs"), cp = svgEl("clipPath", { id: clipId });
    cp.append(svgEl("rect", { x: XA - 4, y: 0, width: XB - XA + 8, height: 540 }));
    defs.append(cp);
    svg.append(defs);

    // the opening question
    const oq = 1 - sub(s[0], 0, 0.3);
    if (oq > 0) rich(group(svg, oq), 480, 220, ["the mean ", M.what, ":  ", { t: MU, fill: C.pink, weight: 600 }, " = ?"], { "font-size": 30 });

    // the number line
    const tickO = 1 - sub(s[6], 0, 0.3);
    line(svg, XA, AY, XB, AY, C.grey, 2.5);
    if (M.unit) txt(svg, XB + 12, AY + 7, M.unit, { fill: C.grey, "font-size": 19, "text-anchor": "start" });
    {
      const gt = group(svg);
      for (const t of ticks) {
        line(gt, X(t), AY, X(t), AY + 9, C.grey, 2);
        if (tickO > 0) txt(group(gt, tickO), X(t), AY + 34, fix(t, tdec), { fill: C.grey, "font-size": 19 });
      }
    }

    ledger(svg, s);
    // scenes 5 and 6: the table slice; it gives way to the interval in scene 7
    const slO = 1 - sub(s[6], 0, 0.3);
    if (s[4] > 0 && slO > 0) tableSlice(group(svg, slO), s[4]);

    const xb = X(M.xbar);
    // scene 1: the grey dots drop onto the line; scene 2: they fall into the blue dot
    const merge = sub(s[1], 0, 0.6);
    if (M.data && s[0] > 0 && merge < 1) {
      const g = group(svg, 1 - sub(s[1], 0.4, 0.6));
      dots.forEach((d, i) => {
        const a = clamp((s[0] * 1.25 - 0.05) * dots.length - i * 0.9, 0, 1);
        if (a <= 0) return;
        const y0 = lerp(30, d.y, ease(a));
        dot(g, lerp(d.x, xb, merge), lerp(y0, AY, merge), R, C.light, { stroke: C.grey, "stroke-width": 2.5 });
      });
    }
    // the blue dot
    const bO = M.data ? sub(s[1], 0.35, 0.65) : sub(s[1], 0, 0.5);
    if (bO > 0) {
      const y = M.data ? AY : lerp(LY[0], AY, bO);
      dot(svg, xb, y, 10, C.blue, M.data ? { opacity: bO.toFixed(3) } : {});
      const lO = sub(s[1], 0.55, 0.9);
      if (lO > 0) txt(group(svg, lO), xb, AY - 30, `${XB_} = ${M.xbarS}`, { ...HALO, fill: C.blue, "font-size": 22, "font-weight": 600 });
    }

    // scene 3: a grey bracket of the spread shrinks to the green width of the pile
    const brO = sub(s[2], 0.05, 0.3) * (1 - sub(s[6], 0, 0.3));
    if (brO > 0) {
      const g = group(svg, brO, { "clip-path": `url(#${clipId})` }), y = AY - 70;
      const shrink = sub(s[2], 0.35, 0.75), half = lerp(M.spread, M.se, shrink);
      const col = shrink < 0.5 ? C.grey : C.green;
      const x0 = X(M.xbar - half), x1 = X(M.xbar + half);
      if (shrink < 0.5) {
        line(g, x0, y, x1, y, col, 3.5);
        for (const x of [x0, x1]) if (x > XA && x < XB) line(g, x, y - 12, x, y + 12, col, 3.5);
        if (x0 <= XA) head(g, XA + 2, y, -1, col);
        if (x1 >= XB) head(g, XB - 2, y, 1, col);
      } else {
        line(g, x0, y, x1, y, col, 4);
        if (x1 - x0 > 30) { head(g, x0, y, -1, col); head(g, x1, y, 1, col); }
      }
      const lab = shrink < 0.5 ? `${SP} = ${M.spreadS}` : `${SP}/√n = ${M.seS}`;
      txt(svg, xb, y - 18, lab, { ...HALO, fill: col, "font-size": 22, "font-weight": 600, opacity: (brO * Math.abs(shrink - 0.5) * 2).toFixed(3) });
    }

    // scene 6: the orange arm grows from the dot to each side
    const grow = sub(s[5], 0, 0.6);
    if (grow > 0) {
      const g = group(svg);
      const x0 = X(M.xbar - M.E * grow), x1 = X(M.xbar + M.E * grow);
      line(g, x0, AY, x1, AY, C.orange, 7);
      if (grow > 0.98) { line(g, x0, AY - 14, x0, AY + 14, C.orange, 4); line(g, x1, AY - 14, x1, AY + 14, C.orange, 4); }
      const eO = sub(s[5], 0.55, 0.85) * (1 - sub(s[6], 0, 0.3));
      if (eO > 0) for (const d of [-1, 1]) txt(group(svg, eO), X(M.xbar + d * M.E / 2), AY - 14, "E", { ...HALO, fill: C.orange, "font-size": 21, "font-weight": 600 });
      dot(svg, xb, AY, 10, C.blue);
    }

    // scene 7: the two ends, and the interval written out
    const o7 = sub(s[6], 0.3, 0.8);
    if (o7 > 0) {
      const g = group(svg, o7);
      txt(g, X(M.lo), AY + 34, M.loS, { fill: C.orange, "font-size": 24, "font-weight": 700 });
      txt(g, X(M.hi), AY + 34, M.hiS, { fill: C.orange, "font-size": 24, "font-weight": 700 });
      txt(g, X(M.lo), AY + 60, `${XB_} − E`, { fill: C.orange, "font-size": 19 });
      txt(g, X(M.hi), AY + 60, `${XB_} + E`, { fill: C.orange, "font-size": 19 });
      txt(g, 780, 110, `${L} confidence interval for ${MU}`, { fill: C.ink, "font-size": 20 });
      rich(g, 780, 160, [M.loS, " < ", { t: MU, fill: C.pink }, " < ", M.hiS], { "font-size": M.loS.length + M.hiS.length >= 14 ? 27 : 30, "font-weight": 700 });
    }

    // scene 8: the truth, somewhere under the arm, unseen
    const o8 = sub(s[7], 0.1, 0.6);
    if (o8 > 0) {
      const g = group(svg, o8), mx = X(M.xbar + 0.55 * M.E);
      line(g, mx, AY - 82, mx, AY - 4, C.pink, 3.5, { "stroke-dasharray": "7 7" });
      txt(g, mx, AY - 92, `${MU} ?`, { ...HALO, fill: C.pink, "font-size": 26, "font-weight": 600 });
    }

    const k = pos < 1e-9 ? 0 : clamp(Math.ceil(pos - 1e-9), 1, 8);
    shell.paint(k === 0 ? "Opening · the one question" : `Scene ${k} of 8 · ${NAMES[k - 1]}`, captionFor(k));
  }

  const pb = createPlayback({ count: 8, unit: "scene", stepMs: () => cfg.stepMs || 2600, onFrame: frame });
  shell.root.append(pb.el);
  return pb;
}
/** Mix two #rrggbb colours. */
function lerpColor(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(lerp(v, pb[i], clamp(t, 0, 1))).toString(16).padStart(2, "0")).join("");
}

// =====================================================================================================
// ci-cover-play: what 95% confidence means, and what the level and n do to the arm.
// =====================================================================================================
const COVER_DEF = { mu: 100, sigma: 15, n: 10, level: 0.95, count: 40 };
const COVER_SEED = 61; // defaults: 38 of 40 cover at 95% (27 at 75%; 39 of 40 at n = 40); arms 1 and 2 both cover, lengths 1.5× apart
const COVER_LEVELS = [0.75, 0.9, 0.95, 0.99];
const LOW_LEVEL = 0.75;

/** count seeded samples of size nn from N(mu, sigma): each its own x-bar and s. */
function coverSamples(mu, sigma, nn, count) {
  const rng = mulberry32((COVER_SEED * 1000003 + nn * 7919) >>> 0);
  const out = [];
  for (let i = 0; i < count; i++) {
    let sum = 0, sq = 0;
    const xs = [];
    for (let k = 0; k < nn; k++) { const x = mu + sigma * gauss(rng); xs.push(x); sum += x; }
    const m = sum / nn;
    for (const x of xs) sq += (x - m) ** 2;
    out.push({ xbar: m, s: Math.sqrt(sq / (nn - 1)) });
  }
  return out;
}

function ciCoverPlay(box, cfg) {
  const mu = okNum(cfg.mu) ? cfg.mu : COVER_DEF.mu;
  const sigma = okNum(cfg.sigma) && cfg.sigma > 0 ? cfg.sigma : COVER_DEF.sigma;
  const n0 = Number.isInteger(cfg.n) && cfg.n >= 3 && cfg.n <= 50 ? cfg.n : COVER_DEF.n;
  const lv0 = okNum(cfg.level) && COVER_LEVELS.concat([0.8, 0.98]).some((l) => Math.abs(l - cfg.level) < 1e-9) ? cfg.level : COVER_DEF.level;
  const count = Number.isInteger(cfg.count) && cfg.count >= 10 && cfg.count <= 100 ? cfg.count : COVER_DEF.count;
  const NMULT = [1, 2, 4];
  let base = { level: lv0, n: n0 };

  const cache = new Map();
  const samples = (nn) => { if (!cache.has(nn)) cache.set(nn, coverSamples(mu, sigma, nn, count)); return cache.get(nn); };
  /** The arms of one setting. */
  function setting(level, nn) {
    const t = tCrit(level, nn - 1), printed = colFor(level) >= 0 && T_ROWS.some((r) => r.df === nn - 1);
    const arms = samples(nn).map((a) => { const e = (t * a.s) / Math.sqrt(nn); return { ...a, e, lo: a.xbar - e, hi: a.xbar + e, cover: a.xbar - e <= mu && mu <= a.xbar + e }; });
    const cov = arms.filter((a) => a.cover).length, meanE = arms.reduce((x, a) => x + a.e, 0) / arms.length;
    return { level, n: nn, t, tS: printed ? T_ROWS.find((r) => r.df === nn - 1).cells[colFor(level)] : fix(t, 4), arms, cov, meanE };
  }
  // the axis: about mu ± 1.6 sigma, wider if an arm in the film or behind the buttons needs it
  let dev = 1.6 * sigma;
  for (const m of [1, 2, 4, 8, 16]) for (const l of COVER_LEVELS.concat([lv0])) {
    const S = setting(l, n0 * m);
    for (const a of S.arms) dev = Math.max(dev, Math.abs(a.lo - mu), Math.abs(a.hi - mu));
  }
  dev = Math.min(dev * 1.03, 3.2 * sigma);
  const XA = 60, XB = 900, AY = 498;
  const A0 = mu - dev, A1 = mu + dev;
  const X = (v) => XA + ((v - A0) / (A1 - A0)) * (XB - XA);
  const step = tickStep(A0, A1), tdec = decimalsOf(step), ticks = ticksFor(A0, A1, step);
  const dD = decFor(sigma / Math.sqrt(n0)); // decimals for x-bar, s and E
  const f = (v) => fix(v, dD);

  let S1, S4, S5;
  function model() {
    S1 = setting(base.level, base.n);
    S4 = setting(LOW_LEVEL, base.n);
    S5 = setting(base.level, base.n * 4);
  }
  model();

  const shell = filmShell(box, cfg);
  const clipId = `q10b-cover-${++uid}`;
  const NAMES = ["the truth, and one sample", "a second sample", `${count} arms`, "turn the confidence level down", "turn it back up, and take four times the data", "hide the line"];

  function eLine(S, a) { return `E = ${S.tS} × ${f(a.s)}/√${S.n} = ${f(a.e)}`; }
  function captionFor(k) {
    const L = pct(S1.level), a = S1.arms[0], b = S1.arms[1];
    switch (k) {
      case 0: return `The ${span("pink", "pink line")} is the true mean, ${span("pink", `${MU} = ${trim(mu, 4)}`)}, of a population with σ = ${trim(sigma, 4)}. In real life nobody shows you this line; here you can see it, so you can watch the arms.`;
      case 1: return `One sample of ${S1.n}: ${span("blue", `${XB_} = ${f(a.xbar)}`)}, s = ${f(a.s)}, so its ${span("orange", "arm")} reaches ${span("orange", eLine(S1, a))} each way. One sample, one arm. This one ${a.cover ? "touches" : "misses"} the ${span("pink", "pink line")}.`;
      case 2: return `A second sample: ${span("blue", `${XB_} = ${f(b.xbar)}`)}, s = ${f(b.s)}, ${span("orange", `E = ${f(b.e)}`)}. A new sample has a new centre and a new s, so a new arm length: ${f(a.e)} against ${f(b.e)}.`;
      case 3: return `${count} samples, ${count} arms, each with its own centre and its own length: ${span("orange", `${S1.cov} of ${count}`)} touch the ${span("pink", "pink line")}${S1.cov === count ? "; none misses this time" : count - S1.cov === 1 ? "; the miss is red" : "; the misses are red"}. It is the interval that is random, not ${MU}.`;
      case 4: return `The same ${count} samples at ${pct(LOW_LEVEL)}: ${span("purple", "t")} drops from ${S1.tS} to ${S4.tS}, every arm shortens in place, and more turn red: ${span("orange", `${S4.cov} of ${count}`)} touch the line. A lower level is a shorter arm, and more misses.`;
      case 5: return `Back to ${L}, with four times the data: ${count} new samples of ${S5.n}. The arms are about half as long (average E ${f(S1.meanE)} → ${f(S5.meanE)}), and ${span("orange", `${S5.cov} of ${count}`)} still touch the line. More data shortens the arm without giving up confidence.`;
      default: {
        const c = S5.arms[0];
        return `In real life you get one arm, ${f(c.lo)} &lt; ${span("pink", MU)} &lt; ${f(c.hi)}, and you never see the line. "${L} confident" means the method works for ${trim(S1.level * 100, 2)} arms in 100.`;
      }
    }
  }

  const ROW0 = 112, ROW1 = 470;
  const rowY = (i) => ROW0 + (i * (ROW1 - ROW0)) / Math.max(1, count - 1);
  const gap = (ROW1 - ROW0) / Math.max(1, count - 1);
  const wThin = clamp(gap * 0.5, 1.6, 4), rThin = clamp(gap * 0.55, 2.2, 5);
  const Y1 = 250, Y2 = 360;

  function armDraw(g, a, y, half, w, r, color, dotO = 1) {
    if (half > 0) {
      const x0 = X(a.xbar - half), x1 = X(a.xbar + half);
      line(g, x0, y, x1, y, color, w);
      if (w >= 4.5) { line(g, x0, y - w * 2, x0, y + w * 2, color, w * 0.7); line(g, x1, y - w * 2, x1, y + w * 2, color, w * 0.7); }
    }
    if (dotO > 0) dot(g, X(a.xbar), y, r, C.blue, dotO < 1 ? { opacity: dotO.toFixed(3) } : {});
  }
  const covers = (a, half) => a.xbar - half <= mu && mu <= a.xbar + half;

  function frame(pos) {
    pos = clamp(pos, 0, 6);
    const [s1, s2, s3, s4, s5, s6] = [0, 1, 2, 3, 4, 5].map((i) => stepProg(pos, i));
    shell.clear();
    const svg = shell.svg;
    const defs = svgEl("defs"), cp = svgEl("clipPath", { id: clipId });
    cp.append(svgEl("rect", { x: XA - 6, y: 0, width: XB - XA + 12, height: 540 }));
    defs.append(cp);
    svg.append(defs);

    // the number line
    line(svg, XA, AY, XB, AY, C.grey, 2.5);
    for (const t of ticks) { line(svg, X(t), AY, X(t), AY + 8, C.grey, 2); txt(svg, X(t), AY + 31, fix(t, tdec), { fill: C.grey, "font-size": 19 }); }
    txt(svg, XB + 14, AY + 7, XB_, { fill: C.grey, "font-size": 24, "text-anchor": "start" });

    // the pink line, the truth (fades in the last scene)
    const pO = 1 - sub(s6, 0.2, 0.6);
    if (pO > 0) {
      const g = group(svg, pO);
      line(g, X(mu), AY, X(mu), 78, C.pink, 4);
      txt(g, X(mu), 64, `${MU} = ${trim(mu, 4)}`, { ...HALO, fill: C.pink, "font-size": 26, "font-weight": 600 });
    }

    // the setting, top left: n, level, and the t it needs
    const inS4 = s4 > 0.5 && s5 < 0.35;
    const cur = s5 >= 0.35 ? S5 : inS4 ? S4 : S1;
    const setO = sub(s1, 0, 0.3);
    if (setO > 0) {
      rich(group(svg, setO * (1 - sub(s6, 0, 0.4))), 40, 46, [
        `n = ${cur.n}   `, `${pct(cur.level)}   `, { t: `t = ${cur.tS}`, fill: C.purple, weight: 600 },
      ], { "text-anchor": "start", "font-size": 22 });
    }

    const gArms = group(svg, 1, { "clip-path": `url(#${clipId})` });
    const st3 = sub(s3, 0, 0.25); // the two big arms move into the stack
    const out6 = 1 - sub(s6, 0, 0.4);
    // the stack for the base setting: shown from scene 3, shrinking in scene 4, gone in scene 5
    const shrink = sub(s4, 0.1, 0.8);
    const old5 = 1 - sub(s5, 0, 0.35);
    let drawn = 0, cov = 0;
    if (old5 > 0) {
      const g = group(gArms, old5);
      for (let i = 0; i < count; i++) {
        const a = S1.arms[i], a4 = S4.arms[i];
        let y, w, r, grow, dotO = 1;
        if (i < 2) {
          if (i === 0 && s1 <= 0) continue;
          if (i === 1 && s2 <= 0) continue;
          const yBig = i === 0 ? Y1 : Y2, sp = i === 0 ? s1 : s2;
          const fall = sub(sp, 0.05, 0.4);
          y = lerp(lerp(30, yBig, fall), rowY(i), st3);
          w = lerp(5, wThin, st3); r = lerp(8, rThin, st3);
          grow = sub(sp, 0.4, 0.75);
          if (fall <= 0) continue;
        } else {
          grow = clamp(((s3 - 0.25) / 0.7) * (count - 2) - (i - 2), 0, 1);
          if (grow <= 0) continue;
          y = rowY(i); w = wThin; r = rThin; dotO = Math.min(1, grow * 3);
        }
        const half = lerp(a.e, a4.e, shrink) * grow;
        const ok = covers(a, half);
        armDraw(g, a, y, half, w, r, grow < 1 ? C.orange : ok ? C.orange : C.red, dotO);
        if (grow >= 1 && (i >= 2 || s3 > 0)) { drawn++; if (ok) cov++; }
      }
      // labels of the two big arms (scenes 1 and 2)
      const lO = 1 - st3;
      for (const [i, y, sp] of [[0, Y1, s1], [1, Y2, s2]]) {
        const o = sub(sp, 0.75, 1) * lO;
        if (o <= 0) continue;
        const a = S1.arms[i], gl = group(svg, o);
        // the labels sit on the dot's side of the pink line, so the line never cuts through them
        const side = a.xbar < mu ? -1 : 1, anchor = side < 0 ? "end" : "start";
        const xl = side < 0 ? Math.min(X(a.xbar) + 40, X(mu) - 14) : Math.max(X(a.xbar) - 40, X(mu) + 14);
        txt(gl, xl, y - 22, `${XB_} = ${f(a.xbar)}`, { ...HALO, fill: C.blue, "font-size": 22, "font-weight": 600, "text-anchor": anchor });
        rich(gl, X(mu) + side * 14, y + 40, [
          { t: `s = ${f(a.s)}`, fill: C.grey }, "    ",
          { t: "E = ", fill: C.orange }, { t: S1.tS, fill: C.purple }, { t: ` × ${f(a.s)}/√${S1.n} = ${f(a.e)}`, fill: C.orange },
        ], { ...HALO, "font-size": 21, "font-weight": 600, "text-anchor": anchor });
      }
    }
    // scene 5: new samples of 4n at the base level
    if (s5 > 0.35) {
      const g = group(gArms);
      let d5 = 0, c5 = 0;
      for (let i = 0; i < count; i++) {
        const grow = clamp(((s5 - 0.35) / 0.6) * count - i, 0, 1);
        if (grow <= 0) continue;
        const a = S5.arms[i];
        const lit = i === 0;
        const o = lit ? 1 : out6;
        if (o <= 0) continue;
        const m6 = lit ? sub(s6, 0.3, 0.7) : 0;
        const y = lerp(rowY(i), 300, m6), w = lerp(wThin, 6, m6), r = lerp(rThin, 9, m6);
        const gg = o < 1 ? group(g, o) : g;
        armDraw(gg, a, y, a.e * grow, w, r, grow < 1 || a.cover ? C.orange : C.red, Math.min(1, grow * 3));
        if (grow >= 1) { d5++; if (a.cover) c5++; }
      }
      drawn = d5; cov = c5;
      const l6 = sub(s6, 0.7, 1);
      if (l6 > 0) {
        const a = S5.arms[0], gl = group(svg, l6);
        txt(gl, X(a.xbar), 300 - 26, `${XB_} = ${f(a.xbar)}`, { fill: C.blue, "font-size": 24, "font-weight": 600 });
        txt(gl, X(a.lo) - 14, 300 + 9, f(a.lo), { fill: C.orange, "font-size": 26, "font-weight": 700, "text-anchor": "end" });
        txt(gl, X(a.hi) + 14, 300 + 9, f(a.hi), { fill: C.orange, "font-size": 26, "font-weight": 700, "text-anchor": "start" });
        rich(gl, 480, 150, [`${f(a.lo)} < `, { t: MU, fill: C.pink }, ` < ${f(a.hi)}`], { "font-size": 34, "font-weight": 700 });
        txt(gl, 480, 196, `one arm, and no line`, { fill: C.grey, "font-size": 21 });
      }
    }
    // the counter (scenes 3 to 5)
    const cO = sub(s3, 0.25, 0.4) * out6;
    if (cO > 0 && drawn > 0) {
      const g = group(svg, cO);
      txt(g, 930, 52, `${cov} of ${drawn}`, { fill: C.orange, "font-size": 34, "font-weight": 700, "text-anchor": "end" });
      txt(g, 930, 82, `touch the line (${pct(cov / drawn)})`, { fill: C.orange, "font-size": 20, "font-weight": 600, "text-anchor": "end" });
    }

    const k = pos < 1e-9 ? 0 : clamp(Math.ceil(pos - 1e-9), 1, 6);
    shell.paint(k === 0 ? "Opening · the truth" : `Scene ${k} of 6 · ${NAMES[k - 1]}`, captionFor(k));
  }

  const pb = createPlayback({ count: 6, unit: "scene", stepMs: () => cfg.stepMs || 2600, onFrame: frame });
  const row = el("div", "film-controls");
  const levelBtns = buttonRow(row, COVER_LEVELS.map((l) => pct(l)), (i) => { base = { ...base, level: COVER_LEVELS[i] }; sync(); }, "Level:");
  const nBtns = buttonRow(row, NMULT.map((m) => `n = ${n0 * m}`), (i) => { base = { ...base, n: n0 * NMULT[i] }; sync(); }, "Sample size:");
  function sync() {
    levelBtns.active(COVER_LEVELS.findIndex((l) => Math.abs(l - base.level) < 1e-9));
    nBtns.active(NMULT.findIndex((m) => m * n0 === base.n));
    model();
    pb.set(3);
  }
  levelBtns.active(COVER_LEVELS.findIndex((l) => Math.abs(l - base.level) < 1e-9));
  nBtns.active(0);
  shell.root.append(pb.el, row);
  return pb;
}

export const WIDGETS = {
  "ci-mean-play": ciMeanPlay,
  "ci-cover-play": ciCoverPlay,
};
