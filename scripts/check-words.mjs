/* Wording rules from the brief, tested on the built pages (run `npm run build` first).
   1. No medicine names anywhere, including the example screens, and no "injections", "jabs" or "pens".
   2. The drug class name "GLP-1" appears only on /prescribing-workflows/, never in its header or footer.
   3. No weight loss results, promises, discounts or before-and-after, and no unkind words about people. */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const root = join(process.cwd(), ".next", "server", "app");
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) files.push(p); } })(root);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<(?:img|meta)[^>]*?(?:alt|content)="([^"]*)"[^>]*>/g, " $1 ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, " ");
const CLASS = /GLP-?\s?1/i;
const MEDICINES = /wegovy|ozempic|rybelsus|mounjaro|saxenda|victoza|zepbound|semaglutide|tirzepatide|liraglutide|orlistat|xenical|\balli\b|mysimba|naltrexone|bupropion|exenatide|dulaglutide|\binject|\bjabs?\b|\bskinny\b|\b(injection|insulin|weight loss) pens?\b/i;
const BANNED = /before[ -]and[ -]after|\bfat\b|obese (patients?|people)|battle with|struggl\w+ with (their |your )?weight|\bslim|\blose weight|\blost \d|\bshed\b|\bdiet(ing)?\b|dream (body|weight)|transform|miracle|guarantee|\bdiscount|\bcure\b|life-?changing|clinically proven|weight loss (results?|success|journey)|\d+% (off|weight)/i;
let bad = 0;
const hit = (f, rule, t) => { const m = t.match(rule); if (m) { bad++; console.error(`${f}: "${t.slice(Math.max(0, m.index - 40), m.index + 50).trim()}"`); } };
for (const p of files) {
  const f = relative(root, p), h = readFileSync(p, "utf8"), all = text(h);
  const header = text((h.match(/<header[\s\S]*?<\/header>/g) || []).join(" ")), footer = text((h.match(/<footer[\s\S]*?<\/footer>/g) || []).join(" "));
  // The page's own data (scripts) counts too, except on the one page allowed to use the name
  if (!f.startsWith("prescribing-workflows")) hit(f, CLASS, h);
  hit(f + " header", CLASS, header); hit(f + " footer", CLASS, footer);
  hit(f, BANNED, all); hit(f, MEDICINES, all);
}
console.log(`${files.length} pages checked, ${bad} problem${bad === 1 ? "" : "s"}.`);
process.exit(bad ? 1 : 0);
