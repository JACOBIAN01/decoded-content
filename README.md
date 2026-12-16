# Decoded: content workspace

Produces and hosts the PDF carousels for the *Decoded* LinkedIn series. The repo is public only so that Buffer can fetch the files through jsDelivr. No caption, slide or comment links to it, and no private notes or metrics go in it.

Rules, plans, topics and results live in the claude.ai Project "LinkedIn Agent": `decoded/rules.md`, `decoded/state.md`, `decoded/archive.md`, `decoded/results.md`. If anything here differs from `rules.md`, `rules.md` wins.

## Layout
- `posts/<YYYY-MM-DD>-<slug>/`: one folder per post, named for its posting day. Holds `research.md`, `post.md`, `deck.js`, `meta.json`, `decoded-NN.pdf` and `decoded-NN-cover.png`. Posts with a test run also keep the script and raw output.
- `reserve/<slug>/`: finished, reviewed decks without a number.
- `weeks/`: the first two weeks, in the old format. History only.
- `tools/render.js`: turns a `deck.js` into PNGs and a PDF.

## Render
Needs Node 18+ and Playwright (Chromium).
```
NODE_PATH=$(npm root -g) node tools/render.js <outDir> <path/to/deck.js>
```
The renderer prints `CHECK LAYOUT` when content is too tall or too wide. Fix those slides, then look at every PNG: it can't catch everything.

## Style
Every post since #20 uses the **journal** theme: a formal article in one color (navy), one numbered figure a page. Put `theme: "journal"` in the deck. Copy `posts/2026-12-18-ai-writes-internet/deck.js`. The default theme, `classic`, exists only so that old decks still render.

| Slide | Fields |
|---|---|
| `hook` (cover) | title, sub, fig, byline |
| `read` (every other page) | head, paras, fig, table, after, ask, src |

Figures (`fig: { kind, ..., cap }`, drawn by `tools/figures.js`):

| Kind | Fields | Shows |
|---|---|---|
| `steps` | boxes `[[title, detail]]`, links `[text]`, solid (index of the filled box) | A process or a sum, up to 3 boxes |
| `pieces` | input, inputNote, process, parts, partsNote | One thing split into parts |
| `segments` | n, total, part `[lines]`, ends `[left, right]`, height | A whole cut into equal parts, to scale |
| `tree` | root, rootNote, branches `[[title, [lines]]]` | Categories, 2 branches (3 if the words are short) |
| `scale` | max, step, unit, points `[[value, shown, label]]` | Values on a number line from zero |

Text inside figures doesn't wrap: pass an array of lines, then check the PNG. A new kind may be added if a story needs one; keep it to the same navy, tint, line weight and type sizes.

## Old slide types (classic theme only)
| Type | Fields | Note |
|---|---|---|
| `hook` | pill, kicker, title, sub | Slide 1. Header is hidden; top 200 px stays empty |
| `big` | label, big, body, chips | |
| `timeline` | label, items `[[heading, text, color]]` | Also good for "known / not known" |
| `flow` | label, steps `[[title, sub, color]]`, concept `[term, definition]`, note | |
| `read` | label, head, paras `[text]`, tokens `[pieces]`, note | The main mini-blog slide. `**word**` makes a word bold blue. `tokens` is for real tokenizer output only |
| `bars` | label, head, items `[[name, value, shown text, color]]`, note | Numbers drawn to scale from zero |
| `list` | label, items | Draws a green tick on every item: positives only |
| `code` | label, code, body | Short code |
| `terminal` | label, title, lines `[text or [text, kind]]`, note | Real output only. Kinds: `cmd`, `ok`, `err`, `dim`. Up to about 12 short lines |
| `sequence` | label, actors `[[name, color]]`, messages `[[from, to, text, color, dashed]]`, note | Who sends what to whom. 2 or 3 actors, numbered from 0; up to 6 short messages |
| `paths` | label, source, arrow, center, branches, note | |
| `toggles` | label, items `[[name, color, good, bad]]`, note | |
| `split` | label, cols, note | Side-by-side comparison |
| `worker` | label, big, a, b, boxsub, body | |
| `card` | label, big, chain, learned `[[term, definition]]`, question, next | Last slide. Use `tight: true` |

Any slide can add `badge` ("Documented", "Our build" or "Test run"), `src`, and `tight: true` when content is tall. Colors: blue, purple, green, red, orange. `analogy` exists only for old decks.

## Publish
Commit the PDF and cover, push, then use links pinned to that commit:
`https://cdn.jsdelivr.net/gh/JACOBIAN01/decoded-content@<commit>/posts/<folder>/<file>`

LinkedIn covers the top of page 1 with the document title, so keep the title to 20 characters or fewer. Buffer's free plan holds 10 scheduled posts and can't set a first comment.
