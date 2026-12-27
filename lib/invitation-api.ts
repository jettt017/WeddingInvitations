export interface VisibleWish {
  senderName: string;
  message: string;
  createdAt: string;
}

export type WishesResult =
  | { status: "loaded"; wishes: VisibleWish[] }
  | { status: "failed"; wishes: [] };

export type InvitationFetch = (input: string) => Promise<Response>;

function isVisibleWish(value: unknown): value is VisibleWish {
  if (!value || typeof value !== "object") return false;

  const wish = value as Partial<VisibleWish>;
  return (
    typeof wish.senderName === "string" &&
    typeof wish.message === "string" &&
    typeof wish.createdAt === "string"
  );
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
