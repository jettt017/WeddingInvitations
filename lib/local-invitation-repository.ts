import { ARCHIVE_VISIBLE_WISHES } from "./archive-invitation-data.ts";

export function listArchiveWishes(limit = 50) {
  const safeLimit = Math.max(1, Math.min(Math.trunc(limit) || 50, 100));
  return ARCHIVE_VISIBLE_WISHES.slice(0, safeLimit);
}
