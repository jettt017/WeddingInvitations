import assert from "node:assert/strict";
import test from "node:test";

type InvitationApiModule = typeof import("../lib/invitation-api.ts");

async function loadInvitationApi(): Promise<InvitationApiModule> {
  return import("../lib/invitation-api.ts");
}

function response(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

test("visible wishes load from the archive endpoint and reject malformed responses", async () => {
  const api = await loadInvitationApi();
  const requests: string[] = [];

  const loaded = await api.listVisibleWishes(25, async (input) => {
    requests.push(input);
    return response({
      wishes: [
        {
          senderName: "Rina",
          message: "Semoga bahagia selalu.",
          createdAt: "2026-08-01",
        },
      ],
    });
  });

  assert.deepEqual(requests, ["/api/invitation/wishes?limit=25"]);
  assert.deepEqual(loaded, {
    status: "loaded",
    wishes: [
      {
        senderName: "Rina",
        message: "Semoga bahagia selalu.",
        createdAt: "2026-08-01",
      },
    ],
  });
  assert.deepEqual(await api.listVisibleWishes(10, async () => response({ wishes: [{}] })), {
    status: "failed",
    wishes: [],
  });
});
