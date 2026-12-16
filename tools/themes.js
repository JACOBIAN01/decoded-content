// Visual themes for render.js. A theme sets the five named colors and adds CSS on top of the base.
// Fonts are open licensed (SIL OFL) and embedded, so every machine renders the same PDF.
const fs = require("fs"), path = require("path");
const face = (family, file, weight, extra = "") => `@font-face{font-family:'${family}';src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, "fonts", file)).toString("base64")}) format('woff2');font-weight:${weight};${extra}}`;
const heads = ".title,.big,.read h2";
const plain = ".pill,.badge,.next,.learn i,.top,.col i{text-transform:none;letter-spacing:0}";

module.exports = {
  // Old decks only.
  classic: { colors: { blue: "#0057D9", purple: "#6A3FC6", green: "#1F7A3A", red: "#C2331B", orange: "#C75B00" }, css: () => "" },

  // THE STANDARD since #20: formal article. Off-white page, ink text, navy only, serif throughout. Use `hook` and `read` slides with `fig`.
  journal: {
    colors: { blue: "#1F3A5F", purple: "#1F3A5F", green: "#2F5D50", red: "#8C2F2B", orange: "#7A4E1D" },
    css: () => `${face("Source Serif V", "source-serif-4-latin-opsz-normal.woff2", "200 900")}${plain}
body{font-family:'Source Serif V',Georgia,serif;color:#1C2430}.s{background:#FAFBFC;padding:92px 104px}
${heads}{font-family:'Source Serif V';font-weight:600;letter-spacing:-.015em;color:#14213A}
.title{font-size:98px;line-height:1.08;text-wrap:balance}.sub{font-size:46px;line-height:1.38;font-weight:400;color:#1C2430}
.top{font-size:28px;font-weight:400;color:#5A6472;padding-bottom:24px;border-bottom:2px solid #D5D9DF}.top b{font-weight:600;color:#14213A}
.main{justify-content:flex-start;padding-top:60px;gap:44px}.s.cover .main{justify-content:center;padding-top:0;gap:48px}
.read h2{font-size:64px;margin-bottom:34px}.read p{font-size:40px;line-height:1.45;margin-bottom:26px;max-width:none}.read p b{color:inherit;font-weight:700}
.tab{font-size:40px}.tab td:last-child{color:#1F3A5F}.ask{color:#1F3A5F;font-size:46px}
.byline,.foot,.src{font-size:28px;font-weight:400;color:#5A6472}.s.cover .foot{visibility:hidden}.byline{font-size:34px}figcaption{color:#5A6472;font-style:normal}`,
  },
};
