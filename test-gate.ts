// test-gate.ts — checks the ETH Tomorrow entry against the bounty gate.
// Run: node test-gate.ts   (exit 0 only if every check passes)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "entry.txt"));
let text: string;
try {
  text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
} catch {
  console.log("FAIL  UTF-8 decodable");
  process.exit(1);
}

let failures = 0;
function check(name: string, ok: boolean, detail = ""): void {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures++;
}

check("UTF-8 decodable (read as utf8)", true);
check("1-240 chars", text.length >= 1 && text.length <= 240, `got ${text.length}`);
check("not only whitespace", text.trim().length > 0);
const terminals = text.match(/[.!?](?=\s|$)/g) ?? [];
check("exactly 1 sentence", terminals.length === 1, `got ${terminals.length}`);
check("mentions ETH", text.includes("ETH"));
check("mentions tomorrow (10 Dec)", text.includes("10 Dec"));
check("has invalidation level ($ price)", /\$\d[\d,]*(\.\d+)?/.test(text));
check("no trailing newline", !text.endsWith("\n"));

console.log(failures === 0 ? "\n8/8 checks passed" : `\n${failures} check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
