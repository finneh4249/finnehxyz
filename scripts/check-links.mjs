import { access, readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

function candidate(path) {
  if (path === "/404") return join(dist, "404.html");
  if (path.endsWith("/")) return join(dist, path.slice(1), "index.html");
  if (path.endsWith(".html")) return join(dist, path.slice(1));
  if (/\.[a-z0-9]+$/i.test(path)) return join(dist, path.slice(1));
  return join(dist, path.slice(1), "index.html");
}

const files = await walk(dist);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const internal = new Map();

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const matches = html.matchAll(/(?:href|src)="([^"]+)"/g);
  for (const match of matches) {
    const raw = match[1];
    if (
      !raw ||
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:") ||
      raw.startsWith("#") ||
      raw.startsWith("data:") ||
      raw.startsWith("javascript:")
    ) {
      continue;
    }
    const path = raw.split("#")[0].split("?")[0];
    if (!path.startsWith("/")) continue;
    if (!internal.has(path)) internal.set(path, new Set());
    internal.get(path).add(relative(dist, file));
  }
}

const missing = [];
for (const [path, sources] of internal) {
  if (!(await exists(candidate(path)))) {
    missing.push({ path, sources: [...sources].slice(0, 3) });
  }
}

if (missing.length) {
  console.error(`Broken internal links or assets: ${missing.length}`);
  for (const item of missing) {
    console.error(`  ${item.path} (from ${item.sources.join(", ")})`);
  }
  process.exit(1);
}

console.log(`Link check passed: ${internal.size} unique internal URLs across ${htmlFiles.length} pages.`);
