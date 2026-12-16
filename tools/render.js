// Renders decks to PDF + slide PNGs. Usage: node render.js <outDir> <path/to/deck.js> [theme]
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const decks = require(path.resolve(process.argv[3] || "./deck.js"));
const out = process.argv[2] || "out";
fs.mkdirSync(out, { recursive: true });

const esc = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Theme: the third argument, or "theme" in the deck, or classic. One theme per run. See themes.js.
const themes = require("./themes.js"), figure = require("./figures.js");
const theme = process.argv[4] || Object.values(decks)[0].theme || "classic";
if (!themes[theme]) throw new Error(`unknown theme "${theme}"; use ${Object.keys(themes).join(", ")}`);
const C = themes[theme].colors;

const css = `
*{box-sizing:border-box;margin:0;padding:0}
@page{size:1080px 1350px;margin:0}
body{font-family:Inter,sans-serif;color:#1D1D1F;-webkit-font-smoothing:antialiased}
.s{width:1080px;height:1350px;background:#FFFFFF;position:relative;padding:96px 88px;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.s.cover{padding-top:200px}.s.cover .top{display:none}
.top{display:flex;justify-content:space-between;font-size:28px;font-weight:600;letter-spacing:.08em;color:#86868B;text-transform:uppercase}
.top b{color:#1D1D1F}
.main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:40px}
.label{font-size:34px;font-weight:700;color:${C.purple};letter-spacing:.02em}
.kicker{font-size:38px;color:#424245;font-weight:600}
.title{font-family:'Inter Display',Inter;font-size:92px;line-height:1.04;font-weight:700;letter-spacing:-.025em}
.sub{font-size:52px;font-weight:600;color:${C.blue}}
.big{font-family:'Inter Display',Inter;font-size:84px;line-height:1.06;font-weight:700;letter-spacing:-.02em}
.body{font-size:40px;line-height:1.4;color:#1D1D1F;max-width:860px}
.foot{display:flex;justify-content:space-between;align-items:flex-end;font-size:28px;font-weight:500;color:#3A3A3C}
.foot>span{flex-shrink:0;margin-right:40px}
.foot>div{text-align:right}
.pill{align-self:flex-start;background:#FDECEA;color:#C2331B;font-weight:700;font-size:28px;letter-spacing:.06em;padding:12px 24px;border-radius:999px;text-transform:uppercase}
.swipe{font-size:38px;font-weight:700;color:#424245;margin-top:24px}
.badge{display:inline-block;padding:10px 20px;border-radius:999px;font-weight:700;font-size:26px;letter-spacing:.04em;text-transform:uppercase}
.Documented{background:#E8F1FB;color:${C.blue}}
.Our{background:#EEE8FA;color:${C.purple}}
.src{font-size:28px;color:#3A3A3C;margin-top:12px;max-width:640px;line-height:1.25}
.tl{display:flex;flex-direction:column;gap:44px;border-left:4px solid #D2D2D7;padding-left:48px}
.tl div{position:relative}
.tl div:before{content:"";position:absolute;left:-64px;top:10px;width:28px;height:28px;border-radius:50%;background:var(--c,${C.blue})}
.tl i{display:block;font-style:normal;font-weight:800;font-size:32px;color:var(--c,${C.blue});margin-bottom:6px}
.tl span{font-size:44px;font-weight:600;line-height:1.2}
.flow{display:flex;flex-direction:column;gap:18px}
.step{border-radius:28px;padding:30px 40px;font-size:42px;font-weight:700;color:#fff}
.step small{display:block;font-size:28px;font-weight:500}
.arrow{text-align:center;font-size:40px;color:#AEAEB2;line-height:1}
.note{font-size:34px;color:#1D1D1F;font-weight:500;line-height:1.35}
pre{background:#fff;border:2px solid #E5E5EA;border-radius:28px;padding:44px;font-family:'DejaVu Sans Mono',monospace;font-size:31px;line-height:1.5;white-space:pre-wrap}
.cm{color:#5A5A5F}.bug{color:#C2331B;font-weight:700}.fix{color:#1F7A3A;font-weight:700}
ul{list-style:none;display:flex;flex-direction:column;gap:40px}
li{font-size:44px;font-weight:600;line-height:1.25;padding-left:64px;position:relative}
li:before{content:"✓";position:absolute;left:0;color:${C.green};font-weight:800}
.wk{display:flex;align-items:center;justify-content:space-between;gap:20px}
.av{width:200px;height:200px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#fff}
.box{flex:1;height:240px;border-radius:36px;border:4px dashed ${C.purple};display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:700;color:${C.purple};background:#F5F1FD}
.card{background:#fff;border:2px solid #E5E5EA;border-radius:40px;padding:64px;display:flex;flex-direction:column;gap:44px;box-shadow:0 20px 60px rgba(0,0,0,.06)}
.rows{display:flex;flex-direction:column;gap:22px}.row{display:flex;align-items:center;gap:28px;padding:28px 36px;border-radius:28px;background:#fff;border:2px solid #E5E5EA;font-size:46px;font-weight:600;line-height:1.15}.row .n{width:68px;height:68px;border-radius:50%;color:#fff;font-size:34px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}.map{display:flex;gap:14px;flex-wrap:wrap}.map span{background:#F2F2F7;border-radius:999px;padding:14px 26px;font-size:30px;font-weight:600;color:#424245}.box small{display:block;font-size:28px;font-weight:500;margin-top:8px;text-align:center}.chain{display:flex;align-items:center;gap:12px}.ch{color:#fff;font-weight:700;font-size:30px;padding:14px 22px;border-radius:999px}.chain .ar{font-size:30px;color:#AEAEB2}
.q{font-size:38px;line-height:1.35;color:${C.blue};font-weight:600}
.next{font-size:30px;font-weight:700;color:${C.green};text-transform:uppercase;letter-spacing:.06em}
.def{border:4px solid #0057D9;border-radius:28px;padding:24px 32px;font-size:36px;line-height:1.35;background:#F3F8FE}.def b{color:#0057D9}.learn{display:flex;flex-direction:column;gap:18px}.learn i{font-style:normal;font-weight:800;font-size:28px;color:#86868B;text-transform:uppercase;letter-spacing:.06em}.learn p{font-size:34px;line-height:1.3}
.s.tight .main{gap:26px;padding:40px 0}.s.tight .step{padding:20px 36px;font-size:38px}.s.tight .arrow{font-size:30px}.s.tight .big{font-size:68px}.s.tight .row{padding:20px 32px;font-size:40px}.s.tight .rows{gap:16px}.s.tight .card{padding:44px;gap:28px}.s.tight .card .big{font-size:56px!important}.s.tight .ch{white-space:nowrap;font-size:28px}
.chips{display:flex;gap:14px;flex-wrap:wrap}.chips .ch{font-size:34px;padding:16px 28px}
.pth{display:flex;flex-direction:column;gap:12px}.node{border-radius:28px;padding:26px 36px;font-size:46px;font-weight:800;color:#fff}.node small{display:block;font-size:30px;font-weight:500}.pth .lbl{font-size:32px;font-weight:700;color:#3A3A3C;text-align:center}
.fan{display:flex;flex-direction:column;gap:16px;border-left:8px solid #AEAEB2;margin-left:70px;padding-left:40px;margin-top:6px}.br{position:relative;border-radius:28px;padding:20px 32px;background:#fff;border:6px solid var(--c)}.br:before{content:"";position:absolute;left:-46px;top:50%;width:40px;height:8px;background:#AEAEB2;transform:translateY(-50%)}.br b{display:block;font-size:42px;color:var(--c)}.br small{display:block;font-size:30px;color:#1D1D1F;font-weight:500}
.tg{display:flex;flex-direction:column;gap:28px}.tcard{display:flex;gap:32px;align-items:flex-start;background:#fff;border:6px solid #D2D2D7;border-radius:32px;padding:36px}.tcard b{font-size:44px;display:block;margin-bottom:10px}.tcard p{font-size:32px;line-height:1.3;margin-top:8px;font-weight:600}.gd{color:#1F7A3A}.bd{color:#C2331B}
.sw{width:150px;height:80px;border-radius:999px;background:#8E8E93;position:relative;flex:none;margin-top:4px}.sw:after{content:"";position:absolute;top:8px;left:8px;width:64px;height:64px;border-radius:50%;background:#fff}
.sp{display:flex;gap:24px}.col{flex:1;border:6px solid var(--c);border-radius:32px;padding:28px;background:#fff;display:flex;flex-direction:column;gap:16px}.col i{font-style:normal;font-weight:800;font-size:32px;color:var(--c);text-transform:uppercase}.col h3{font-size:38px;line-height:1.15}.bub{border-radius:24px;padding:14px 22px;font-size:32px;font-weight:700;color:#fff}.col p{font-size:32px;font-weight:700;line-height:1.25}
.term{background:#15171C;border-radius:28px;overflow:hidden}.term .bar{display:flex;align-items:center;gap:14px;padding:24px 32px;background:#23262E;color:#C9CDD6;font-size:28px;font-weight:600}.term .bar i{width:22px;height:22px;border-radius:50%;background:#5B606B}.term .bar span{margin-left:14px}.term pre{background:none;border:0;border-radius:0;padding:36px 40px;color:#F2F4F8;font-size:32px;line-height:1.5;overflow-wrap:anywhere}.term .cmd{color:#7FB5FF;font-weight:700}.term .ok{color:#7BD88F}.term .err{color:#FF8A7A}.term .dim{color:#A3A9B5}
.seq{display:block;width:100%;height:auto}
.read h2{font-family:'Inter Display',Inter;font-size:68px;line-height:1.08;font-weight:700;letter-spacing:-.02em;margin-bottom:40px}.read p{font-size:40px;line-height:1.42;margin-bottom:28px;max-width:900px}.read p:last-child{margin-bottom:0}.read p b{color:#0057D9}
.toks{display:flex;flex-wrap:wrap;gap:10px}.toks span{font-size:38px;font-weight:700;padding:14px 16px;border-radius:16px;white-space:pre;background:var(--c);color:#fff}
.bars{display:flex;flex-direction:column;gap:34px}.bars .r b{display:flex;justify-content:space-between;gap:24px;font-size:36px;font-weight:600;margin-bottom:12px}.bars .r b i{font-style:normal;font-weight:800;white-space:nowrap;color:var(--c)}.bars .t{height:44px;border-radius:14px;background:#F0F0F3}.bars .f{height:44px;border-radius:14px;background:var(--c)}
.tab{width:100%;border-collapse:collapse;font-size:38px}.tab td{padding:22px 0;border-bottom:2px solid #D5D9DF}.tab td:last-child{text-align:right;font-weight:700;white-space:nowrap}.ask{font-size:42px;line-height:1.35;font-weight:600}.byline{font-size:32px}.fig{display:block;height:auto;font-family:inherit}figcaption{font-size:30px;line-height:1.35;margin-top:24px}
` + themes[theme].css();

function badge(sl) {
  if (!sl.badge) return sl.src ? `<div class="src">${esc(sl.src)}</div>` : "";
  const cls = sl.badge === "Documented" ? "Documented" : "Our";
  return `<div><span class="badge ${cls}">${sl.badge}</span>${sl.src ? `<div class="src">${esc(sl.src)}</div>` : ""}</div>`;
}
function hl(code) {
  return esc(code).split("\n").map(l => { const t = l.trim(); if (!t.startsWith("//")) return l; const k = t.startsWith("// BUG") ? "bug" : t.startsWith("// FIX") ? "fix" : "cm"; return `<span class="${k}">${l}</span>`; }).join("\n");
}

// Terminal: lines are strings or [text, kind]; kind = cmd | ok | err | dim.
function term(sl) {
  const kinds = ["cmd", "ok", "err", "dim"];
  const body = sl.lines.map(l => { const [t, k] = Array.isArray(l) ? l : [l]; if (k && !kinds.includes(k)) throw new Error(`terminal: unknown kind "${k}"`); return `<span class="${k || ""}">${k === "cmd" ? "$ " : ""}${esc(t)}</span>`; }).join("\n");
  return `<div class="label">${esc(sl.label)}</div><div class="term"><div class="bar"><i></i><i></i><i></i><span>${esc(sl.title || "Terminal")}</span></div><pre>${body}</pre></div>${sl.note ? `<div class="note">${esc(sl.note)}</div>` : ""}`;
}
// Sequence: actors [[name, color]] (2-3), messages [[from, to, text, color, dashed]].
function seq(sl) {
  const W = 904, n = sl.actors.length, top = 100, gap = 118, H = top + sl.messages.length * gap + 30;
  if (n < 2 || n > 3 || sl.messages.length > 6) throw new Error("sequence: use 2-3 actors and at most 6 messages");
  const bw = n === 2 ? 300 : 250, x = i => bw / 2 + i * (W - bw) / (n - 1);
  const ids = [...new Set(sl.messages.map(m => m[3] || "blue"))];
  let g = `<defs>${ids.map(c => `<marker id="a${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C[c]}"/></marker>`).join("")}</defs>`;
  sl.actors.forEach(([t, c], i) => { g += `<line x1="${x(i)}" y1="76" x2="${x(i)}" y2="${H}" stroke="#C7C7CC" stroke-width="4"/><rect x="${x(i) - bw / 2}" y="0" width="${bw}" height="76" rx="20" fill="${C[c]}"/><text x="${x(i)}" y="50" text-anchor="middle" font-size="34" font-weight="700" fill="#fff">${esc(t)}</text>`; });
  sl.messages.forEach(([f, t, txt, c = "blue", dash], k) => {
    if (f === t || !sl.actors[f] || !sl.actors[t]) throw new Error("sequence: from/to must be two different actor numbers");
    const y = top + k * gap + 74, d = t > f ? 1 : -1, mid = (x(f) + x(t)) / 2;
    g += `<text class="msg" x="${mid}" y="${y - 18}" text-anchor="middle" font-size="31" font-weight="600" fill="#1D1D1F" stroke="#fff" stroke-width="12" paint-order="stroke">${esc(txt)}</text><line x1="${x(f) + 4 * d}" y1="${y}" x2="${x(t) - 6 * d}" y2="${y}" stroke="${C[c]}" stroke-width="6"${dash ? ' stroke-dasharray="14 10"' : ""} marker-end="url(#a${c})"/>`;
  });
  return `<div class="label">${esc(sl.label)}</div><svg class="seq" viewBox="0 0 ${W} ${H}" font-family="Inter,sans-serif">${g}</svg>${sl.note ? `<div class="note">${esc(sl.note)}</div>` : ""}`;
}

// Read: a short blog page. **word** in a paragraph makes it bold. Optional tokens: real tokenizer pieces.
function read(sl) {
  const para = t => `<p>${esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>`, pal = ["blue", "purple", "green", "orange"];
  const toks = sl.tokens ? `<div class="toks">${sl.tokens.map((t, i) => `<span style="--c:${C[pal[i % 4]]}">${esc(t)}</span>`).join("")}</div>` : "";
  return `${sl.label ? `<div class="label">${esc(sl.label)}</div>` : ""}<div class="read"><h2>${esc(sl.head)}</h2>${sl.paras.map(para).join("")}</div>${toks}${sl.fig ? figure(sl.fig) : ""}${sl.table ? `<table class="tab">${sl.table.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table>` : ""}${sl.after ? `<div class="read">${sl.after.map(para).join("")}</div>` : ""}${sl.ask ? `<div class="ask">${esc(sl.ask)}</div>` : ""}${sl.note ? `<div class="note">${esc(sl.note)}</div>` : ""}`;
}
// Bars: items [[name, value, shown text, color]], drawn to scale from zero.
function bars(sl) {
  const max = Math.max(...sl.items.map(x => x[1]));
  return `<div class="label">${esc(sl.label)}</div>${sl.head ? `<div class="big" style="font-size:64px">${esc(sl.head)}</div>` : ""}<div class="bars">${sl.items.map(([n, v, t, c]) => `<div class="r" style="--c:${C[c]}"><b><span>${esc(n)}</span><i>${esc(t)}</i></b><div class="t"><div class="f" style="width:${(v / max * 100).toFixed(2)}%"></div></div></div>`).join("")}</div>${sl.note ? `<div class="note">${esc(sl.note)}</div>` : ""}`;
}

function slide(num, sl, i, n) {
  let m = "";
  switch (sl.type) {
    case "hook": m = `${sl.pill ? `<div class="pill">${esc(sl.pill)}</div>` : ""}${sl.kicker ? `<div class="kicker">${esc(sl.kicker)}</div>` : ""}<div class="title">${esc(sl.title)}</div><div class="sub">${esc(sl.sub)}</div>${sl.fig ? figure(sl.fig) : ""}${sl.byline ? `<div class="byline">${esc(sl.byline)}</div>` : `<div class="swipe">${esc(sl.swipe || "Swipe →")}</div>`}`; break;
    case "big": m = `<div class="label">${esc(sl.label)}</div><div class="big">${esc(sl.big)}</div><div class="body">${esc(sl.body)}</div>${sl.chips ? `<div class="chips">${sl.chips.map(([t, c]) => `<span class="ch" style="background:${C[c]}">${esc(t)}</span>`).join("")}</div>` : ""}`; break;
    case "timeline": m = `<div class="label">${esc(sl.label)}</div><div class="tl">${sl.items.map(([d, t, c]) => `<div${c ? ` style="--c:${C[c]}"` : ""}><i>${esc(d)}</i><span>${esc(t)}</span></div>`).join("")}</div>`; break;
    case "worker": m = `<div class="label">${esc(sl.label)}</div><div class="big">${esc(sl.big)}</div>
      <div class="wk"><div class="av" style="background:${C.blue}">${esc(sl.a || "Visitor 1")}</div><div class="arrow">→</div><div class="box"><div>Worker<small>${esc(sl.boxsub || "handles every request")}</small></div></div><div class="arrow">→</div><div class="av" style="background:${C.green}">${esc(sl.b || "Visitor 2")}</div></div>
      <div class="body">${esc(sl.body)}</div>`; break;
    case "analogy": m = `<div class="label">${esc(sl.label)}</div><div class="big">${esc(sl.big)}</div><div class="rows">${sl.rows.map(([t, c], k) => `<div class="row"><span class="n" style="background:${C[c]}">${k + 1}</span>${esc(t)}</div>`).join("")}</div><div class="map">${sl.map.map(t => `<span>${esc(t)}</span>`).join("")}</div>`; break;
    case "flow": m = `<div class="label">${esc(sl.label)}</div><div class="flow">${sl.steps.map(([t, s, c], k) => `${k ? '<div class="arrow">↓</div>' : ""}<div class="step" style="background:${C[c]}">${esc(t)}${s ? `<small>${esc(s)}</small>` : ""}</div>`).join("")}</div>${sl.concept ? `<div class="def"><b>${esc(sl.concept[0])}:</b> ${esc(sl.concept[1])}</div>` : ""}${sl.note ? `<div class="note">${esc(sl.note)}</div>` : ""}`; break;
    case "code": m = `<div class="label">${esc(sl.label)}</div><pre>${hl(sl.code)}</pre><div class="body">${esc(sl.body)}</div>`; break;
    case "paths": m = `<div class="label">${esc(sl.label)}</div><div class="pth"><div class="node" style="background:${C[sl.source[2]]}">${esc(sl.source[0])}<small>${esc(sl.source[1])}</small></div><div class="lbl">↓ ${esc(sl.arrow)}</div><div class="node" style="background:${C[sl.center[2]]}">${esc(sl.center[0])}<small>${esc(sl.center[1])}</small></div><div class="fan">${sl.branches.map(([t, u, c]) => `<div class="br" style="--c:${C[c]}"><b>${esc(t)}</b><small>${esc(u)}</small></div>`).join("")}</div></div><div class="note">${esc(sl.note)}</div>`; break;
    case "toggles": m = `<div class="label">${esc(sl.label)}</div><div class="tg">${sl.items.map(([name, c, good, bad]) => `<div class="tcard"><div class="sw off" style="--c:${C[c]}"></div><div><b>${esc(name)}</b><p class="gd">✓ ${esc(good)}</p><p class="bd">✗ ${esc(bad)}</p></div></div>`).join("")}</div><div class="note">${esc(sl.note)}</div>`; break;
    case "split": m = `<div class="label">${esc(sl.label)}</div><div class="sp">${sl.cols.map(c => `<div class="col" style="--c:${C[c.color]}"><i>${esc(c.day)}</i><h3>${esc(c.head)}</h3>${c.bubbles.map(b => `<div class="bub" style="background:${C[c.bcolor]}">${esc(b)}</div>`).join("")}${c.lines.map(([t, k]) => `<p class="${k}">${k === "gd" ? "✓" : "✗"} ${esc(t)}</p>`).join("")}</div>`).join("")}</div><div class="note">${esc(sl.note)}</div>`; break;
    case "read": m = read(sl); break;
    case "bars": m = bars(sl); break;
    case "terminal": m = term(sl); break;
    case "sequence": m = seq(sl); break;
    case "list": m = `<div class="label">${esc(sl.label)}</div><ul>${sl.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`; break;
    case "card": m = `<div class="label">${esc(sl.label || "Decoder card")}</div><div class="card"><div class="big" style="font-size:66px">${esc(sl.big)}</div>${sl.chain ? `<div class="chain">${sl.chain.map(([t, c], k) => `${k ? '<span class="ar">→</span>' : ""}<span class="ch" style="background:${C[c]}">${esc(t)}</span>`).join("")}</div>` : ""}${sl.learned ? `<div class="learn"><i>What you learned</i>${sl.learned.map(([t, d]) => `<p><b>${esc(t)}:</b> ${esc(d)}</p>`).join("")}</div>` : ""}<div class="q">${esc(sl.question)}</div><div class="next">${esc(sl.next)} →</div></div>`; break;
  }
  return `<section class="s${i === 0 ? " cover" : ""}${i === n - 1 ? " last" : ""}${sl.tight ? " tight" : ""}"><div class="top"><span><b>Decoded</b> #${num}</span><span>${i + 1} / ${n}</span></div>
  <div class="main">${m}</div>
  <div class="foot"><span>Subhadeep Ghorai</span>${badge(sl)}</div></section>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [name, d] of Object.entries(decks)) {
    const html = `<!doctype html><meta charset="utf-8"><style>${css}</style>${d.slides.map((s, i) => slide(d.num, s, i, d.slides.length)).join("")}`;
    fs.writeFileSync(path.join(out, `${name}.html`), html);
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(out, `${name}.pdf`), width: "1080px", height: "1350px", printBackground: true });
    const bad = await page.$$eval("section", ss => ss.flatMap((s, i) => { const r = s.getBoundingClientRect(), m = s.querySelector(".main"), out = []; const f = s.querySelector(".foot").getBoundingClientRect(); if (m.scrollHeight > m.clientHeight + 2 || f.bottom > r.bottom - 60) out.push(`slide ${i + 1}: content too tall`); for (const e of m.querySelectorAll("*")) { const b = e.getBoundingClientRect(); if (b.width && (b.right > r.right - 40 || b.left < r.left + 40)) { out.push(`slide ${i + 1}: content too wide`); break; } } return out; }));
    if (bad.length) console.warn("CHECK LAYOUT\n" + bad.join("\n"));
    const secs = await page.$$("section");
    for (let i = 0; i < secs.length; i++) await secs[i].screenshot({ path: path.join(out, `${name}-${i + 1}.png`) });
    console.log("rendered", name, secs.length, "slides");
  }
  await browser.close();
})();
