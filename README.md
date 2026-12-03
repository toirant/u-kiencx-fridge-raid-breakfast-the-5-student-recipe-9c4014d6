# Fridge Raid Breakfast: The $5 Student Recipe Contest

[![make.fun](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/toirant/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/toirant/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

Entry for the make.fun bounty [u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6): a 10-minute, high-protein breakfast a student can cook from a basic fridge, for $4.10.

## The entry

```text
THE FRIDGE-RAID POWER SCRAMBLE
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

Protein per serving: ~35g (eggs 12g, yogurt 10g, cheddar 7g, oats 5g, bread 3g). Total $4.10 — under the $5 budget, with 90 cents to spare.
```

## How it works

`main.ts` is a deterministic Node program (Node 22+, no dependencies, no network). It holds the recipe text, self-checks the bounty gate — UTF-8, 1 to 1000 characters, not only whitespace — then writes it to `$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the output directory if needed.

Run it locally:

```sh
OUTPUT_DIR=/tmp/fridge-test-out node main.ts
cat /tmp/fridge-test-out/entry.txt
```

Local validation: entry.txt is 968 characters (973 bytes), within the 1–1000 gate — PASS.
