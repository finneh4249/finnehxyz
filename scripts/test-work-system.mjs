import assert from "node:assert/strict";
import test from "node:test";
import {
  sortWork,
  getFeaturedWork,
  formatWorkCount,
  getRelatedService,
  resolveServiceProofs,
} from "../src/utils/work.ts";

test("sortWork: orders entries by explicit order ascending", () => {
  const entries = [
    { id: "c", data: { title: "C", order: 30, year: 2026 } },
    { id: "a", data: { title: "A", order: 10, year: 2026 } },
    { id: "b", data: { title: "B", order: 20, year: 2026 } },
  ];
  const sorted = sortWork(entries);
  assert.deepEqual(
    sorted.map((e) => e.id),
    ["a", "b", "c"]
  );
});

test("sortWork: permits seamless insertion between projects without renumbering", () => {
  const entries = [
    { id: "p1", data: { title: "Project 1", order: 10, year: 2026 } },
    { id: "p2", data: { title: "Project 2", order: 20, year: 2026 } },
    { id: "p-new", data: { title: "Inserted Project", order: 15, year: 2026 } },
  ];
  const sorted = sortWork(entries);
  assert.deepEqual(
    sorted.map((e) => e.id),
    ["p1", "p-new", "p2"]
  );
});

test("sortWork: falls back to year desc, then title asc when order is omitted or equal", () => {
  const entries = [
    { id: "older", data: { title: "Older Project", order: 999, year: 2024 } },
    { id: "newer-b", data: { title: "Z Project", order: 999, year: 2026 } },
    { id: "newer-a", data: { title: "A Project", order: 999, year: 2026 } },
  ];
  const sorted = sortWork(entries);
  assert.deepEqual(
    sorted.map((e) => e.id),
    ["newer-a", "newer-b", "older"]
  );
});

test("getFeaturedWork: filters featured items and respects limit", () => {
  const entries = [
    { id: "p1", data: { title: "P1", order: 1, featured: true, year: 2026 } },
    { id: "p2", data: { title: "P2", order: 2, featured: false, year: 2026 } },
    { id: "p3", data: { title: "P3", order: 3, featured: true, year: 2026 } },
    { id: "p4", data: { title: "P4", order: 4, featured: true, year: 2026 } },
    { id: "p5", data: { title: "P5", order: 5, featured: true, year: 2026 } },
  ];
  const featured = getFeaturedWork(entries, 2);
  assert.equal(featured.length, 2);
  assert.deepEqual(
    featured.map((e) => e.id),
    ["p1", "p3"]
  );
});

test("formatWorkCount: derives correct words and phrases", () => {
  const c8 = formatWorkCount(8);
  assert.equal(c8.word, "Eight");
  assert.equal(c8.systemsPhrase, "Eight systems");
  assert.equal(c8.caseStudiesPhrase, "Eight case studies");

  const c9 = formatWorkCount(9);
  assert.equal(c9.word, "Nine");
  assert.equal(c9.systemsPhrase, "Nine systems");
  assert.equal(c9.caseStudiesPhrase, "Nine case studies");

  const c15 = formatWorkCount(15);
  assert.equal(c15.word, "15");
  assert.equal(c15.systemsPhrase, "15 systems");
  assert.equal(c15.caseStudiesPhrase, "15 case studies");
});

test("getRelatedService: maps discipline to correct service URL and label", () => {
  const aiService = getRelatedService("AI");
  assert.ok(aiService);
  assert.equal(aiService.id, "ai-systems");
  assert.equal(aiService.href, "/work-with-me/#consulting");

  const systemsService = getRelatedService("Systems");
  assert.ok(systemsService);
  assert.equal(systemsService.id, "integrations");

  const explicit = getRelatedService("Systems", "custom-software");
  assert.ok(explicit);
  assert.equal(explicit.id, "custom-software");
});

test("resolveServiceProofs: dynamically binds case study proofs", () => {
  const mockServices = [
    { id: "ai-systems", title: "AI", summary: "...", youGet: "...", typical: "..." },
    { id: "integrations", title: "Integrations", summary: "...", youGet: "...", typical: "..." },
  ];

  const mockWork = [
    { id: "signal", data: { title: "Signal", discipline: "AI", order: 2, year: 2026 } },
    { id: "aqg", data: { title: "AQG", discipline: "AI", order: 3, year: 2026 } },
    { id: "horizon", data: { title: "Horizon", discipline: "Systems", order: 4, year: 2026 } },
  ];

  const resolved = resolveServiceProofs(mockServices, mockWork);
  const ai = resolved.find((s) => s.id === "ai-systems");
  assert.ok(ai);
  assert.equal(ai.proof.length, 2);
  assert.deepEqual(ai.proof, [
    { label: "Signal", href: "/work/signal/" },
    { label: "AQG", href: "/work/aqg/" },
  ]);

  const integrations = resolved.find((s) => s.id === "integrations");
  assert.ok(integrations);
  assert.equal(integrations.proof.length, 1);
  assert.deepEqual(integrations.proof, [
    { label: "Horizon", href: "/work/horizon/" },
  ]);
});
