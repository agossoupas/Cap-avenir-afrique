import { cp, mkdir, readdir } from "node:fs/promises";
import { extname, join } from "node:path";

const root = process.cwd();
const output = join(root, "www");
const allowed = new Set([".html", ".css", ".js", ".webmanifest", ".svg", ".png", ".ico", ".txt", ".xml", ".json"]);

await mkdir(output, { recursive: true });
for (const name of await readdir(root, { withFileTypes: true })) {
  if (!name.isFile()) continue;
  if (!allowed.has(extname(name.name).toLowerCase())) continue;
  if (["package.json", "capacitor.config.json"].includes(name.name)) continue;
  await cp(join(root, name.name), join(output, name.name));
}
console.log("Fichiers web copiés dans www/");
