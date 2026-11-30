import fs from "node:fs";
import path from "node:path";

// Donut Duel: one complete donut recipe for 1 kg of high-protein flour.
// Baker's proportions a pastry chef trusts: 65% hydration (550 ml milk + 2 eggs),
// 1.4% yeast, 12% sugar, 1.8% salt, 8% butter.
const recipe =
  "1kg high-protein flour, 550ml warm milk, 14g instant yeast, 120g sugar, 2 eggs, 80g soft butter, 18g salt. Mix flour, yeast, sugar, salt; add warm milk (35°C) and beaten eggs; knead 8 min until smooth. Knead in butter 2 min; rest 10 min so the strong gluten relaxes. Proof 60-75 min until doubled. Roll 1.5cm thick, cut 8cm rings, rest 15 min. Proof 30-40 min until puffy — poked dough springs back slowly. Fry at 170-175°C, 2 min a side, until deep golden, crisp outside and pillowy inside; drain on paper. Toppings: vanilla glaze — dip warm donuts (150g icing sugar, 3 tbsp milk, 1 tsp vanilla) or cinnamon sugar (100g sugar, 2 tsp cinnamon). Tips: rest strong dough so it stays tender, not chewy; don't over-proof or it drinks oil; keep oil 170-175°C so the crust crisps without soaking.";

const outDir = "/output";
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`Entry must be 1-1000 characters, got ${recipe.length}`);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
