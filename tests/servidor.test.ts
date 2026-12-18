import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handle } from "../src/servidor.ts";

test("health, demo and plan endpoints", async () => {
  const server = createServer(handle);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.agente, "ara1805");
    assert.equal(health.porta, 18050);
    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(demo.leave_by, "07:45");
    const res = await fetch(base + "/api/plan", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({"distance_km": 8.5, "speed_kmh": 18, "elevation_m": 60, "temperature_c": 21, "rain": false, "wind_kmh": 10, "arrive_by": "08:30", "night": false}),
    });
    assert.equal(res.status, 200);
    const bad = await fetch(base + "/api/plan", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
    });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
