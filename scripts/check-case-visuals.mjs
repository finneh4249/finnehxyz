import { access, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const workDir = join(root, "src/content/work");
const caseDir = join(root, "src/components/case");

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const workFiles = (await readdir(workDir)).filter((file) => file.endsWith(".mdx")).sort();
const errors = [];
const matrix = [];

// These components are supporting editorial furniture rather than diagrams.
// They still contain readable text and do not need a figure caption.
const nonDiagramComponents = new Set([
  "MetricsLedger.astro",
  "ConstraintNote.astro",
  "DecisionIndex.astro",
]);

for (const file of workFiles) {
  const content = await readFile(join(workDir, file), "utf8");
  const imports = [
    ...content.matchAll(
      /import\s+(\w+)\s+from\s+["']\.\.\/\.\.\/components\/case\/([^"']+)["']/g
    ),
  ];

  if (imports.length === 0) {
    errors.push(`${file}: no case visual imported`);
    continue;
  }

  const used = [];
  for (const [, name, relativePath] of imports) {
    if (!content.includes(`<${name}`)) {
      errors.push(`${file}: imports ${name} but never renders it`);
    }

    const componentPath = join(caseDir, relativePath);
    if (!(await exists(componentPath))) {
      errors.push(`${file}: missing component ${relativePath}`);
      continue;
    }

    const component = await readFile(componentPath, "utf8");
    const isDiagram =
      component.includes("FlowDiagram") ||
      component.includes("ComparisonGrid") ||
      component.includes("LayerStack") ||
      component.includes("StateTrack");

    if (isDiagram && !component.includes("CaseFigure")) {
      errors.push(`${relativePath}: diagram does not use the shared CaseFigure wrapper`);
    }
    if (isDiagram && !/caption=/.test(component)) {
      errors.push(`${relativePath}: diagram has no caption text alternative`);
    }
    if (
      !nonDiagramComponents.has(relativePath) &&
      !component.includes("CaseFigure") &&
      !component.includes("<figcaption")
    ) {
      errors.push(`${relativePath}: figure has no <figcaption> text alternative`);
    }
    used.push(name);
  }

  matrix.push({ file: file.replace(/\.mdx$/, ""), visuals: used });
}

if (errors.length) {
  console.error(`Case visual check failed: ${errors.length}`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

for (const entry of matrix) {
  console.log(`${entry.file}: ${entry.visuals.join(", ")}`);
}
console.log(`Case visual check passed: ${matrix.length} case studies, ${matrix.reduce((sum, entry) => sum + entry.visuals.length, 0)} figures.`);
