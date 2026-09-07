import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

test("archive mode removes unreachable RSVP celebration work from the client", async () => {
  const invitation = await readFile(
    path.join(process.cwd(), "components", "InvitationExperience.tsx"),
    "utf8"
  );
  const story = await readFile(
    path.join(process.cwd(), "components", "invitation", "InvitationStory.tsx"),
    "utf8"
  );

  assert.doesNotMatch(invitation, /RsvpForm|rsvp-dialog|RsvpCelebration/);
  assert.doesNotMatch(story, /onRsvpOpen|onWishSubmitted/);
});

test("archive data stays server-side and compressed", async () => {
  const sourcePath = path.join(process.cwd(), "lib", "archive-invitation-data.ts");
  const source = await readFile(sourcePath, "utf8");
  const sourceStats = await stat(sourcePath);

  assert.match(source, /gunzipSync/);
  assert.match(source, /COMPRESSED_SNAPSHOT/);
  assert.ok(sourceStats.size < 20_000, `expected archive source below 20 KB, received ${sourceStats.size}`);
});

test("the local music remains opt-in instead of blocking the invitation", async () => {
  const music = await readFile(
    path.join(process.cwd(), "components", "invitation", "MusicButton.tsx"),
    "utf8"
  );

  assert.match(music, /preload="none"/);
  const experience = await readFile(
    path.join(process.cwd(), "components", "InvitationExperience.tsx"),
    "utf8"
  );
  assert.match(experience, /<MusicButton className="fixed top-5 left-5 z-\[70\]"/);
});
