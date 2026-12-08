// eth-tomorrow v1 — writes the FINAL LOCK ETH call for tomorrow to /output/entry.txt.
// The call text lives in entry.txt next to this file and is copied byte-for-byte;
// this program never invents, edits, or re-derives the text at run time.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");
const outputPath = "/output/entry.txt";

const text = readFileSync(sourcePath, "utf8");

if (text.length < 1 || text.length > 240) {
  throw new Error(`entry length ${text.length} outside gate 1-240 chars`);
}
if (!text.trim()) {
  throw new Error("entry is only whitespace");
}
// Sentence count: a terminal mark is . ! or ? followed by whitespace or
// end of string — a decimal point inside "$1,464.40" is NOT a sentence end.
const terminals = text.match(/[.!?](?=\s|$)/g) ?? [];
if (terminals.length < 1 || terminals.length > 2) {
  throw new Error(`entry has ${terminals.length} sentences, gate allows 1-2`);
}
if (text.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}
const byteLen = Buffer.byteLength(text, "utf8");
if (byteLen > 240) {
  throw new Error(`entry is ${byteLen} bytes, gate allows at most 240 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, text, "utf8");
console.log(`wrote ${text.length} chars to ${outputPath}`);
