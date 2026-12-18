import { test } from "node:test";
import assert from "node:assert/strict";
import { planRide, DEMO_INPUT } from "../src/core.ts";

test("demo ride numbers", () => {
  const r = planRide(DEMO_INPUT);
  assert.ok(Math.abs(r.adjusted_speed_kmh - 16.8) < 0.15, String(r.adjusted_speed_kmh));
  assert.ok(Math.abs(r.ride_min - 35.3) < 0.6, String(r.ride_min));
  assert.equal(r.leave_by, "07:45");
  assert.ok(Math.abs(r.calories_kcal - 266.6) < 1);
  assert.equal(r.splits.length, 4);
  assert.ok(r.gear.includes("water"));
  assert.ok(!r.gear.includes("lights"));
});

test("rain and night add gear and time", () => {
  const dry = planRide(DEMO_INPUT);
  const wet = planRide({ ...DEMO_INPUT, rain: true, night: true });
  assert.ok(wet.ride_min > dry.ride_min);
  assert.ok(wet.gear.includes("lights") && wet.gear.includes("rain_jacket"));
});

test("validation", () => {
  assert.throws(() => planRide({ ...DEMO_INPUT, distance_km: 0 }));
  assert.throws(() => planRide({ ...DEMO_INPUT, arrive_by: "25:00" }));
});
