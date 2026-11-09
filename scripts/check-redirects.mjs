import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

function targetPath(to) {
  if (to.endsWith("/")) return join(dist, to.slice(1), "index.html");
  if (/\.[a-z0-9]+$/i.test(to)) return join(dist, to.slice(1));
  return join(dist, to.slice(1), "index.html");
}

function buildPath(route) {
  if (route === "/404") return join(dist, "404.html");
  if (route === "/500") return join(dist, "500.html");
  if (route.endsWith("/")) return join(dist, route.slice(1), "index.html");
  if (/\.[a-z0-9]+$/i.test(route)) return join(dist, route.slice(1));
  return join(dist, route.slice(1), "index.html");
}

const raw = await readFile(join(root, "public/_redirects"), "utf8");
const rules = raw
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => {
    const [from, to, code] = line.split(/\s+/);
    return { from, to, code };
  });

const errors = [];
const sources = new Set();
const targets = new Set();

for (const rule of rules) {
  const normalizedFrom = rule.from.replace(/\/$/, "");
  const normalizedTo = rule.to.replace(/\/$/, "");
  sources.add(normalizedFrom);
  targets.add(normalizedTo);

  if (rule.from.includes("*") || rule.to.includes(":")) continue;

  if (!(await exists(targetPath(rule.to)))) {
    errors.push(`Redirect target missing: ${rule.from} -> ${rule.to}`);
  }
}

for (const rule of rules) {
  if (rule.from.includes("*") || rule.to.includes(":")) continue;
  const normalizedTo = rule.to.replace(/\/$/, "");
  if (sources.has(normalizedTo) && normalizedTo !== rule.from.replace(/\/$/, "")) {
    errors.push(`Redirect chain: ${rule.from} -> ${rule.to} is also a redirect source.`);
  }
}

// Every old route must either exist or have a redirect rule (specific or splat).
const baseline = await readFile(join(root, "docs/phase-2/baseline-routes.tsv"), "utf8");
const oldRoutes = baseline
  .split("\n")
  .slice(1)
  .map((line) => line.split("\t")[0])
  .filter(Boolean);

function redirected(route) {
  const normalized = route.replace(/\/$/, "");
  for (const rule of rules) {
    if (rule.from.endsWith("/*")) {
      const prefix = rule.from.slice(0, -1);
      if (route.startsWith(prefix)) return true;
    }
    if (rule.from.replace(/\/$/, "") === normalized) return true;
  }
  return false;
}

for (const route of oldRoutes) {
  if (await exists(buildPath(route))) continue;
  if (redirected(route)) continue;
  errors.push(`Old route has no page and no redirect: ${route}`);
}

if (errors.length) {
  console.error(`Redirect check failed: ${errors.length}`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log(`Redirect check passed: ${rules.length} rules, ${oldRoutes.length} baseline routes accounted for.`);
