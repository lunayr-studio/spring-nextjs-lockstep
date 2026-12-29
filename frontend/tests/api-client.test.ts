import assert from "node:assert/strict";
import test from "node:test";
import { createProject, fetchProjects } from "../src/lib/api-client";

test("fetchProjects and createProject send expected contract requests", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; method: string; body?: string }> = [];

  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    calls.push({
      url,
      method: init?.method ?? "GET",
      body: typeof init?.body === "string" ? init.body : undefined,
    });

    if (init?.method === "POST") {
      return new Response(
        JSON.stringify({
          id: "00000000-0000-0000-0000-000000000001",
          name: "Contract Gateway",
          status: "IN_DELIVERY",
          createdAt: "2026-12-29T12:00:00Z",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(JSON.stringify([]), { status: 200, headers: { "Content-Type": "application/json" } });
  }) as typeof fetch;

  try {
    const list = await fetchProjects();
    assert.deepEqual(list, []);

    const created = await createProject({ name: "Contract Gateway", status: "IN_DELIVERY" });
    assert.equal(created.name, "Contract Gateway");
    assert.equal(created.status, "IN_DELIVERY");
    assert.equal(calls[0]?.method, "GET");
    assert.equal(calls[1]?.method, "POST");
    assert.ok(calls[1]?.url.endsWith("/api/v1/projects"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});
