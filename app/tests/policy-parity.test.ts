import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  loadPolicy,
  segmentOf,
  type Observation,
  type SegmentId
} from "../packages/policy/src/policy.ts";

interface FixtureBook {
  id: string;
  segment: SegmentId;
  figures: Record<string, number | null>;
  ceiling: number | null;
  path: string[];
  price: number;
  value: number;
  mean: number;
}

const here = dirname(fileURLToPath(import.meta.url));
const fixtures = JSON.parse(
  readFileSync(resolve(here, "../packages/policy/fixtures.json"), "utf8")
) as { policyGenerated: string; books: FixtureBook[] };
const policy = loadPolicy();

function replay(book: FixtureBook): { path: string[]; observations: Observation[] } {
  const observations: Observation[] = [];
  const path: string[] = [];
  for (let step = 0; step < 10; step += 1) {
    const next = policy.next(book.segment, observations);
    if (next.action === "stop") break;
    for (const tier of next.tiers) {
      const value = tier.kind === "bookfinder" ? book.ceiling ?? null : book.figures[tier.name] ?? null;
      observations.push({ tier: tier.name, value });
      path.push(tier.name + (value === null ? " (none)" : ""));
    }
  }
  return { path, observations };
}

test("fixtures were exported with this policy file", () => {
  assert.equal(fixtures.policyGenerated, policy.file.generated);
  assert.equal(fixtures.books.length, policy.file.fittedOn);
});

test("the TypeScript policy reproduces the Python replay of every book it was fitted on", () => {
  for (const book of fixtures.books) {
    const { path, observations } = replay(book);
    assert.deepEqual(path, book.path, `${book.id}: path`);
    const verdict = policy.verdict(book.segment, observations);
    assert.ok(Math.abs(verdict.value - book.value) <= 1e-9 * book.value, `${book.id}: value ${verdict.value} vs ${book.value}`);
    assert.ok(Math.abs(verdict.price - book.price) <= 1e-9 * book.price, `${book.id}: price ${verdict.price} vs ${book.price}`);
  }
});

test("prices follow FOPAL's rule: half in whole dollars under $30, the value itself from $30", () => {
  assert.equal(policy.price(4.4), 2);
  assert.equal(policy.price(1.2), 1);
  assert.equal(policy.price(29.99), 14);
  assert.equal(policy.price(30), 30);
  assert.equal(policy.price(85.5), 85.5);
});

test("segments come from what is known before any call", () => {
  assert.equal(segmentOf({ isbn: "9780500279748", year: 1999 }), "isbn");
  assert.equal(segmentOf({ isbn: null, year: 1984 }), "modern");
  assert.equal(segmentOf({ isbn: null, year: null }), "modern");
  assert.equal(segmentOf({ isbn: null, year: 1911 }), "old");
});

test("a cheap BookFinder listing for a book the appraisers value highly is judged a mismatch", () => {
  // The signed Wolfram book from the panel (b141): appraisers $55, $35, $40; BookFinder $4.17.
  const observations: Observation[] = [
    { tier: "terra61-medium", value: 55 },
    { tier: "sol61-low", value: 35 },
    { tier: "sol62-high", value: 40 },
    { tier: "bookfinder", value: 4.17 }
  ];
  const p = policy.mismatchProbability("isbn", observations);
  assert.ok(p !== null && p > 0.95, `mismatch probability ${p}`);
  const verdict = policy.verdict("isbn", observations);
  assert.equal(verdict.kind, "set_aside");
  assert.ok(verdict.value > 30 && verdict.value < 45);
});

test("every panel book stops within the four sources and yields a verdict", () => {
  for (const book of fixtures.books) {
    const { observations } = replay(book);
    assert.ok(observations.length <= 4);
    assert.equal(policy.next(book.segment, observations).action, "stop");
  }
});
