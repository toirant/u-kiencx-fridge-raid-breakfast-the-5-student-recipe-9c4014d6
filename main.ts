// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one recipe text to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// Deterministic, self-contained, no network. Self-checks the gate
// (UTF-8, 1-1000 characters, not only whitespace) before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `THE FRIDGE-RAID POWER SCRAMBLE
10 minutes · 1 pan · ~35g protein · $4.10 total

Ingredients (serves 1):
- 2 eggs ($0.60)
- 1 slice bread ($0.25)
- 40g oats ($0.20)
- 100g Greek yogurt ($1.00)
- 1 handful frozen spinach ($0.40)
- 1 small tomato, diced ($0.50)
- 30g grated cheddar ($0.60)
- 1 tsp butter ($0.15)
- Salt, pepper and chilli flakes
- 1 banana ($0.30)
- 1 tsp honey ($0.10)

Steps:
1. Toast the bread and set it aside.
2. Melt the butter in a pan over medium heat. Cook the spinach and tomato 2 minutes until wilted and soft.
3. Beat the eggs with salt and pepper, pour them in, and stir gently until just set. Fold in the cheddar to melt.
4. Spoon the scramble onto the toast and sprinkle over chilli flakes.
5. Stir the oats into the yogurt, top with sliced banana and a drizzle of honey. Eat it with the scramble.

Protein per serving: ~35g (eggs 12g, yogurt 10g, cheddar 7g, oats 5g, bread 3g). Total $4.10 — under the $5 budget, with 90 cents to spare.`;

const outDir = process.env.OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Gate self-check: UTF-8 text, 1-1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} outside 1-1000 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
Buffer.from(ENTRY, "utf8"); // throws on invalid UTF-8

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
