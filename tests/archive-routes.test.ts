import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

test("the only invitation endpoint is the public wishes list", async () => {
  const endpoints = await readdir(path.join(process.cwd(), "app", "api", "invitation"));

  assert.deepEqual(endpoints, ["wishes"]);
});

test("the local wishes repository returns only visible wishes and enforces a bounded limit", async () => {
  const repository = await import("../lib/local-invitation-repository.ts");

  assert.equal(repository.listArchiveWishes(1).length, 1);
  assert.equal(repository.listArchiveWishes(-5).length, 1);
  assert.equal(repository.listArchiveWishes(1000).length, 27);
});
