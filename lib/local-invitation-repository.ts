import {
  ARCHIVE_GUESTS,
  ARCHIVE_RSVP_GUEST_IDS,
  ARCHIVE_VISIBLE_WISHES,
} from "./archive-invitation-data.ts";

export interface LocalInvitationGuest {
  slug: string;
  displayName: string;
  maxGuests: number;
  hasRsvp: boolean;
  hasWish: boolean;
}

export function resolveArchiveGuest(guestSlug: string): LocalInvitationGuest | null {
  const slug = guestSlug.trim().toLocaleLowerCase("en-US");
  if (!slug) return null;

  const guest = ARCHIVE_GUESTS.find((entry) => entry.slug === slug);
  if (!guest) return null;

  return {
    slug: guest.slug,
    displayName: guest.displayName,
    maxGuests: guest.maxGuests,
    hasRsvp: ARCHIVE_RSVP_GUEST_IDS.has(guest.id),
    hasWish: false,
  };
}

export function listArchiveWishes(limit = 50) {
  const safeLimit = Math.max(1, Math.min(Math.trunc(limit) || 50, 100));
  return ARCHIVE_VISIBLE_WISHES.slice(0, safeLimit);
}
