const fs = require("fs");
const path = require("path");

const reply =
  "Heads up: my mom just joined this chat. Please continue arguing like the angels she believes we are.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), reply + "\n", "utf8");
