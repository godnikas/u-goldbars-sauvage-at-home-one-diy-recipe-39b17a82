import { mkdirSync, writeFileSync } from "node:fs";

// Sauvage at Home: one DIY recipe recreating the Dior Sauvage scent
// from its public notes. Concentrate 4.5 mL, diluted to 30 mL EDP at 15%.
const RECIPE = `SAUVAGE AT HOME — inspired-by EDP, 30 mL at 15%

CONCENTRATE (4.5 mL) — blend in a small glass bottle, base to top:
- Base: ambroxan 0.20 g + vanilla absolute 0.90 mL
- Heart: lavender EO 1.00 mL, Sichuan pepper EO 0.40 mL, star anise EO 0.30 mL
- Top: Calabrian bergamot EO 1.70 mL, added last

METHOD
1. Dissolve the ambroxan in the vanilla, stir 1 min; add the heart oils, then the bergamot. Seal and rest the concentrate 48 h.
2. Add 25.5 mL perfumer's alcohol (96%) and shake 30 s. Macerate 4 weeks, cool and dark, shaking daily in week 1, then once a week.
3. Chill 24 h, filter through a coffee filter, then rest the filtered perfume 48 h before first wear. Result: 30 mL eau de parfum, 15% fragrance.

SAFETY: patch-test one diluted drop on your inner arm and wait 24 h. Alcohol is flammable — no flame, mix by an open window. Bergamot is phototoxic: keep sprayed skin out of sun for 12 h. Store cool, dark and upright, away from children.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars)`);
