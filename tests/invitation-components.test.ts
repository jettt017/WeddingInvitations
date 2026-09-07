import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

async function readSource(relativePath: string): Promise<string> {
  return readFile(path.join(process.cwd(), relativePath), "utf8");
}

test("the invitation retains the complete visual story in archive mode", async () => {
  const source = await readSource("components/invitation/InvitationStory.tsx");

  for (const component of [
    "MainScreen",
    "GroomBrideSection",
    "CouplePhotoSection",
    "DateEventSection",
    "RsvpSection",
    "TransactionSection",
    "WishesSection",
    "GallerySection",
    "ThankYouSection",
  ]) {
    assert.match(source, new RegExp(`<${component}`));
  }
});

test("personalized splash names resolve through the local archive endpoint", async () => {
  const experience = await readSource("components/InvitationExperience.tsx");
  const clientApi = await readSource("lib/invitation-api.ts");

  assert.match(experience, /resolveInvitationGuest\(guestSlug\)/);
  assert.doesNotMatch(experience, /supabase/i);
  assert.match(clientApi, /\/api\/invitation\/guest\?to=/);
  assert.match(clientApi, /\/api\/invitation\/wishes\?limit=/);
});

test("post-event interactions are read-only and do not send account or form data", async () => {
  const rsvp = await readSource("components/invitation/RsvpSection.tsx");
  const wishes = await readSource("components/invitation/WishesSection.tsx");
  const transaction = await readSource("components/invitation/TransactionSection.tsx");
  const dateEvent = await readSource("components/invitation/DateEventSection.tsx");

  assert.match(rsvp, /RSVP CLOSED/);
  assert.doesNotMatch(rsvp, /<form|submitGuestRsvp|supabase/i);
  assert.match(wishes, /This invitation is now an archive/);
  assert.doesNotMatch(wishes, /<form|submitGuestWish|supabase/i);
  assert.match(transaction, /no longer available in this archive/i);
  assert.doesNotMatch(transaction, /fetch\(|account\.number|api\/transaction/i);
  assert.match(dateEvent, /CELEBRATED WITH LOVE/);
  assert.doesNotMatch(dateEvent, /calculateCountdown|ADD TO CALENDAR|buildGoogleCalendarUrl/);
});

test("archive routes expose a single guest or visible wishes, never the complete archive", async () => {
  const guestRoute = await readSource("app/api/invitation/guest/route.ts");
  const wishesRoute = await readSource("app/api/invitation/wishes/route.ts");

  assert.match(guestRoute, /resolveArchiveGuest/);
  assert.match(guestRoute, /Invitation not found/);
  assert.doesNotMatch(guestRoute, /ARCHIVE_GUESTS/);
  assert.match(wishesRoute, /listArchiveWishes/);
  assert.match(wishesRoute, /max-age=300/);
});
