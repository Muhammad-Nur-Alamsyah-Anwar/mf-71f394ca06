import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

const recipe = `Vanilla-Coffee Simmer Pot

1 cup (250 ml) water
2 tbsp (10 g) medium-ground coffee
1 tsp (5 ml) vanilla extract
3 strips orange peel, 1 x 3 in each
1/2 cinnamon stick
1 tsp (4 g) brown sugar
Pinch of salt

Combine water, coffee, orange peel, cinnamon and salt in a small saucepan. Bring to a bare simmer over low heat; never boil. Simmer 25 minutes, adding 1/4 cup hot water whenever the level drops by half. Remove from heat, stir in vanilla and brown sugar, and let stand 3 minutes. Pour into a wide bowl and set it uncovered on a trivet near the door.

Scent: warm roasted coffee wrapped in creamy vanilla, with a bright orange lift and soft cinnamon spice. Balanced, sweet and lingering. Room scent only; not for skin.`;

writeEntry(recipe);

