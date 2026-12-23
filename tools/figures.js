// Formal one-color figures for the journal theme. Use as fig:{kind,...} on `hook` and `read` slides.
// Every text field takes a string or an array of lines. Nothing here wraps by itself: check the PNG.
const W = 872, INK = "#14213A", NAVY = "#1F3A5F", MID = "#5F7796", TINT = "#DFE7F0", LINE = "#1F3A5F";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const arr = t => (Array.isArray(t) ? t : [t]);
const text = (x, y, t, { size = 34, w = 400, fill = INK, a = "middle", lh = 1.25 } = {}) =>
  arr(t).map((l, i) => `<text x="${x}" y="${y + i * size * lh}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${a}">${esc(l)}</text>`).join("");
const rect = (x, y, w, h, fill = "#fff", sw = 3, dash = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${LINE}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const line = (x1, y1, x2, y2, sw = 3, c = LINE) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}"/>`;
const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${LINE}" stroke-width="3" marker-end="url(#ah)"/>`;
// halo: page-coloured outline behind text so dashed guide lines never cut through letters
const halo = t => t.replace(/<text /g, '<text stroke="#FAFBFC" stroke-width="12" stroke-linejoin="round" paint-order="stroke" ');
const svg = (h, g) => `<svg class="fig" viewBox="0 0 ${W} ${h}" width="100%"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${LINE}"/></marker></defs>${g}</svg>`;

const kinds = {
  // steps: boxes [[title, detail]] top to bottom; links = text beside each arrow; solid = index of the filled box
  steps({ boxes, links = [], solid = -1 }) {
    const h = 112, gap = 76; let g = "", y = 2;
    boxes.forEach(([t, d], i) => {
      const on = i === solid;
      g += rect(2, y, W - 4, h, on ? NAVY : i === 0 ? "#fff" : TINT) + text(W / 2, y + 48, t, { size: 40, w: 600, fill: on ? "#fff" : INK }) + text(W / 2, y + 90, d, { size: 31, fill: on ? "#fff" : INK });
      if (i < boxes.length - 1) { g += arrow(W / 2, y + h, W / 2, y + h + gap - 2); if (links[i]) g += text(W / 2 + 28, y + h + 46, links[i], { size: 31, fill: NAVY, a: "start" }); }
      y += h + gap;
    });
    return svg(y - gap + 2, g);
  },
  // pieces: an input box, a process, then the pieces it becomes
  pieces({ input, inputNote, process, parts, partsNote }) {
    const n = parts.length, gap = 12, total = parts.reduce((s, p) => s + Math.max(p.length, 2) + 2, 0), avail = W - 4 - gap * (n - 1);
    let g = rect(2, 2, W - 4, 100) + text(W / 2, 66, input, { size: 40, w: 600 }) + text(W / 2, 144, inputNote, { size: 31, fill: NAVY });
    g += arrow(W / 2, 164, W / 2, 224) + rect(W / 2 - 170, 228, 340, 92, NAVY) + text(W / 2, 286, process, { size: 38, w: 600, fill: "#fff" });
    let x = 2; const y = 420;
    g += line(W / 2, 320, W / 2, 366);
    const mids = [];
    parts.forEach(p => { const w = avail * (Math.max(p.length, 2) + 2) / total; mids.push(x + w / 2); g += rect(x, y, w, 92, TINT) + text(x + w / 2, y + 58, p, { size: 36, w: 600 }); x += w + gap; });
    g += line(mids[0], 366, mids[n - 1], 366) + mids.map(m => arrow(m, 366, m, y - 2)).join("") + (partsNote ? text(W / 2, y + 138, partsNote, { size: 31, fill: NAVY }) : "");
    return svg(partsNote ? y + 152 : y + 100, g);
  },
  // segments: one bar cut into n equal parts; the first `filled` (default 1) are filled
  segments({ n, total, part, ends, height = 130, filled = 1 }) {
    const w = (W - 4) / n, y = total ? 84 : 2; let g = "";
    if (total) g += text(W / 2, 34, total, { size: 36, w: 600 }) + line(2, 62, W - 2, 62) + line(2, 50, 2, 74) + line(W - 2, 50, W - 2, 74);
    for (let i = 0; i < n; i++) g += rect(2 + i * w, y, w, height, i >= filled ? TINT : NAVY) + (w > 44 ? text(2 + i * w + w / 2, y + height / 2 + 11, i + 1, { size: 30, w: 600, fill: i >= filled ? INK : "#fff" }) : "");
    let b = y + height;
    if (part) { g += line(2 + w / 2, b, 2 + w / 2, b + 44) + line(2 + w / 2, b + 44, 90, b + 44) + text(104, b + 55, part, { size: 34, a: "start" }); b += 20 + 43 * arr(part).length + 14; }
    if (ends) { g += text(2, b + 42, ends[0], { size: 30, a: "start" }) + text(W - 2, b + 42, ends[1], { size: 30, a: "end" }); b += 54; }
    return svg(b + 4, g);
  },
  // tree: a root split into branches [[title, [lines], dashed]]
  tree({ root, rootNote, branches, flat }) {
    const n = branches.length, gap = 32, w = (W - 4 - gap * (n - 1)) / n, rows = Math.max(...branches.map(b => b[1].length)), h = 92 + rows * 46 + 20, y = 220;
    let g = rect(2, 2, W - 4, 124, NAVY) + text(W / 2, 54, root, { size: 40, w: 600, fill: "#fff" }) + text(W / 2, 98, rootNote, { size: 31, fill: "#fff" }) + line(W / 2, 126, W / 2, 170);
    const mids = branches.map((_, i) => 2 + i * (w + gap) + w / 2);
    g += line(mids[0], 170, mids[n - 1], 170);
    branches.forEach(([t, ls], i) => { const x = 2 + i * (w + gap); g += arrow(mids[i], 170, mids[i], y - 2) + rect(x, y, w, h, i || flat ? "#fff" : TINT) + text(x + 28, y + 54, t, { size: 36, w: 600, a: "start" }) + text(x + 28, y + 108, ls, { size: 32, a: "start", lh: 1.42 }); });
    return svg(y + h + 2, g);
  },
  // scale: labelled points [[value, shown, label lines, side?]] on a number line from zero; side "left"/"right" puts the label on that side of the dot
  scale({ max, step, unit, points }) {
    const x = v => 20 + v / max * (W - 40), rowH = Math.max(...points.map(p => arr(p[2]).length)) > 1 ? 144 : 112, base = points.length * rowH + 20; let g = "";
    points.forEach(([v, s, l, side], i) => {
      const y = 46 + i * rowH, right = side ? side === "left" : x(v) > W * 0.6, tx = right ? x(v) - 26 : x(v) + 26, a = right ? "end" : "start";
      g += `<line x1="${x(v)}" y1="${y + 8}" x2="${x(v)}" y2="${base}" stroke="${MID}" stroke-width="2" stroke-dasharray="6 7"/><circle cx="${x(v)}" cy="${y}" r="13" fill="${i ? "#fff" : NAVY}" stroke="${NAVY}" stroke-width="4"/>` + halo(text(tx, y + 4, s, { size: 38, w: 700, a, fill: NAVY }) + text(tx, y + 44, l, { size: 32, a }));
    });
    g += line(20, base, W - 20, base);
    for (let v = 0; v <= max; v += step) g += line(x(v), base, x(v), base + 14) + text(x(v), base + 50, v, { size: 30 });
    return svg(base + 104, g + text(W / 2, base + 94, unit, { size: 30, fill: NAVY }));
  },
};
module.exports = f => { if (!kinds[f.kind]) throw new Error(`unknown figure "${f.kind}"; use ${Object.keys(kinds).join(", ")}`); return `<figure>${kinds[f.kind](f)}${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ""}</figure>`; };
