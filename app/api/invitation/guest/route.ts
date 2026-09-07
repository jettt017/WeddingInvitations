import { NextResponse } from "next/server";

import { resolveArchiveGuest } from "@/lib/local-invitation-repository";

export const dynamic = "force-dynamic";

function normalizeGuestSlug(value: string | null): string {
  return value?.trim().toLocaleLowerCase("en-US") ?? "";
}

export function GET(request: Request) {
  const slug = normalizeGuestSlug(new URL(request.url).searchParams.get("to"));
  const headers = { "Cache-Control": "private, no-store" };

  if (!slug) {
    return NextResponse.json({ error: "Invitation not found." }, { status: 404, headers });
  }

  const guest = resolveArchiveGuest(slug);
  if (!guest) {
    return NextResponse.json({ error: "Invitation not found." }, { status: 404, headers });
  }

  return NextResponse.json(
    {
      guest: {
        ...guest,
      },
    },
    { headers }
  );
}
