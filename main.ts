import { mkdirSync, writeFileSync } from "node:fs";

// The Midnight Tavern Slab — a 1 kg high-protein pizza pitch.
// The hook: the crust itself carries the protein (vital wheat gluten +
// whipped cottage cheese kneaded into the dough), so the pizza is a pub
// feast first and a protein number second — no powder, no sad diet slice.
const PITCH =
  "Meet the Midnight Tavern Slab: one kilo of pizza, built like a pub feast. The crust does the heavy lifting — 150g bread flour kneaded with 60g vital wheat gluten, 180g whipped cottage cheese and warm water, so the base itself carries the protein. Then 80g smoky tomato passata, 120g low-moisture mozzarella, 120g sliced chicken breast and 40g Parmesan. Twelve minutes in a hot home oven and it comes out blistered and bubbling, cheese pulling in strings. About 160g of protein in the whole kilo, no powder, no sad diet slice. One tray, four hungry people, zero leftovers. Bake it tonight.";

const MAX_CHARS = 600;
const length = [...PITCH].length;
const byteLength = Buffer.byteLength(PITCH, "utf8");
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${length}; refusing to write`,
  );
}
if (!PITCH.trim()) {
  throw new Error("entry must not be only whitespace; refusing to write");
}
if (byteLength > MAX_CHARS) {
  // The gate is specified in characters, but a byte-counting scorer would
  // still pass: 590 bytes here. Fail loudly if that ever stops being true.
  throw new Error(
    `entry is ${byteLength} UTF-8 bytes, over the ${MAX_CHARS} byte ceiling; refusing to write`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(
  `wrote /output/entry.txt (${length} characters, ${byteLength} UTF-8 bytes, gate <= ${MAX_CHARS})`,
);
