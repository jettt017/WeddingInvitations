import assert from "node:assert/strict";
import test from "node:test";

test("the local guest repository returns only the invited guest identified by its slug", async () => {
  const repository = await import("../lib/local-invitation-repository.ts");

  assert.deepEqual(repository.resolveArchiveGuest("indarto-imam-budoyo"), {
    slug: "indarto-imam-budoyo",
    displayName: "Bapak Indarto Imam Budoyo",
    maxGuests: 2,
    hasRsvp: false,
    hasWish: false,
  });
});

test("the local guest repository rejects blank and unknown slugs without exposing the guest archive", async () => {
  const repository = await import("../lib/local-invitation-repository.ts");

  for (const value of ["", "unknown-guest"]) {
    assert.equal(repository.resolveArchiveGuest(value), null);
  }
});

test("the local wishes repository returns only visible wishes and enforces a bounded limit", async () => {
  const repository = await import("../lib/local-invitation-repository.ts");
  const wishes = repository.listArchiveWishes(1);

  assert.equal(wishes.length, 1);
  assert.equal(typeof wishes[0]?.id, "string");
  assert.equal(typeof wishes[0]?.senderName, "string");
});
