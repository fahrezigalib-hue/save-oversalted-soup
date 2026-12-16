import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "1. Ladle 1.5 litres of broth into a jug; stir 1.5 litres of hot water into the pot.",
  "2. Add 500 g small-diced potato, 300 g rinsed beans and 1 chopped onion; simmer 12 minutes, until tender.",
  "3. Stir in 400 g unsalted tomatoes, 1 tablespoon olive oil and 1 teaspoon sugar; simmer 3 minutes.",
  "4. Taste: if still salty, swap 500 ml more broth for water; if flat, return reserved broth 100 ml at a time.",
  "5. Finish with half a lemon's juice, pepper and chopped herbs; serve over unsalted rice. Freeze leftover broth for future pots.",
  "Why it works: water and unsalted bulk spread the same salt through more food; acid and fat restore balance.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
