// Save the oversalted soup: dilute first, then rebuild flavour.
// The rescue works by spreading the existing salt through a larger,
// unsalted volume instead of trying to cover it up.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_FILE = "entry.txt";
const FALLBACK_DIR = "/output";

// Each element is one printed line, in serving order.
function composeEntry(): string {
  const lines: string[] = [];

  lines.push(
    "1. Ladle 1.5 litres of broth into a jug; stir 1.5 litres of hot water into the pot.",
  );
  lines.push(
    "2. Add 500 g small-diced potato, 300 g rinsed beans and 1 chopped onion; simmer 12 minutes, until tender.",
  );
  lines.push(
    "3. Stir in 400 g unsalted tomatoes, 1 tablespoon olive oil and 1 teaspoon sugar; simmer 3 minutes.",
  );
  lines.push(
    "4. Taste: if still salty, swap 500 ml more broth for water; if flat, return reserved broth 100 ml at a time.",
  );
  lines.push(
    "5. Finish with half a lemon's juice, pepper and chopped herbs; serve over unsalted rice. Freeze leftover broth for future pots.",
  );
  lines.push(
    "Why it works: water and unsalted bulk spread the same salt through more food; acid and fat restore balance.",
  );

  return lines.join("\n") + "\n";
}

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : FALLBACK_DIR;
}

function main(): void {
  const destination = resolveOutputDir();
  fs.mkdirSync(destination, { recursive: true });
  const target = path.join(destination, ENTRY_FILE);
  fs.writeFileSync(target, composeEntry(), "utf8");
}

main();
