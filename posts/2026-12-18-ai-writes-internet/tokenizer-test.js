// Test run for slide 3. npm i gpt-tokenizer@4.1.2
const { encode, decode } = require("gpt-tokenizer/cjs/encoding/o200k_base");
const s = "Nobody proofreads chatbots.", t = encode(s);
console.log(s.split(" ").length, "words", t.length, "tokens", JSON.stringify(t.map(x => decode([x]))));
