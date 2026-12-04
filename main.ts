// One Emoji for Your Wallet Today — make.fun entry.
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt: nothing else.
// The wallet today: money with wings — it flew away. 💸
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "💸";

// Gate guard (mirrors RULES.txt): the file must be UTF-8 text of 1–280
// characters, not only whitespace, and exactly one single emoji — nothing
// else. Refuse to write anything that fails the gate instead of shipping it.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY)];
if (graphemes.length !== 1) throw new Error(`entry must be exactly one emoji, got ${graphemes.length} graphemes`);
if (ENTRY.length < 1 || ENTRY.length > 280) throw new Error(`entry length ${ENTRY.length} outside 1–280`);
if (!/\S/.test(ENTRY)) throw new Error("entry must not be only whitespace");
if (/\p{Extended_Pictographic}/u.test(ENTRY) === false) throw new Error("entry must be an emoji");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
