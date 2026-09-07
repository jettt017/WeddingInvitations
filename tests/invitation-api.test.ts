import assert from "node:assert/strict";
import test from "node:test";

type InvitationApiModule = typeof import("../lib/invitation-api.ts");

async function loadInvitationApi(): Promise<InvitationApiModule> {
  return import("../lib/invitation-api.ts");
}

function response(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

test("guest resolution uses a local endpoint and only sends the requested slug", async () => {
  const api = await loadInvitationApi();
  const requests: string[] = [];

  const result = await api.resolveInvitationGuest("  RINA-FAJAR  ", async (input) => {
    requests.push(input);
    return response({
      guest: {
        slug: "rina-fajar",
        displayName: "Rina & Fajar",
        maxGuests: 2,
        hasRsvp: true,
        hasWish: false,
      },
    });
  });

  assert.deepEqual(requests, ["/api/invitation/guest?to=rina-fajar"]);
  assert.deepEqual(result, {
    status: "found",
    guest: {
      slug: "rina-fajar",
      displayName: "Rina & Fajar",
      maxGuests: 2,
      hasRsvp: true,
      hasWish: false,
    },
  });
});

test("blank, unknown, and unavailable local invitations remain distinguishable", async () => {
  const api = await loadInvitationApi();

  assert.deepEqual(await api.resolveInvitationGuest("   ", async () => response({})), {
    status: "missing",
  });
  assert.deepEqual(await api.resolveInvitationGuest("unknown", async () => response({}, 404)), {
    status: "missing",
  });
  assert.deepEqual(await api.resolveInvitationGuest("rina", async () => response({}, 500)), {
    status: "failed",
  });
});

test("visible wishes load from the archive endpoint and reject malformed responses", async () => {
  const api = await loadInvitationApi();
  const requests: string[] = [];

  const loaded = await api.listVisibleWishes(25, async (input) => {
    requests.push(input);
    return response({
      wishes: [
        {
          id: "wish-1",
          senderName: "Rina",
          message: "Semoga bahagia selalu.",
          createdAt: "2026-08-01T00:00:00.000Z",
        },
      ],
    });
  });

  assert.deepEqual(requests, ["/api/invitation/wishes?limit=25"]);
  assert.deepEqual(loaded, {
    status: "loaded",
    wishes: [
      {
        id: "wish-1",
        senderName: "Rina",
        message: "Semoga bahagia selalu.",
        createdAt: "2026-08-01T00:00:00.000Z",
      },
    ],
  });
  assert.deepEqual(await api.listVisibleWishes(10, async () => response({ wishes: [{}] })), {
    status: "failed",
    wishes: [],
  });
});
