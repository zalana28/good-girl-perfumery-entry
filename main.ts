// Good Girl, Inspired — a kitchen perfumery recipe.
// Writes one short DIY recipe (<=1000 chars) to $OUTPUT_DIR/entry.txt.
// Stdlib only; no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Good Girl, Inspired — 20g eau de parfum (15% scent)
Use cosmetic-grade oils/absolutes only, a 0.01g scale, clean glass beaker + amber spray bottle.
Top: sweet almond fragrance oil (never bitter-almond oil) 0.30g, coffee absolute 0.25g
Heart: tuberose oil 0.50g, jasmine sambac absolute 0.35g
Base: tonka bean absolute 0.50g, cacao absolute 0.40g, vanilla oil 0.70g
Carrier: perfumer's alcohol (95%) 17.00g
1) Weigh base, then heart, then top notes into beaker; swirl 1 min.
2) Add alcohol slowly, swirl until clear. Funnel into bottle, label + date.
3) Macerate/cure 14-21 days in a cool dark cupboard; shake gently daily for week 1, then rest. Test on a paper blotter, not skin, while curing.
Safety: patch-test 1 spray on inner elbow; wait 24h and stop if red/itchy. Never ingest; keep from eyes, broken skin, children, pets and flames (alcohol is flammable).`;

if (recipe.length > 1000) {
  throw new Error(`recipe too long: ${recipe.length} chars (max 1000)`);
}
if (recipe.trim().length === 0) {
  throw new Error("recipe is empty");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} chars to ${join(outDir, "entry.txt")}`);
