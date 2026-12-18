// main.ts — CLI: demo | plan <file.json> | grafico | serve | --version
import { readFileSync } from "node:fs";
import { planRide, demoText, type RideInput } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0];

if (cmd === "--version" || cmd === "version") {
  console.log("ara1805 1.0.0");
} else if (cmd === "demo") {
  let lang = "en";
  const i = args.indexOf("--lang");
  if (i >= 0 && args[i + 1]) lang = args[i + 1];
  if (!["en", "pt", "es"].includes(lang)) {
    console.error("--lang must be en, pt or es");
    process.exit(2);
  }
  process.stdout.write(demoText(lang));
} else if (cmd === "plan") {
  if (!args[1]) {
    console.error("usage: ara1805 plan <file.json>");
    process.exit(2);
  }
  try {
    const input = JSON.parse(readFileSync(args[1], "utf-8")) as RideInput;
    console.log(JSON.stringify(planRide(input), null, 2));
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
} else if (cmd === "grafico") {
  process.stdout.write(graficoSvg());
} else if (cmd === "serve") {
  serve();
} else {
  console.log("ara1805 Bike Commute Planner — demo | plan <file.json> | grafico | serve | --version");
  process.exit(cmd ? 2 : 0);
}
