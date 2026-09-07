export interface InvitationGuest {
  slug: string;
  displayName: string;
  maxGuests: number;
  hasRsvp: boolean;
  hasWish: boolean;
}

export interface VisibleWish {
  id: string;
  senderName: string;
  message: string;
  createdAt: string;
}

export type GuestResolution =
  | { status: "found"; guest: InvitationGuest }
  | { status: "missing" | "failed" };

export type WishesResult =
  | { status: "loaded"; wishes: VisibleWish[] }
  | { status: "failed"; wishes: [] };

export type InvitationFetch = (input: string) => Promise<Response>;

function isInvitationGuest(value: unknown): value is InvitationGuest {
  if (!value || typeof value !== "object") return false;

  const guest = value as Partial<InvitationGuest>;
  return (
    typeof guest.slug === "string" &&
    typeof guest.displayName === "string" &&
    Number.isInteger(guest.maxGuests) &&
    typeof guest.hasRsvp === "boolean" &&
    typeof guest.hasWish === "boolean"
  );
}

function isVisibleWish(value: unknown): value is VisibleWish {
  if (!value || typeof value !== "object") return false;

  const wish = value as Partial<VisibleWish>;
  return (
    typeof wish.id === "string" &&
    typeof wish.senderName === "string" &&
    typeof wish.message === "string" &&
    typeof wish.createdAt === "string"
  );
}

export function normalizeGuestSlug(value: string): string {
  return value.trim().toLocaleLowerCase("en-US");
}

export async function resolveInvitationGuest(
  guestSlug: string,
  request: InvitationFetch = (input) => fetch(input)
): Promise<GuestResolution> {
  const slug = normalizeGuestSlug(guestSlug);
  if (!slug) return { status: "missing" };

  try {
    const response = await request(`/api/invitation/guest?to=${encodeURIComponent(slug)}`);
    if (response.status === 404) return { status: "missing" };
    if (!response.ok) return { status: "failed" };

    const payload = (await response.json()) as { guest?: unknown };
    if (!isInvitationGuest(payload.guest)) return { status: "failed" };

    return { status: "found", guest: payload.guest };
  } catch {
    return { status: "failed" };
  }
}

export async function listVisibleWishes(
  limit = 50,
  request: InvitationFetch = (input) => fetch(input)
): Promise<WishesResult> {
  const safeLimit = Math.max(1, Math.min(Math.trunc(limit) || 50, 100));

  try {
    const response = await request(`/api/invitation/wishes?limit=${safeLimit}`);
    if (!response.ok) return { status: "failed", wishes: [] };

    const payload = (await response.json()) as { wishes?: unknown };
    if (!Array.isArray(payload.wishes) || !payload.wishes.every(isVisibleWish)) {
      return { status: "failed", wishes: [] };
    }

    return { status: "loaded", wishes: payload.wishes };
  } catch {
    return { status: "failed", wishes: [] };
  }
}
