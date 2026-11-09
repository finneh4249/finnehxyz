import { access, readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const site = "https://finneh.xyz";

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

const files = (await walk(dist)).filter((file) => file.endsWith(".html"));
const errors = [];
let noindexCount = 0;
let indexableCount = 0;

for (const file of files) {
  const rel = relative(dist, file).replace(/\\/g, "/");
  const html = await readFile(file, "utf8");
  const isNoindex = /<meta name="robots" content="noindex/.test(html);

  const h1 = html.match(/<h1[\s>]/g) || [];
  if (h1.length !== 1) {
    errors.push(`${rel}: expected 1 h1, found ${h1.length}`);
  }

  const title = html.match(/<title>([^<]*)<\/title>/);
  if (!title || !title[1].trim()) {
    errors.push(`${rel}: missing title`);
  }

  const description = html.match(/<meta name="description" content="([^"]*)"/);
  if (!description || !description[1].trim()) {
    errors.push(`${rel}: missing meta description`);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/);
  if (isNoindex) {
    noindexCount += 1;
    if (canonical) errors.push(`${rel}: noindex page should not emit a canonical`);
  } else {
    indexableCount += 1;
    if (!canonical) {
      errors.push(`${rel}: missing canonical`);
    } else {
      const expectedPath = rel === "index.html" ? "/" : `/${rel.replace(/index\.html$/, "")}`;
      const expected = new URL(expectedPath, site).href;
      if (canonical[1] !== expected) {
        errors.push(`${rel}: canonical ${canonical[1]} does not match ${expected}`);
      }
    }
  }

  const ogUrl = html.match(/<meta property="og:url" content="([^"]*)"/);
  if (ogUrl && canonical && ogUrl[1] !== canonical[1]) {
    errors.push(`${rel}: og:url does not match canonical`);
  }

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const block of jsonLd) {
    try {
      const parsed = JSON.parse(block[1]);
      const graph = parsed["@graph"] || [];
      const types = graph.map((node) => node["@type"]);
      if (types.filter((type) => type === "Person").length > 1) {
        errors.push(`${rel}: more than one Person node`);
      }
      if (types.filter((type) => type === "WebSite").length > 1) {
        errors.push(`${rel}: more than one WebSite node`);
      }
    } catch (error) {
      errors.push(`${rel}: invalid JSON-LD (${error.message})`);
    }
  }

  const ogImage = html.match(/<meta property="og:image" content="([^"]*)"/);
  if (!ogImage) {
    errors.push(`${rel}: missing og:image`);
  } else {
    const imagePath = new URL(ogImage[1]).pathname;
    if (!(await exists(join(dist, imagePath.slice(1))))) {
      errors.push(`${rel}: og:image does not exist at ${imagePath}`);
    }
  }
}

if (errors.length) {
  console.error(`SEO check failed: ${errors.length}`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log(
  `SEO check passed: ${indexableCount} indexable pages, ${noindexCount} noindex pages, one H1 and valid metadata on each.`
);
