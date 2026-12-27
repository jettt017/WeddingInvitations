import assert from "node:assert/strict";
import test from "node:test";

test("the public archive holds only what the wishes section shows", async () => {
  const archive = await import("../lib/archive-invitation-data.ts");

  assert.deepEqual(Object.keys(archive), ["ARCHIVE_VISIBLE_WISHES"]);
  assert.equal(archive.ARCHIVE_VISIBLE_WISHES.length, 27);

  for (const wish of archive.ARCHIVE_VISIBLE_WISHES) {
    assert.deepEqual(Object.keys(wish).sort(), ["createdAt", "message", "senderName"]);
    assert.ok(wish.senderName.trim().length > 0);
    assert.ok(wish.message.trim().length > 0);
    assert.match(wish.createdAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Number.isFinite(Date.parse(wish.createdAt)));
  }
});
