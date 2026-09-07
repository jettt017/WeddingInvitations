import { NextResponse } from "next/server";

import { listArchiveWishes } from "@/lib/local-invitation-repository";

export const dynamic = "force-dynamic";

function resolveLimit(value: string | null): number {
  const parsed = Number.parseInt(value ?? "", 10);
  if (!Number.isFinite(parsed)) return 50;
  return Math.max(1, Math.min(parsed, 100));
}

export function GET(request: Request) {
  const limit = resolveLimit(new URL(request.url).searchParams.get("limit"));

  return NextResponse.json(
    { wishes: listArchiveWishes(limit) },
    { headers: { "Cache-Control": "public, max-age=300, s-maxage=300" } }
  );
}
