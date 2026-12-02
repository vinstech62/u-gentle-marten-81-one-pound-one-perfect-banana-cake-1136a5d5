const fs = require("fs");
const path = require("path");

const RECIPE = "ONE-POUND BANANA CAKE\nSelf-raising flour 1 lb (454 g), butter 1 lb (454 g), caster sugar 1 lb (454 g), eggs 1 lb (454 g, about 9), very ripe bananas 1 lb (454 g, mashed). Heat oven to 180C (350F). Grease and line a deep 23 cm round tin. Cream butter and sugar 4 minutes until pale and fluffy, then beat in eggs one at a time. Fold in flour, then the mashed banana and 1 tsp vanilla. Spoon into the tin and smooth the top. Bake 55-65 minutes until deep golden, caramelised at the edges, and a skewer in the centre comes out clean. Cool 15 minutes in the tin, then turn out. Variations: stir in 100 g dark chocolate chips before baking for a choc-banana cake; or replace half the banana with crushed pineapple for a tropical crumb. Tips: use bananas blackened all over - the darker the skin, the sweeter and stronger the flavour. Cream the butter and sugar fully; trapped air is what lifts the cake evenly. Do not overmix after the flour goes in, or the crumb turns tough and dry.";

if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error("recipe must be 1-1000 characters");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.chmodSync(outDir, 0o755);

const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, RECIPE, "utf8");
fs.chmodSync(outFile, 0o644);

// Verify the file holds exactly the recipe text, with no trailing newline.
const written = fs.readFileSync(outFile, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt does not match the recipe text");
}
