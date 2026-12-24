// Checks that the Job Search Ledger page's script parses, so a bad edit
// can't blank the page. Run: node scripts/check-ledger.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../ledger/index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!scripts.length) throw new Error("ledger/index.html has no inline <script>");
scripts.forEach((src, i) => new vm.Script(src, { filename: `ledger-script-${i + 1}.js` }));
for (const fn of ["renderInsights", "patternsCard", "seenCard", "showApp", "saveApp"]) {
  if (!new RegExp(`function ${fn}\\(`).test(html)) throw new Error(`missing function ${fn}`);
}
console.log(`ledger OK: ${scripts.length} script(s), ${Math.round(html.length / 1024)} KB`);
