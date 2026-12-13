// Coco Mademoiselle inspired-by home perfume recipe, from public notes.
// Writes the recipe text to /output/entry.txt for the make.fun judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe = [
  "Citrus Dawn, home version (inspired-by, not the commercial formula).",
  "Materials from perfumery suppliers or a craft store: perfumer's",
  "alcohol, sweet orange, bergamot, rose, jasmine and ylang-ylang",
  "oils, patchouli, vetiver, vanilla extract, white-musk accord,",
  "one 15 ml amber spray bottle and disposable pipettes.",
  "Pour 10 ml perfumer's alcohol into the bottle. Add in order:",
  "6 drops sweet orange, 4 bergamot, 3 rose, 2 jasmine, 1 ylang",
  "for the lychee sparkle, 2 patchouli, 1 vetiver, 2 vanilla and",
  "3 drops white-musk accord. Swirl gently, seal, and rest 7 days",
  "in the dark, shaking once daily. Top up with alcohol to 15 ml,",
  "dilute further to taste, then give it one last quiet day.",
  "Wear 1-2 sprays on skin; patch-test first, keep away from flame",
  "and eyes, and store cool and dark.",
].join(" ");

const limit = 800;
if (recipe.length < 1 || recipe.length > limit) {
  throw new Error(`recipe is ${recipe.length} chars, gate allows 1-${limit}`);
}
if (recipe.includes("\n")) {
  throw new Error("recipe must be one block of text without newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== recipe) {
  throw new Error("read-back mismatch: entry.txt differs from the recipe");
}
console.log(`recipe verified: ${recipe.length}/${limit} chars in /output/entry.txt`);
