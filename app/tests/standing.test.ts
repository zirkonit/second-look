import test from "node:test";
import assert from "node:assert/strict";
import { standingBadge, standingOf, untitled } from "../apps/client/src/domain/verdict.ts";

const read = { status: "enriching" as const, reviewRequired: false, title: "Adam Bede", sourceSummary: {} };

test("a book is being read until the reader has finished", () => {
  assert.equal(standingOf(null).kind, "reading");
  assert.equal(standingOf({ ...read, status: "created", title: null }).kind, "reading");
  assert.equal(standingOf({ ...read, status: "extracting", title: null }).kind, "reading");
});

test("a read book waits to be priced, or for review if the reader was unsure", () => {
  assert.equal(standingOf(read).kind, "queued");
  assert.equal(standingOf({ ...read, reviewRequired: true }).kind, "review");
});

test("a book the reader could not read at all asks for review, not for patience", () => {
  // Flagged by the server: the reader found nothing and said so.
  const unreadable = standingOf({ ...read, reviewRequired: true, title: null });
  assert.equal(unreadable.kind, "review");
  assert.equal(standingBadge(unreadable).text, "review");
  assert.equal(untitled(unreadable), "No title could be read");
  // Not flagged: the reader was sure of itself and still returned no title.
  // The pricer never prices a book without one, so a person has to look.
  assert.equal(standingOf({ ...read, status: "filed", title: null }).kind, "review");
});

test("a failed book is failed whether or not it has a title", () => {
  assert.equal(standingOf({ ...read, status: "failed" }).kind, "failed");
  assert.equal(standingOf({ ...read, status: "failed", title: null }).kind, "failed");
});

test("a book still being read is called that", () => {
  assert.equal(untitled(standingOf(null)), "Reading the pages…");
});
