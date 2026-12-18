// Exports tokens/tokens.json to src/app/tokens.css (CSS variables for both modes).
import { readFileSync, writeFileSync } from "node:fs";
const t = JSON.parse(readFileSync(new URL("../tokens/tokens.json", import.meta.url)));
const v = (k) => (t.color[k] ? t.color[k].value : k);
const lines = ["/* Generated from tokens/tokens.json by build/build_tokens.mjs. Do not edit. */", ":root {"];
for (const [k, o] of Object.entries(t.color)) lines.push(`  --qq-${k}: ${o.value};`);
for (const [k, o] of Object.entries(t.font)) lines.push(`  --qq-font-${k}: ${o.value};`);
for (const [k, o] of Object.entries(t.radius)) lines.push(`  --qq-radius-${k}: ${o.value};`);
for (const [k, o] of Object.entries(t.space)) lines.push(`  --qq-space-${k}: ${o.value};`);
for (const [k, o] of Object.entries(t.motion)) lines.push(`  --qq-motion-${k}: ${o.value};`);
lines.push("}");
for (const [mode, m] of Object.entries(t.modes)) {
  const sel = mode === "dark" ? ':root, [data-mode="dark"]' : '[data-mode="light"]';
  lines.push(`${sel} {`);
  for (const [role, ref] of Object.entries(m)) lines.push(`  --qq-${role}: ${v(ref)};`);
  lines.push("}");
}
lines.push('@media (prefers-color-scheme: light) { :root:not([data-mode="dark"]) {');
for (const [role, ref] of Object.entries(t.modes.light)) lines.push(`  --qq-${role}: ${v(ref)};`);
lines.push("} }");
lines.push("@media (prefers-reduced-motion: reduce) { :root { --qq-motion-fast: 0ms; --qq-motion-base: 0ms; --qq-motion-slow: 0ms; } }");
writeFileSync(new URL("../src/app/tokens.css", import.meta.url), lines.join("\n") + "\n");
const pending = Object.entries(t.color).filter(([, o]) => o.status === "supply").map(([k]) => k);
console.log(`tokens.css written${pending.length ? ` · placeholders to supply: ${pending.join(", ")}` : ""}`);
