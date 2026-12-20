// Fails when a require, preload, loadFile, HTML src/href or CSS url points at a
// file that does not exist. Run after moving files: npm run check:references
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "../..");
const problems = [];
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
const exists = (base) =>
  ["", ".js", ".json", "/index.js"].some((x) => fs.existsSync(base + x));
const miss = (file, spec) =>
  problems.push(`${path.relative(root, file)} -> ${spec}`);
for (const file of walk(path.join(root, "src"))) {
  const text = fs.readFileSync(file, "utf8");
  const dir = path.dirname(file);
  if (file.endsWith(".js")) {
    for (const m of text.matchAll(/addModule\(\s*["']([^"']+)["']/g))
      if (!fs.existsSync(path.resolve(dir, m[1]))) miss(file, m[1]);
    for (const m of text.matchAll(/require\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g))
      if (!exists(path.resolve(dir, m[1]))) miss(file, m[1]);
    for (const m of text.matchAll(
      /path\s*\.\s*(?:join|resolve)\(\s*__dirname\s*,\s*((?:"[^"\n]*"\s*,?\s*)+)\)/g,
    )) {
      const parts = [...m[1].matchAll(/"([^"\n]*)"/g)].map((x) => x[1]);
      const target = path.resolve(dir, ...parts);
      if (/\.\w+$/.test(parts.at(-1)) && !parts.join("/").includes(".cryopod-env") && !fs.existsSync(target))
        miss(file, parts.join("/"));
    }
  }
  if (/\.html$/.test(file))
    for (const m of text.matchAll(/(?:src|href)=["']([^"':#]+)["']/g))
      if (!fs.existsSync(path.resolve(dir, m[1]))) miss(file, m[1]);
  if (/\.(css|html)$/.test(file))
    for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g))
      if (!/^(data:|https?:|#)/.test(m[1]) && !fs.existsSync(path.resolve(dir, m[1])))
        miss(file, m[1]);
}
// Every window folder must hold <name>/<name>.html for windowFor(name).
for (const w of ["bar", "overlay", "coach", "helper", "setup", "menu", "island", "pulse", "cryopod", "review"])
  if (!fs.existsSync(path.join(root, "src/windows", w, w + ".html")))
    problems.push(`src/windows/${w}/${w}.html is missing`);
if (problems.length) {
  console.error("Broken references:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("All file references resolve.");
