import assert from "node:assert/strict";
import test from "node:test";

test("the invitation archive preserves only the local data needed to render past invitations", async () => {
  const archive = await import("../lib/archive-invitation-data.ts");

  assert.equal(archive.ARCHIVE_GUESTS.length, 255);
  assert.equal(archive.ARCHIVE_RSVP_GUEST_IDS.size, 22);
  assert.equal(archive.ARCHIVE_VISIBLE_WISHES.length, 27);

  assert.ok(
    archive.ARCHIVE_GUESTS.every(
      (guest) =>
        guest.slug.trim().length > 0 &&
        guest.displayName.trim().length > 0 &&
        Number.isInteger(guest.maxGuests) &&
        guest.maxGuests > 0
    )
  );
  assert.ok(
    archive.ARCHIVE_VISIBLE_WISHES.every(
      (wish) =>
        wish.senderName.trim().length > 0 &&
        wish.message.trim().length > 0 &&
        Number.isFinite(Date.parse(wish.createdAt))
    )
  );

  const serialized = JSON.stringify(archive);
  assert.doesNotMatch(serialized, /account_number|mandiri|bank bri|bank bca/i);
  assert.doesNotMatch(serialized, /source_list|guest_group|notes/i);
});
