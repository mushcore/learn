// Widgets for MATH 3042 Quiz 10 (confidence intervals for a mean, the t table).
//   t-stretch-play : film-style playback on the cream stage: why the critical t is bigger than 1.96 and
//                    shrinks toward it as df grows (95%: df 2 4.3027, df 4 2.7765, df 9 2.2622, df 29 2.0452,
//                    inf 1.9600, all read from the embedded printed table).
//   t-table-lookup : the printed Students' t-table (53 rows, 9 two-tail columns) with level and n controls,
//                    the worked lines and R's qt (95%, n 8: row 7, 2.3646, qt 2.364624; 90%, n 50: df 49 is not
//                    printed, closest row 50 1.6759, next row down 45 1.6794, qt 1.676551).
import { el, btnRow } from "./dom.js";
import { createPlayback } from "./playback.js";

const SVG_NS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs = {}) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}
const C = { cream: "#fdf8ee", ink: "#2b2b33", pink: "#e64980", blue: "#3b5bdb", green: "#2b9e5f", orange: "#f08c00", grey: "#868e96", light: "#e9ecef", yellow: "#ffe066", red: "#e03131", purple: "#7048e8" };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (f) => f * f * (3 - 2 * f);
const stepProg = (pos, i) => ease(clamp(pos - i, 0, 1));
const sub = (t, a, b) => ease(clamp((t - a) / (b - a), 0, 1));
const HALO = { stroke: "#fdf8ee", "stroke-width": 6, "stroke-linejoin": "round", "paint-order": "stroke" };
const MINUS = "−";
const XBAR = "x̄";
/** Up to d decimals, trailing zeros dropped, real minus sign. */
const trim = (v, d = 4) => { const r = Number(v.toFixed(d)); return (r < 0 ? MINUS : "") + String(Math.abs(r)); };
let uid = 0;

// ---------- the printed Students' t-table (D:/BCIT/MATH3042/text/t-table.txt), exactly as printed ----------
// Columns: area (alpha) in TWO tails. Rows: df 1 to 40, 45, 50, 60, ..., 130, 200, 300, inf.
const T_HEAD = ["0.5", "0.2", "0.1", "0.05", "0.02", "0.01", "0.0050", "0.0010", "0.0005"];
const T_ALPHA = [0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.001, 0.0005];
const T_ROWS = [
  [1, "1.0000", "3.0777", "6.3137", "12.706", "31.821", "63.655", "127.32", "636.57", "1273.1"],
  [2, "0.8165", "1.8856", "2.9200", "4.3027", "6.9645", "9.9250", "14.089", "31.599", "44.703"],
  [3, "0.7649", "1.6377", "2.3534", "3.1824", "4.5407", "5.8408", "7.4532", "12.924", "16.326"],
  [4, "0.7407", "1.5332", "2.1318", "2.7765", "3.7469", "4.6041", "5.5975", "8.6101", "10.305"],
  [5, "0.7267", "1.4759", "2.0150", "2.5706", "3.3649", "4.0321", "4.7733", "6.8685", "7.9756"],
  [6, "0.7176", "1.4398", "1.9432", "2.4469", "3.1427", "3.7074", "4.3168", "5.9587", "6.7882"],
  [7, "0.7111", "1.4149", "1.8946", "2.3646", "2.9979", "3.4995", "4.0294", "5.4081", "6.0815"],
  [8, "0.7064", "1.3968", "1.8595", "2.3060", "2.8965", "3.3554", "3.8325", "5.0414", "5.6170"],
  [9, "0.7027", "1.3830", "1.8331", "2.2622", "2.8214", "3.2498", "3.6896", "4.7809", "5.2911"],
  [10, "0.6998", "1.3722", "1.8125", "2.2281", "2.7638", "3.1693", "3.5814", "4.5868", "5.0489"],
  [11, "0.6974", "1.3634", "1.7959", "2.2010", "2.7181", "3.1058", "3.4966", "4.4369", "4.8633"],
  [12, "0.6955", "1.3562", "1.7823", "2.1788", "2.6810", "3.0545", "3.4284", "4.3178", "4.7166"],
  [13, "0.6938", "1.3502", "1.7709", "2.1604", "2.6503", "3.0123", "3.3725", "4.2209", "4.5972"],
  [14, "0.6924", "1.3450", "1.7613", "2.1448", "2.6245", "2.9768", "3.3257", "4.1403", "4.4995"],
  [15, "0.6912", "1.3406", "1.7531", "2.1315", "2.6025", "2.9467", "3.2860", "4.0728", "4.4168"],
  [16, "0.6901", "1.3368", "1.7459", "2.1199", "2.5835", "2.9208", "3.2520", "4.0149", "4.3464"],
  [17, "0.6892", "1.3334", "1.7396", "2.1098", "2.5669", "2.8982", "3.2224", "3.9651", "4.2858"],
  [18, "0.6884", "1.3304", "1.7341", "2.1009", "2.5524", "2.8784", "3.1966", "3.9217", "4.2332"],
  [19, "0.6876", "1.3277", "1.7291", "2.0930", "2.5395", "2.8609", "3.1737", "3.8833", "4.1869"],
  [20, "0.6870", "1.3253", "1.7247", "2.0860", "2.5280", "2.8453", "3.1534", "3.8496", "4.1461"],
  [21, "0.6864", "1.3232", "1.7207", "2.0796", "2.5176", "2.8314", "3.1352", "3.8193", "4.1095"],
  [22, "0.6858", "1.3212", "1.7171", "2.0739", "2.5083", "2.8188", "3.1188", "3.7922", "4.0769"],
  [23, "0.6853", "1.3195", "1.7139", "2.0687", "2.4999", "2.8073", "3.1040", "3.7676", "4.0475"],
  [24, "0.6848", "1.3178", "1.7109", "2.0639", "2.4922", "2.7970", "3.0905", "3.7454", "4.0207"],
  [25, "0.6844", "1.3163", "1.7081", "2.0595", "2.4851", "2.7874", "3.0782", "3.7251", "3.9965"],
  [26, "0.6840", "1.3150", "1.7056", "2.0555", "2.4786", "2.7787", "3.0669", "3.7067", "3.9744"],
  [27, "0.6837", "1.3137", "1.7033", "2.0518", "2.4727", "2.7707", "3.0565", "3.6895", "3.9540"],
  [28, "0.6834", "1.3125", "1.7011", "2.0484", "2.4671", "2.7633", "3.0470", "3.6739", "3.9348"],
  [29, "0.6830", "1.3114", "1.6991", "2.0452", "2.4620", "2.7564", "3.0380", "3.6595", "3.9177"],
  [30, "0.6828", "1.3104", "1.6973", "2.0423", "2.4573", "2.7500", "3.0298", "3.6460", "3.9017"],
  [31, "0.6825", "1.3095", "1.6955", "2.0395", "2.4528", "2.7440", "3.0221", "3.6335", "3.8865"],
  [32, "0.6822", "1.3086", "1.6939", "2.0369", "2.4487", "2.7385", "3.0149", "3.6218", "3.8728"],
  [33, "0.6820", "1.3077", "1.6924", "2.0345", "2.4448", "2.7333", "3.0082", "3.6109", "3.8597"],
  [34, "0.6818", "1.3070", "1.6909", "2.0322", "2.4411", "2.7284", "3.0020", "3.6007", "3.8475"],
  [35, "0.6816", "1.3062", "1.6896", "2.0301", "2.4377", "2.7238", "2.9961", "3.5911", "3.8362"],
  [36, "0.6814", "1.3055", "1.6883", "2.0281", "2.4345", "2.7195", "2.9905", "3.5821", "3.8254"],
  [37, "0.6812", "1.3049", "1.6871", "2.0262", "2.4314", "2.7154", "2.9853", "3.5737", "3.8155"],
  [38, "0.6810", "1.3042", "1.6860", "2.0244", "2.4286", "2.7116", "2.9803", "3.5657", "3.8059"],
  [39, "0.6808", "1.3036", "1.6849", "2.0227", "2.4258", "2.7079", "2.9756", "3.5581", "3.7969"],
  [40, "0.6807", "1.3031", "1.6839", "2.0211", "2.4233", "2.7045", "2.9712", "3.5510", "3.7884"],
  [45, "0.6800", "1.3007", "1.6794", "2.0141", "2.4121", "2.6896", "2.9521", "3.5203", "3.7521"],
  [50, "0.6794", "1.2987", "1.6759", "2.0086", "2.4033", "2.6778", "2.9370", "3.4960", "3.7230"],
  [60, "0.6786", "1.2958", "1.6706", "2.0003", "2.3901", "2.6603", "2.9146", "3.4602", "3.6808"],
  [70, "0.6780", "1.2938", "1.6669", "1.9944", "2.3808", "2.6479", "2.8987", "3.4350", "3.6508"],
  [80, "0.6776", "1.2922", "1.6641", "1.9901", "2.3739", "2.6387", "2.8870", "3.4164", "3.6287"],
  [90, "0.6772", "1.2910", "1.6620", "1.9867", "2.3685", "2.6316", "2.8779", "3.4019", "3.6118"],
  [100, "0.6770", "1.2901", "1.6602", "1.9840", "2.3642", "2.6259", "2.8707", "3.3905", "3.5984"],
  [110, "0.6767", "1.2893", "1.6588", "1.9818", "2.3607", "2.6213", "2.8648", "3.3811", "3.5873"],
  [120, "0.6765", "1.2886", "1.6576", "1.9799", "2.3578", "2.6174", "2.8599", "3.3734", "3.5783"],
  [130, "0.6764", "1.2881", "1.6567", "1.9784", "2.3554", "2.6142", "2.8557", "3.3670", "3.5705"],
  [200, "0.6757", "1.2858", "1.6525", "1.9718", "2.3451", "2.6006", "2.8385", "3.3398", "3.5387"],
  [300, "0.6753", "1.2844", "1.6499", "1.9670", "2.3388", "2.5923", "2.8279", "3.3233", "3.5192"],
  ["inf", "0.6745", "1.2816", "1.6449", "1.9600", "2.3264", "2.5758", "2.8071", "3.2906", "3.4808"],
];
const T_BY = new Map(T_ROWS.map((r) => [r[0], r.slice(1)]));
const PRINTED = T_ROWS.map((r) => r[0]).filter((k) => k !== "inf");
const colOf = (alpha) => T_ALPHA.findIndex((a) => Math.abs(a - alpha) < 1e-12);
/** The printed cell as a string ("2.3646", "12.706"). */
const cellStr = (df, col) => T_BY.get(df)[col];
/** Which printed row a reader uses for a df: exact, else the closest (ties to the smaller df), and the next row down. */
function rowFor(df) {
  if (df > 300) return { row: "inf", exact: false, above: true, lower: 300 };
  if (T_BY.has(df)) return { row: df, exact: true, lower: df };
  let best = PRINTED[0];
  for (const k of PRINTED) if (Math.abs(k - df) < Math.abs(best - df)) best = k; // strict <: a tie keeps the smaller df
  let lower = PRINTED[0];
  for (const k of PRINTED) if (k <= df) lower = k;
  return { row: best, exact: false, lower };
}

// ---------- Student's t: density, pt, qt (ported from spec/math3042/q10/tq.py) ----------
const LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function lgamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
  x -= 1;
  let a = LANCZOS[0];
  const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}
const normPdf = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
function tPdf(t, nu) {
  if (!Number.isFinite(nu) || nu > 1e7) return normPdf(t);
  return Math.exp(lgamma((nu + 1) / 2) - lgamma(nu / 2) - 0.5 * Math.log(nu * Math.PI) - ((nu + 1) / 2) * Math.log1p((t * t) / nu));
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
/** R's pt(t, df). */
function pt(t, df) {
  const tail = 0.5 * ibeta(df / 2, 0.5, df / (df + t * t));
  return t >= 0 ? 1 - tail : tail;
}
/** R's qt(p, df): the t value with area p to its left (bisection). */
function qt(p, df) {
  if (p === 0.5) return 0;
  let lo = -1e4, hi = 1e4;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (pt(mid, df) < p) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

// ---------- seeded randomness ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(rng) { const u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const meanOf = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const sdOf = (xs) => { const m = meanOf(xs); return Math.sqrt(xs.reduce((a, x) => a + (x - m) * (x - m), 0) / (xs.length - 1)); };

// ---------- stage drawing helpers (fixed stage colours, never CSS variables) ----------
function txt(g, x, y, s, a = {}) {
  const t = svgEl("text", { x, y, fill: C.ink, "font-size": 22, "text-anchor": "middle", ...a });
  t.textContent = s;
  g.append(t);
  return t;
}
/** One text line built from parts: a string, or { t, fill, weight }. */
function rich(g, x, y, parts, a = {}) {
  const t = svgEl("text", { x, y, fill: C.ink, "font-size": 22, "text-anchor": "middle", ...a });
  for (const p of parts) {
    const q = typeof p === "string" ? { t: p } : p;
    const ts = svgEl("tspan", {});
    ts.textContent = q.t;
    if (q.fill) ts.setAttribute("fill", q.fill);
    if (q.weight) ts.setAttribute("font-weight", q.weight);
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
function head(g, x, y, dir, stroke, w = 3.5) {
  g.append(svgEl("path", { d: `M${(x - dir * 12).toFixed(1)},${y - 8}L${x.toFixed(1)},${y}L${(x - dir * 12).toFixed(1)},${y + 8}`, fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }));
}
function group(parent, opacity = 1, a = {}) {
  const g = svgEl("g", a);
  if (opacity < 1) g.setAttribute("opacity", Math.max(0, opacity).toFixed(3));
  parent.append(g);
  return g;
}
function curveD(f, X, Y, z0, z1, n = 180) {
  let d = "";
  for (let i = 0; i <= n; i++) { const z = z0 + ((z1 - z0) * i) / n; d += (i ? "L" : "M") + X(z).toFixed(1) + "," + Y(f(z)).toFixed(1); }
  return d;
}
function areaD(f, X, Y, base, z0, z1, n = 120) {
  let d = `M${X(z0).toFixed(1)},${base}`;
  for (let i = 0; i <= n; i++) { const z = z0 + ((z1 - z0) * i) / n; d += `L${X(z).toFixed(1)},${Y(f(z)).toFixed(1)}`; }
  return d + `L${X(z1).toFixed(1)},${base}Z`;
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
      caption.innerHTML = captionHtml; // built only from this file's strings and computed numbers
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
function buttonRow(labels, onPick) {
  const row = el("div", "film-controls");
  const btns = labels.map((l, i) => {
    const b = el("button", "viz-btn", l);
    b.type = "button";
    b.addEventListener("click", () => onPick(i));
    row.append(b);
    return b;
  });
  return { row, btns, active(i) { btns.forEach((b, k) => { b.classList.toggle("active", k === i); b.setAttribute("aria-pressed", String(k === i)); }); } };
}

// =====================================================================================================
// t-stretch-play: why the critical t is bigger than 1.96, and why it shrinks toward 1.96 as df grows.
// =====================================================================================================
const TS_DEF = { dfs: [2, 4, 9, 29], level: 0.95 };
const TS_LEVELS = [0.9, 0.95, 0.99];
const Z_SHORT = { 0.9: "1.645", 0.95: "1.96", 0.99: "2.576" }; // how the notes say the bottom row
const POP = { mu: 50, sigma: 10, seed: 1010 };

/** Three samples of size n from one normal population: s too small, about right, too large (seeded search). */
function wobbleSamples(n) {
  const rng = mulberry32(POP.seed + n);
  const k = Math.min(0.5, 1.2 / Math.sqrt(n - 1));
  let small = null, right = null, large = null;
  for (let i = 0; i < 20000 && !(small && right && large && small.r < 1 - k && large.r > 1 + k && Math.abs(right.r - 1) < 0.06); i++) {
    const xs = []; for (let j = 0; j < n; j++) xs.push(POP.mu + POP.sigma * gauss(rng));
    const s = sdOf(xs), r = s / POP.sigma, m = meanOf(xs);
    if (Math.abs(m - POP.mu) > 1.6 * POP.sigma) continue; // keep every row on the stage
    const c = { xs, s, r };
    if (!small || r < small.r) small = c;
    if (!large || r > large.r) large = c;
    if (!right || Math.abs(r - 1) < Math.abs(right.r - 1)) right = c;
  }
  return [small, right, large];
}

function tStretchPlay(box, cfg) {
  const okDfs = (a) => Array.isArray(a) && a.length >= 1 && a.length <= 6 && a.every((d, i) => Number.isInteger(d) && T_BY.has(d) && (i === 0 || d > a[i - 1]));
  const dfs = okDfs(cfg.dfs) ? cfg.dfs.slice() : TS_DEF.dfs.slice();
  let level = typeof cfg.level === "number" && TS_LEVELS.some((l) => Math.abs(l - cfg.level) < 1e-9) ? TS_LEVELS.find((l) => Math.abs(l - cfg.level) < 1e-9) : TS_DEF.level;
  const n0 = dfs[0] + 1;
  const rows = wobbleSamples(n0);
  const NS = 5 + (dfs.length - 1) + 1; // scenes
  const SC_LAST = NS; // the df = inf scene
  const BASE = 430, H = 600, XU = 67;
  let XC = 480; // the curve's centre: mid-stage, then left when the running list arrives (scene 5)
  const X = (z) => XC + z * XU;
  const Y = (d) => BASE - d * H;
  const shell = filmShell(box, cfg);
  const NAMES = ["the arm you know", "take σ away", "the guess wobbles", "heavier tails", "so the cut-offs move out", ...dfs.slice(1).map((d) => `df = ${d}, a sample of ${d + 1}`), "the bottom row is z"];

  let M = null;
  function model() {
    const col = colOf(1 - level < 0.075 ? (1 - level < 0.03 ? 0.01 : 0.05) : 0.1);
    const zStr = cellStr("inf", col), z = parseFloat(zStr);
    const ts = dfs.map((d) => ({ df: d, s: cellStr(d, col), v: parseFloat(cellStr(d, col)) }));
    return { col, zStr, z, ts, L: `${Math.round(level * 100)}%`, tail: `${trim(((1 - level) / 2) * 100, 1)}%`, zShort: Z_SHORT[level] };
  }

  // the df shown at position pos (continuous during a morph), as a density function and a cut-off
  function curveAt(pos) {
    // scenes 4 and 5: dfs[0]; scene 5 + j: dfs[j]; last scene: inf
    const s4 = stepProg(pos, 3);
    let f, cut, nuLabel;
    const t0 = (z) => tPdf(z, dfs[0]);
    if (pos <= 5) {
      f = (z) => lerp(normPdf(z), t0(z), sub(s4, 0.35, 0.85));
      const s5 = stepProg(pos, 4);
      cut = lerp(M.z, M.ts[0].v, sub(s5, 0.2, 0.8));
      nuLabel = dfs[0];
      return { f, cut, nuLabel, done: s5 >= 0.8 ? 0 : -1 };
    }
    const j = Math.min(Math.ceil(pos - 1e-9) - 5, dfs.length); // 1 .. dfs.length (dfs.length = the inf step)
    const tj = sub(stepProg(pos, 4 + j), 0.1, 0.75);
    const a = dfs[j - 1];
    if (j < dfs.length) {
      const b = dfs[j], nu = Math.exp(lerp(Math.log(a), Math.log(b), tj));
      return { f: (z) => tPdf(z, nu), cut: lerp(M.ts[j - 1].v, M.ts[j].v, tj), nuLabel: tj < 0.5 ? a : b, done: tj >= 1 ? j : j - 1 };
    }
    return { f: (z) => lerp(tPdf(z, a), normPdf(z), tj), cut: lerp(M.ts[j - 1].v, M.z, tj), nuLabel: tj < 0.5 ? a : "∞", done: tj >= 1 ? j : j - 1 };
  }

  function captionFor(k) {
    const { L, zShort, ts } = M;
    const green = (s) => span("green", s), purple = (s) => span("purple", s);
    switch (k) {
      case 0: return `Why is the number from the t table bigger than ${purple(zShort)}, and why does it depend on n? Press play.`;
      case 1: return `With the true width of the pile, ${green("σ/√n")}, ${L} of samples land within ${purple(zShort)} widths of the truth: Z = (${span("blue", XBAR)} − ${span("pink", "μ")}) / ${green("(σ/√n)")} falls between −${zShort} and ${zShort}.`;
      case 2: return `In real life nobody tells you σ. You use s, the spread of your own sample, so the ratio becomes t = (${span("blue", XBAR)} − ${span("pink", "μ")}) / ${green("(s/√n)")}.`;
      case 3: return `Three samples of ${n0} from one population, three different guesses: s = ${rows.map((r) => r.s.toFixed(1)).join(", ")}, while the true ${green(`σ = ${POP.sigma}`)}. When s comes out too small, the arm comes out too short.`;
      case 4: return `So t is close to a standard normal, but has more probability in the tails: the ${purple(`t curve for df = ${dfs[0]}`)} is lower in the middle and fatter in the tails than Z.`;
      case 5: return `To keep ${L} in the middle of the t curve, the cut-offs move out: the arm must reach ${purple(ts[0].v.toFixed(2))} guessed widths, not ${zShort}.`;
      default: {
        if (k === SC_LAST) return `With endless data the guess is the truth. The last row of the t table, inf, is ${purple(M.zStr)}: the z you already know.`;
        const t = ts[k - 5];
        return `df = ${t.df}: a sample of ${t.df + 1}. More data, a better guess, a shorter arm: the cut-offs slide in to ±${purple(t.s)}.`;
      }
    }
  }

  function formula(g, pos) {
    const s2 = stepProg(pos, 1);
    const sw = sub(s2, 0.15, 0.75);
    const cx = XC, fs = 32;
    rich(g, cx, 82, [{ t: XBAR, fill: C.blue }, ` ${MINUS} `, { t: "μ", fill: C.pink }], { "font-size": fs });
    line(g, cx - 64, 96, cx + 64, 96, C.ink, 3);
    if (sw < 1) rich(group(g, 1 - sw), cx, 132 - 22 * sw, [{ t: "σ", fill: C.green }, { t: "/√n", fill: C.green }], { "font-size": fs });
    if (sw > 0) rich(group(g, sw), cx, 132 + 22 * (1 - sw), [{ t: "s", fill: C.green }, { t: "/√n", fill: C.green }], { "font-size": fs });
    if (sw < 1) txt(group(g, 1 - sw), cx - 84, 108, "Z =", { "font-size": fs, "text-anchor": "end" });
    if (sw > 0) txt(group(g, sw), cx - 84, 108, "t =", { "font-size": fs, "text-anchor": "end" });
  }

  function cutLines(g, f, cut, alpha, withLabels) {
    for (const d of [-1, 1]) {
      const beyond = cut > 5, zc = Math.min(cut, 5);
      const x = X(d * zc), top = Y(f(zc)) - 34;
      line(g, x, BASE + 36, x, Math.min(top, BASE - 40), C.purple, 4);
      if (beyond) head(g, X(d * 5) + d * 4, BASE, d, C.purple, 4);
      if (withLabels) {
        const s = (d < 0 ? MINUS : "") + (typeof withLabels === "string" ? withLabels : cut.toFixed(4));
        txt(g, beyond ? X(d * 4.55) : x, BASE + 64, s, { fill: C.purple, "font-size": 26, "font-weight": 600 });
      }
    }
  }

  function frame(pos) {
    pos = clamp(pos, 0, NS);
    const P = (i) => stepProg(pos, i);
    const [s1, , s3, s4, s5] = [0, 1, 2, 3, 4].map(P);
    XC = lerp(480, 375, sub(s5, 0, 0.25));
    const morph = pos > 3;
    const cv = morph ? curveAt(pos) : null;
    // tick labels step aside for the purple cut-offs and the grey 1.96 ghost
    const avoid = morph ? (s5 > 0 ? [cv.cut, M.z] : []) : (sub(s1, 0.45, 0.8) > 0 ? [M.z * sub(s1, 0.45, 0.8)] : []);
    shell.clear();
    const svg = shell.svg;

    // the intro question (pos 0), fading as scene 1 starts
    const q = 1 - sub(s1, 0, 0.3);
    if (q > 0) {
      const g = group(svg, q);
      rich(g, 480, 240, ["Why is the number from the t table bigger than ", { t: M.zShort, fill: C.purple, weight: 600 }, "?"], { "font-size": 30 });
      txt(g, 480, 290, "And why does it depend on n?", { "font-size": 30 });
    }

    // the axis (scenes 1, 2 and 4 on), away in scene 3
    const curveO = 1 - sub(s3, 0, 0.2) * (1 - sub(s4, 0.1, 0.35));
    const axO = sub(s1, 0, 0.3) * curveO;
    if (axO > 0) {
      const g = group(svg, axO);
      line(g, X(-5), BASE, X(5), BASE, C.grey, 2.5);
      for (let t = -4; t <= 4; t++) { line(g, X(t), BASE, X(t), BASE + 8, C.grey, 2); if (avoid.every((a) => Math.abs(Math.abs(t) - a) > 0.4)) txt(g, X(t), BASE + 30, t < 0 ? MINUS + -t : String(t), { fill: C.grey, "font-size": 19 }); }
    }

    // the formula, from scene 1 on
    const fO = sub(s1, 0.15, 0.45);
    if (fO > 0) formula(group(svg, fO), pos);

    // ---- scenes 1 and 2: the bell with the middle shaded, cut-offs at ±z ----
    const bellO = sub(s1, 0, 0.4) * curveO;
    if (!morph && bellO > 0) {
      const g = group(svg, curveO);
      const h = sub(s1, 0, 0.4);
      const fb = (z) => normPdf(z) * h;
      const arm = sub(s1, 0.45, 0.8);
      if (arm > 0) g.append(svgEl("path", { d: areaD(fb, X, Y, BASE, -M.z * arm, M.z * arm), fill: C.yellow, "fill-opacity": 0.6 }));
      g.append(svgEl("path", { d: curveD(fb, X, Y, -5, 5), fill: "none", stroke: C.ink, "stroke-width": 4, "stroke-linecap": "round" }));
      if (arm > 0) {
        const ga = group(g);
        for (const d of [-1, 1]) { const x = X(d * M.z * arm); line(ga, x, BASE + 36, x, Math.min(Y(fb(M.z * arm)) - 34, BASE - 40), C.purple, 4); }
      }
      const lab = sub(s1, 0.8, 1);
      if (lab > 0) {
        const gl = group(g, lab);
        for (const d of [-1, 1]) txt(gl, X(d * M.z), BASE + 64, (d < 0 ? MINUS : "") + M.zStr, { fill: C.purple, "font-size": 26, "font-weight": 600 });
        txt(gl, X(0), BASE - 60, M.L, { ...HALO, "font-size": 28, "font-weight": 600 });
        for (const d of [-1, 1]) txt(gl, X(d * (M.z + 1.1)), BASE - 22, M.tail, { ...HALO, "font-size": 20 });
        txt(gl, X(-1.05) - 10, Y(normPdf(1.05)) - 12, "Z", { fill: C.ink, "font-size": 24, "font-weight": 600, "text-anchor": "end" });
      }
    }

    // ---- scene 3: three samples, three guesses ----
    const w3 = sub(s3, 0.1, 0.3) * (1 - sub(s4, 0, 0.2));
    if (w3 > 0) {
      const g = group(svg, w3);
      const LX0 = 60, LX1 = 620, vx = (v) => LX0 + ((v - (POP.mu - 3.5 * POP.sigma)) / (7 * POP.sigma)) * (LX1 - LX0);
      const RY = [255, 335, 415], RX = 655;
      const maxS = Math.max(...rows.map((r) => r.s), POP.sigma);
      const SC = Math.min(7, 165 / maxS), TX = RX + maxS * SC + 18; // TX: the text column, right of the longest bar
      // the truth in the population, and the true sigma as a green reference
      line(g, vx(POP.mu), 205, vx(POP.mu), 440, C.pink, 3, { "stroke-dasharray": "2 8" });
      txt(g, vx(POP.mu), 196, "μ", { fill: C.pink, "font-size": 24, "font-weight": 600 });
      const gs = group(g, sub(s3, 0.15, 0.35));
      txt(gs, RX, 172, `true σ = ${POP.sigma}`, { fill: C.green, "font-size": 22, "font-weight": 600, "text-anchor": "start" });
      line(gs, RX, 194, RX + POP.sigma * SC, 194, C.green, 5);
      line(gs, RX + POP.sigma * SC, 206, RX + POP.sigma * SC, 440, C.green, 2.5, { "stroke-dasharray": "6 7" });
      const WORDS = ["too small", "about right", "too large"];
      rows.forEach((r, i) => {
        const a = sub(s3, 0.3 + 0.2 * i, 0.5 + 0.2 * i);
        if (a <= 0) return;
        const y = RY[i];
        line(g, LX0, y, LX1, y, C.light, 3);
        r.xs.forEach((v, j) => {
          const aj = clamp(a * (r.xs.length + 1) - j, 0, 1);
          if (aj > 0) dot(g, vx(v), lerp(150, y, ease(aj)), 8, C.grey, aj < 1 ? { opacity: aj.toFixed(3) } : {});
        });
        const la = sub(a, 0.6, 1);
        if (la > 0) {
          const gl = group(g, la);
          line(gl, RX, y, RX + r.s * SC, y, C.grey, 5);
          txt(gl, TX, y + 8, `s = ${r.s.toFixed(1)}`, { fill: C.ink, "font-size": 22, "font-weight": 600, "text-anchor": "start" });
          txt(gl, TX, y + 32, WORDS[i], { fill: C.ink, "font-size": 19, "text-anchor": "start" });
        }
      });
    }

    // ---- scene 4 on: the t curve over the grey bell, the cut-offs, the running list ----
    if (morph) {
      const gO = sub(s4, 0.1, 0.35);
      const g = group(svg, gO);
      const shade = sub(s5, 0, 0.2);
      if (shade > 0) g.append(svgEl("path", { d: areaD(cv.f, X, Y, BASE, -Math.min(cv.cut, 5), Math.min(cv.cut, 5)), fill: C.yellow, "fill-opacity": (0.6 * shade).toFixed(3) }));
      g.append(svgEl("path", { d: curveD(normPdf, X, Y, -5, 5), fill: "none", stroke: C.grey, "stroke-width": 3, "stroke-dasharray": "9 8", "stroke-linecap": "round" }));
      const tO = sub(s4, 0.3, 0.4);
      if (tO > 0) g.append(svgEl("path", { d: curveD(cv.f, X, Y, -5, 5), fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-linecap": "round", opacity: tO.toFixed(3) }));
      // labels on the curves
      const lab = sub(s4, 0.85, 1);
      if (lab > 0) {
        const gl = group(g, lab);
        txt(gl, X(-1.05) - 10, Y(normPdf(1.05)) - 12, "Z", { ...HALO, fill: C.grey, "font-size": 24, "font-weight": 600, "text-anchor": "end" });
        const zl = 3.15, py = Y(cv.f(zl));
        line(gl, X(zl), py - 6, X(3.25), BASE - 92, C.purple, 2.5);
        txt(gl, X(3.25) + 4, BASE - 100, `t, df = ${cv.nuLabel}`, { ...HALO, fill: C.purple, "font-size": 24, "font-weight": 600, "text-anchor": "start" });
      }
      // scene 5 on: the 1.96 ghost and the purple cut-offs
      if (shade > 0) {
        const gg = group(g, shade);
        for (const d of [-1, 1]) line(gg, X(d * M.z), BASE + 8, X(d * M.z), Y(normPdf(M.z)) - 34, C.grey, 2.5, { "stroke-dasharray": "5 7" });
        const ghostLab = 1 - sub(stepProg(pos, 5), 0, 0.3);
        if (ghostLab > 0) txt(group(gg, ghostLab), X(M.z), Y(normPdf(M.z)) - 44, M.zShort, { ...HALO, fill: C.grey, "font-size": 20, "font-weight": 600 });
        const atRest = Math.abs(pos - Math.round(pos)) < 1e-9;
        const restStr = !atRest ? null : pos >= SC_LAST ? M.zStr : M.ts[Math.min(dfs.length - 1, Math.max(0, Math.round(pos) - 5))].s;
        cutLines(gg, cv.f, cv.cut, shade, restStr || true);
        txt(gg, X(0), BASE - 60, M.L, { ...HALO, "font-size": 28, "font-weight": 600 });
        // the sample-size line, top left
        const nl = cv.nuLabel === "∞" ? "df = ∞: endless data" : `df = ${cv.nuLabel}: a sample of ${cv.nuLabel + 1}`;
        txt(gg, 40, 196, nl, { fill: C.ink, "font-size": 22, "text-anchor": "start" });
      }
      // the running list, as in the table
      if (shade > 0) {
        const gl = group(svg, shade);
        txt(gl, 752, 190, `t table, column ${T_HEAD[M.col]}`, { fill: C.ink, "font-size": 19, "text-anchor": "start" });
        line(gl, 752, 202, 930, 202, C.grey, 2);
        const entries = [...M.ts.map((t) => [`df ${t.df}`, t.s]), ["inf", M.zStr]];
        entries.forEach((e, i) => {
          // entry i appears at the end of scene 5 + i (i = 0 at scene 5)
          const a = sub(stepProg(pos, 4 + i), 0.75, 1);
          if (a <= 0) return;
          const cur = Math.round(pos) === 5 + i || (Math.ceil(pos - 1e-9) === 5 + i);
          rich(group(gl, a), 752, 238 + i * 38, [`${e[0]} → `, { t: e[1], fill: C.purple, weight: 600 }], { "font-size": 23, "text-anchor": "start", "font-weight": cur ? 600 : 400 });
        });
      }
    }

    const k = pos < 1e-9 ? 0 : clamp(Math.ceil(pos - 1e-9), 1, NS);
    shell.paint(`Scene ${Math.max(1, k)} of ${NS} · ${NAMES[Math.max(1, k) - 1]}`, captionFor(k));
  }

  M = model();
  const pb = createPlayback({ count: NS, unit: "scene", stepMs: () => cfg.stepMs || 2600, onFrame: frame });
  const ctl = buttonRow(["90%", "95%", "99%"], (i) => { level = TS_LEVELS[i]; ctl.active(i); M = model(); pb.reset(); });
  ctl.active(TS_LEVELS.findIndex((l) => Math.abs(l - level) < 1e-9));
  shell.root.append(pb.el, ctl.row);
  return pb;
}

// =====================================================================================================
// t-table-lookup: the printed Students' t-table, read from a confidence level and n (or a column and df).
// =====================================================================================================
const TL_LEVELS = [0.8, 0.9, 0.95, 0.98, 0.99];
const TL_PRESETS = [
  ["95%, n = 8", 0.95, 8], ["95%, n = 10", 0.95, 10], ["90%, n = 50", 0.9, 50],
  ["99%, n = 18", 0.99, 18], ["95%, n = 12", 0.95, 12], ["95%, n = 1000", 0.95, 1000],
];
const N_MAX = 1000;

function tTableLookup(box, cfg) {
  const mode = cfg.mode === "cell" ? "cell" : "level";
  const lvlOk = (v) => typeof v === "number" && TL_LEVELS.some((l) => Math.abs(l - v) < 1e-9);
  const st = {
    level: lvlOk(cfg.level) ? TL_LEVELS.find((l) => Math.abs(l - cfg.level) < 1e-9) : 0.95,
    n: Number.isInteger(cfg.n) && cfg.n >= 2 && cfg.n <= N_MAX ? cfg.n : 8,
  };
  st.col = colOf(Math.round((1 - st.level) * 1e6) / 1e6);
  st.df = st.n - 1;
  const id = `q10a-tl-${++uid}`;
  box.append(el("h4", null, typeof cfg.title === "string" && cfg.title.trim() ? cfg.title : "The Students' t-table: from a confidence level and n to the critical t"));

  // presets
  if (cfg.presets !== false) {
    box.append(btnRow(TL_PRESETS.map((p) => p[0]), (i) => {
      const [, lv, n] = TL_PRESETS[i];
      st.level = lv; st.n = n; st.col = colOf(Math.round((1 - lv) * 1e6) / 1e6); st.df = n - 1;
      syncControls(); draw();
    }, -1));
  }
  // controls
  let lvlRow, colRow, numInput;
  const numRow = el("div", "unit-row");
  numInput = document.createElement("input");
  numInput.type = "number"; numInput.step = "1"; numInput.id = id + "-num";
  const numLab = el("label", null, mode === "cell" ? "df" : "sample size n");
  numLab.htmlFor = numInput.id;
  if (mode === "level") {
    lvlRow = btnRow(TL_LEVELS.map((l) => `${Math.round(l * 100)}%`), (i) => { st.level = TL_LEVELS[i]; st.col = colOf(Math.round((1 - st.level) * 1e6) / 1e6); draw(); }, TL_LEVELS.indexOf(st.level));
    lvlRow.setAttribute("role", "group"); lvlRow.setAttribute("aria-label", "confidence level");
    numInput.min = 2; numInput.max = N_MAX;
    numInput.addEventListener("input", () => { const v = parseInt(numInput.value, 10); if (Number.isInteger(v) && v >= 2 && v <= N_MAX) { st.n = v; st.df = v - 1; draw(); } });
    numRow.append(numLab, numInput, el("span", "stat-label", "(2 to 1000)"));
    box.append(lvlRow, numRow);
  } else {
    colRow = btnRow(T_HEAD, (i) => { st.col = i; draw(); }, st.col);
    colRow.setAttribute("role", "group"); colRow.setAttribute("aria-label", "column: area in two tails");
    numInput.min = 1; numInput.max = N_MAX;
    numInput.addEventListener("input", () => { const v = parseInt(numInput.value, 10); if (Number.isInteger(v) && v >= 1 && v <= N_MAX) { st.df = v; st.n = v + 1; draw(); } });
    numRow.append(numLab, numInput);
    box.append(el("div", "stat-label", "column: area (α) in two tails"), colRow, numRow);
  }
  function syncControls() {
    numInput.value = mode === "cell" ? st.df : st.n;
    if (lvlRow) [...lvlRow.children].forEach((b, k) => b.classList.toggle("active", Math.abs(TL_LEVELS[k] - st.level) < 1e-9));
    if (colRow) [...colRow.children].forEach((b, k) => b.classList.toggle("active", k === st.col));
  }

  const svg = svgEl("svg", { viewBox: "0 0 640 175", class: "curve-svg net-svg", role: "img", "aria-label": "t curve with both tails shaded" });
  const steps = el("div", "stat-steps");
  steps.setAttribute("aria-live", "polite");
  const cap = el("div", "stat-label", "Students' t-table · Area (α) in two tails");
  cap.style.textAlign = "center"; cap.style.marginTop = "10px";
  const wrap = el("div", "cont-ztable-wrap");
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", "Students' t-table, area in two tails");
  const table = el("table", "cont-ztable");
  // under 900 px the stylesheet turns .widget tables into their own scroll box, which unsticks the header row;
  // the wrap already scrolls both ways, so keep this one a plain table
  table.style.display = "table"; table.style.overflow = "visible";
  wrap.append(table);
  const note = el("p", "widget-note", "Columns are the area in BOTH tails together, so 95% confidence reads column 0.05 (not 0.025). Row = df = n − 1. If your df is not printed, use the closest row; the next row down gives a slightly longer, safer arm. The bottom row, inf, is z.");
  box.append(svg, steps, cap, wrap, note);

  // build the table once
  const thead = el("thead"), tbody = el("tbody");
  const hr = el("tr"); hr.append(el("th", null, "df"));
  const colHeads = T_HEAD.map((h) => { const th = el("th", null, h); hr.append(th); return th; });
  thead.append(hr);
  const trs = new Map(), tds = new Map();
  for (const r of T_ROWS) {
    const tr = el("tr");
    tr.append(el("th", null, String(r[0])));
    r.slice(1).forEach((v, c) => { const td = el("td", null, v); tds.set(r[0] + "|" + c, td); tr.append(td); });
    trs.set(r[0], tr);
    tbody.append(tr);
  }
  table.append(thead, tbody);

  let scrollTry = 0;
  function scrollTo(td) {
    if (!wrap.isConnected || !wrap.clientHeight) { if (scrollTry++ < 30) requestAnimationFrame(() => scrollTo(td)); return; }
    scrollTry = 0;
    const wr = wrap.getBoundingClientRect(), r = td.getBoundingClientRect();
    wrap.scrollTop = Math.max(0, r.top - wr.top + wrap.scrollTop - wrap.clientHeight / 2 + r.height / 2);
    const first = td.parentElement.firstElementChild.getBoundingClientRect();
    const leftEdge = first.right - wr.left; // keep the cell clear of the sticky df column
    const cellLeft = r.left - wr.left + wrap.scrollLeft;
    if (r.left < first.right || r.right > wr.right) wrap.scrollLeft = Math.max(0, cellLeft - leftEdge - (wrap.clientWidth - leftEdge - r.width) / 2);
  }
  function highlight(rowKey, col, nearKey) {
    for (const td of tds.values()) td.className = "";
    for (const tr of trs.values()) tr.className = "";
    for (const th of colHeads) th.className = "";
    trs.get(rowKey).classList.add("cont-z-row");
    colHeads[col].classList.add("cont-z-col");
    const td = tds.get(rowKey + "|" + col);
    td.classList.add("cont-z-hit");
    if (nearKey != null && nearKey !== rowKey) tds.get(nearKey + "|" + col).classList.add("cont-z-near");
    scrollTo(td);
  }

  const purple = (s) => { const sp = el("span", null, s); sp.style.color = "var(--purple)"; sp.style.fontWeight = "700"; return sp; };
  function mline(...parts) {
    const d = el("div", "math-line");
    for (const p of parts) d.append(typeof p === "string" ? document.createTextNode(p) : p);
    steps.append(d);
  }

  function drawCurve(df, tc, alpha, levelTxt) {
    const W = 640, base = 130, XU2 = 58, XC2 = 320, HH = 250;
    const Xs = (z) => XC2 + z * XU2, Ys = (d) => base - d * HH;
    const f = df === "inf" ? normPdf : (z) => tPdf(z, df);
    svg.textContent = "";
    const add = (tag, a, text) => { const e = svgEl(tag, a); if (text != null) e.textContent = text; svg.append(e); return e; };
    const zc = Math.min(tc, 5);
    if (zc < 5) for (const d of [-1, 1]) add("path", { d: d < 0 ? areaD(f, Xs, Ys, base, -5, -zc, 60) : areaD(f, Xs, Ys, base, zc, 5, 60), fill: "var(--hl)", "fill-opacity": 0.35, stroke: "var(--hl)", "stroke-width": 1 });
    add("path", { d: curveD(f, Xs, Ys, -5, 5, 200), fill: "none", stroke: "var(--blue)", "stroke-width": 2 });
    add("line", { x1: Xs(-5), x2: Xs(5), y1: base, y2: base, stroke: "var(--ink-dim)", "stroke-width": 1 });
    for (let t = -4; t <= 4; t++) {
      add("line", { x1: Xs(t), x2: Xs(t), y1: base, y2: base + 4, stroke: "var(--ink-dim)", "stroke-width": 1 });
      if (Math.abs(Math.abs(t) - tc) > 0.45) add("text", { x: Xs(t), y: base + 17, "font-size": 12, fill: "var(--ink-dim)", "text-anchor": "middle" }, t < 0 ? MINUS + -t : String(t));
    }
    // middle label: the confidence level
    add("text", { x: Xs(0), y: base - 32, "font-size": 16, fill: "var(--ink)", "text-anchor": "middle", "font-weight": 600 }, levelTxt);
    // the two tails, alpha/2 each
    const half = trim(alpha / 2, 5);
    for (const d of [-1, 1]) {
      const zt = zc < 5 ? zc + (5 - zc) * 0.25 : 5;
      const lx = Xs(d * 4.1), ly = base - 66;
      add("line", { x1: lx, y1: ly + 6, x2: Xs(d * zt), y2: Ys(f(zt)) - 3, stroke: "var(--hl)", "stroke-width": 1 });
      add("text", { x: lx, y: ly - 14, "font-size": 14, fill: "var(--hl)", "text-anchor": "middle" }, "α/2");
      add("text", { x: lx, y: ly + 1, "font-size": 14, fill: "var(--hl)", "text-anchor": "middle" }, `= ${half}`);
      // the cut-off
      const x = Xs(d * zc), top = Math.min(Ys(f(zc)) - 16, base - 26);
      add("line", { x1: x, x2: x, y1: base + 2, y2: top, stroke: "var(--purple)", "stroke-width": 2 });
      if (tc > 5) add("path", { d: `M${x - d * 7},${base - 5}L${x},${base}L${x - d * 7},${base + 5}`, fill: "none", stroke: "var(--purple)", "stroke-width": 2 });
      add("text", { x: x + (tc > 5 ? -d * 6 : 0), y: top - 5, "font-size": 15, fill: "var(--purple)", "text-anchor": tc > 5 ? (d < 0 ? "start" : "end") : "middle", "font-weight": 700 }, d < 0 ? "−t" : "t");
      add("text", { x: tc > 5 ? Xs(d * 4.55) : x, y: base + 33, "font-size": 14, fill: "var(--purple)", "text-anchor": "middle", "font-weight": 700 }, (d < 0 ? MINUS : "") + tcStr);
    }
  }
  let tcStr = "";

  function draw() {
    const col = st.col, alpha = T_ALPHA[col], aTxt = trim(alpha, 4), df = st.df;
    const R = rowFor(df), rowKey = R.row;
    const cell = cellStr(rowKey, col);
    tcStr = cell;
    steps.textContent = "";
    const level = Math.round((1 - alpha) * 1e6) / 1e6;
    if (mode === "level") {
      mline(`confidence level 1 − α = ${level.toFixed(2)} → α = ${aTxt} → column ${T_HEAD[col]}`);
      mline(`n = ${st.n} → df = n − 1 = ${df}` + (R.exact ? ` → row ${df}` : ""));
    } else {
      mline(`column ${T_HEAD[col]}: α = ${aTxt} in two tails → confidence level 1 − α = ${trim(level, 4)}`);
      mline(`df = ${df}` + (R.exact ? ` → row ${df}` : ""));
    }
    if (!R.exact) {
      if (R.above) mline(`df = ${df} is above 300 → use the bottom row: inf → ${cell}`);
      else mline(`df = ${df} is not printed → closest row: ${rowKey} → ${cell}`);
      if (R.lower !== rowKey) mline(`next row down (a slightly longer, safer arm): ${R.lower} → ${cellStr(R.lower, col)}`);
    }
    mline("critical value ", purple(`t = ${cell}`));
    const exact = qt(1 - alpha / 2, df);
    const rLine = el("div", "math-line", `in R: qt(1 - ${aTxt}/2, df = ${mode === "level" ? `${st.n} - 1` : df}) = ${exact.toFixed(6)}`);
    rLine.style.fontFamily = "var(--mono)";
    steps.append(rLine);
    if (rowKey === "inf") mline("the bottom row is z: with endless data the guessed width is the true width, so t = z");
    drawCurve(rowKey === "inf" ? "inf" : df, parseFloat(cell), alpha, `${trim(level * 100, 2)}%`);
    svg.setAttribute("aria-label", `t curve for df = ${df}: ${trim(level * 100, 2)}% in the middle between −${cell} and ${cell}, ${trim(alpha / 2, 5)} in each tail`);
    highlight(rowKey, col, R.exact ? null : R.lower);
  }
  syncControls();
  draw();
}

export const WIDGETS = {
  "t-stretch-play": tStretchPlay,
  "t-table-lookup": tTableLookup,
};
