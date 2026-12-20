// Lists every translatable English string and compares it with src/lib/fr.ts.
//   node scripts/i18n-check.cjs          -> report missing / unused translations
//   node scripts/i18n-check.cjs --list   -> print all English strings
const fs = require("fs");
const path = require("path");
const ts = require("typescript");
const Module = require("module");

const root = path.join(__dirname, "..", "src");

function load(file) {
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: "es2020", jsx: "preserve" },
  }).outputText;
  const m = new Module(file, null);
  m.filename = file;
  m.paths = Module._nodeModulePaths(path.dirname(file));
  const origResolve = Module._resolveFilename;
  m.require = (req) => {
    if (req === "lucide-react") return new Proxy({}, { get: () => () => null });
    if (req.startsWith("./")) return load(path.join(path.dirname(file), req + ".ts"));
    return require(req);
  };
  m._compile(code, file);
  return m.exports;
}

const SKIP_KEYS = new Set(["image", "heroImage", "heroAlt", "slug", "initials", "value", "href", "icon", "company"]);
const found = new Set();

function walk(v, key) {
  if (typeof v === "string") {
    if (!SKIP_KEYS.has(key) && key !== "name") found.add(v);
    else if (key === "name" && v === "Client name") found.add(v);
  } else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
  else if (v && typeof v === "object") for (const k of Object.keys(v)) walk(v[k], k);
}

walk(load(path.join(root, "components/home/content.ts")));
walk(load(path.join(root, "components/services/data.ts")));
walk(load(path.join(root, "components/nav-links.ts")).navLinks);

// Source scan
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? files(p) : /\.tsx$/.test(d.name) ? [p] : [];
  });
}
const clean = (s) =>
  s.replace(/\s+/g, " ").trim().replace(/&apos;/g, "'").replace(/&amp;/g, "&");

for (const f of files(root)) {
  if (f.endsWith("i18n.tsx")) continue;
  const src = fs.readFileSync(f, "utf8");
  for (const m of src.matchAll(/<T>([\s\S]*?)<\/T>/g)) {
    const inner = m[1].trim();
    const lit = inner.match(/^\{\s*"([\s\S]*)"\s*\}$/);
    if (lit) found.add(clean(lit[1]));
    else if (!inner.startsWith("{")) found.add(clean(inner));
  }
  for (const m of src.matchAll(/\bt\("([^"]+)"\)/g)) found.add(m[1]);
  // JSX string props rendered through <T> in shared components
  for (const m of src.matchAll(/\b(eyebrow|title|description|intro|sub)="([^"]+)"/g)) found.add(clean(m[2]));
  // defaults in Hero / about page object literals
  if (/(hero|faq)\.tsx$|about[\\/]page\.tsx$|customers[\\/]page\.tsx$/.test(f)) {
    for (const m of src.matchAll(/\b(eyebrow|text|title|q|a|role|name|quote)(?:\s*=|:)\s*"([^"]+)"/g)) found.add(clean(m[2]));
  }
}
// strings passed as props to Section/FaqSection/ServiceCta in page files
for (const f of files(path.join(root, "app"))) {
  const src = fs.readFileSync(f, "utf8");
  for (const m of src.matchAll(/\b(title|description|intro)=\{?"([^"]+)"\}?/g)) found.add(clean(m[2]));
  for (const m of src.matchAll(/\b(title|description|intro)=\n?\s*"([^"]+)"/g)) found.add(clean(m[2]));
}

found.add("Ready to talk about your project?"); // default CTA title (dynamic expression)
// Not translated on purpose
for (const s of ["Matecam", "Language"]) if (s === "Matecam") found.delete(s);

const frSrc =
  fs.readFileSync(path.join(root, "lib/fr.ts"), "utf8") +
  fs.readFileSync(path.join(root, "lib/fr-services.ts"), "utf8");
const frKeys = new Set();
for (const m of frSrc.matchAll(/^\s*"((?:[^"\\]|\\.)*)":/gm)) frKeys.add(JSON.parse(`"${m[1]}"`));

const list = [...found].sort();
if (process.argv.includes("--list")) {
  console.log(list.join("\n"));
} else {
  const missing = list.filter((s) => !frKeys.has(s) && !/^[\d+%©\s.-]*$/.test(s));
  const unused = [...frKeys].filter((s) => !found.has(s));
  console.log(`English strings: ${list.length}, French entries: ${frKeys.size}`);
  console.log(`\nMISSING (${missing.length}):\n` + missing.join("\n"));
  console.log(`\nUNUSED/typo keys (${unused.length}):\n` + unused.join("\n"));
}
