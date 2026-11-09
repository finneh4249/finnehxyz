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

// Level 1 Primitives & Level 2 Reusable Patterns
const sharedPrimitives = new Set([
  "CaseFigure",
  "ConstraintNote",
  "DecisionIndex",
  "CodeExcerpt",
]);

const sharedPatterns = new Set([
  "FlowDiagram",
  "ComparisonGrid",
  "LayerStack",
  "StateTrack",
  "MetricsLedger",
]);

const requiredProps = {
  CaseFigure: ["title", "caption"],
  FlowDiagram: ["steps"],
  ComparisonGrid: ["columns"],
  LayerStack: ["layers"],
  StateTrack: ["stages"],
  MetricsLedger: ["items"],
  CodeExcerpt: ["title", "lines"],
};

const referencedComponents = new Set();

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
    referencedComponents.add(relativePath);

    if (!content.includes(`<${name}`)) {
      errors.push(`${file}: imports ${name} but never renders it`);
    }

    const componentPath = join(caseDir, relativePath);
    if (!(await exists(componentPath))) {
      errors.push(`${file}: missing component ${relativePath}`);
      continue;
    }

    // Contract validation in MDX
    const req = requiredProps[name];
    if (req) {
      for (const prop of req) {
        const regex = new RegExp(`<${name}[^>]*\\b${prop}=`, "s");
        if (!regex.test(content)) {
          errors.push(`${file}: <${name}> missing required prop '${prop}'`);
        }
      }
    }

    // Special check for DecisionIndex (accepts items or decisions)
    if (name === "DecisionIndex") {
      if (!/<DecisionIndex[^>]*\b(items|decisions)=/s.test(content)) {
        errors.push(`${file}: <DecisionIndex> missing required prop 'items' or 'decisions'`);
      }
    }

    // Bespoke component check: must have figure alternative
    if (!sharedPrimitives.has(name) && !sharedPatterns.has(name)) {
      const compContent = await readFile(componentPath, "utf8");
      if (!compContent.includes("CaseFigure") && !compContent.includes("<figcaption")) {
        errors.push(`${relativePath}: bespoke figure has no <figcaption> text alternative`);
      }
    }

    used.push(name);
  }

  // Diagram wrapping verification:
  // Diagrams rendered in MDX must be wrapped inside a CaseFigure with a caption
  for (const pattern of ["FlowDiagram", "ComparisonGrid", "LayerStack", "StateTrack"]) {
    if (content.includes(`<${pattern}`)) {
      if (!content.includes("<CaseFigure")) {
        errors.push(`${file}: renders <${pattern}> without outer <CaseFigure> wrapper`);
      }
    }
  }

  matrix.push({ file: file.replace(/\.mdx$/, ""), visuals: used });
}

// Check for orphaned/obsolete single-use components in src/components/case
const allCaseFiles = (await readdir(caseDir)).filter((f) => f.endsWith(".astro"));
const allowedShared = new Set([
  "CaseFigure.astro",
  "ConstraintNote.astro",
  "DecisionIndex.astro",
  "CodeExcerpt.astro",
  "FlowDiagram.astro",
  "ComparisonGrid.astro",
  "LayerStack.astro",
  "StateTrack.astro",
  "MetricsLedger.astro",
  // Bespoke components consumed via page or MDX
  "SignalArchitectureMap.astro",
]);

for (const compFile of allCaseFiles) {
  if (!referencedComponents.has(compFile) && !allowedShared.has(compFile)) {
    errors.push(`Orphan/obsolete component found: ${compFile} (not referenced anywhere)`);
  }
}

if (errors.length) {
  console.error(`Case visual check failed: ${errors.length}`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

for (const entry of matrix) {
  console.log(`${entry.file}: ${entry.visuals.join(", ")}`);
}
console.log(
  `Case visual check passed: ${matrix.length} case studies validated against shared contracts.`
);
