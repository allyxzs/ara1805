// core.ts — Bike Commute Planner maths. Pure functions, zero dependencies.
// Adjusted speed corrects cruising speed for climbing, headwind and rain.

export interface RideInput {
  distance_km: number;
  speed_kmh: number;
  elevation_m: number;
  temperature_c: number;
  rain: boolean;
  wind_kmh: number;
  arrive_by: string;
  night: boolean;
}

export interface Split { km: number; min: number; }

export interface RideResult {
  adjusted_speed_kmh: number;
  ride_min: number;
  leave_by: string;
  arrive_by: string;
  calories_kcal: number;
  effort: "easy" | "moderate" | "hard";
  gear: string[];
  splits: Split[];
}

const round2 = (v: number): number => Math.round(v * 100) / 100;

function parseTime(s: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(s || "");
  if (!m) throw new Error("arrive_by must be HH:MM");
  const h = Number(m[1]), min = Number(m[2]);
  if (h > 23 || min > 59) throw new Error("arrive_by must be HH:MM");
  return h * 60 + min;
}

function fmtTime(totalMin: number): string {
  const t = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60), m = t % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}

export function planRide(input: RideInput): RideResult {
  const { distance_km, speed_kmh, elevation_m, temperature_c, rain, wind_kmh } = input;
  if (!(distance_km > 0) || distance_km > 300) throw new Error("distance_km must be between 0 and 300");
  if (!(speed_kmh > 0) || speed_kmh > 60) throw new Error("speed_kmh must be between 0 and 60");
  if (elevation_m < 0 || wind_kmh < 0) throw new Error("elevation_m and wind_kmh cannot be negative");
  const arriveMin = parseTime(input.arrive_by);

  const climbFactor = 1 / (1 + elevation_m / (distance_km * 100));
  const windFactor = Math.max(0.8, 1 - Math.max(0, wind_kmh - 10) * 0.004);
  const rainFactor = rain ? 0.9 : 1;
  const adjusted = speed_kmh * climbFactor * windFactor * rainFactor;
  const rideMin = distance_km / adjusted * 60 + 5 + (rain ? 5 : 0);
  const leaveBy = fmtTime(arriveMin - rideMin - 10);
  const calories = distance_km * 28 * (1 + elevation_m / 500);
  const climbPerKm = elevation_m / distance_km;
  const effort = (adjusted >= 22 || climbPerKm >= 25) ? "hard"
    : (adjusted >= 16 || climbPerKm >= 10) ? "moderate" : "easy";

  const gear = ["helmet", "lock"];
  if (input.night || rain) gear.push("lights");
  if (rain) gear.push("rain_jacket");
  if (distance_km > 6 || temperature_c > 26) gear.push("water");
  if (distance_km > 10) gear.push("repair_kit");
  if (temperature_c < 10) gear.push("gloves");
  if (temperature_c > 24 && !rain) gear.push("sunscreen");

  const splits: Split[] = [1, 2, 3, 4].map((q) => ({
    km: round2(distance_km * q / 4),
    min: round2(rideMin * q / 4),
  }));

  return {
    adjusted_speed_kmh: round2(adjusted),
    ride_min: round2(rideMin),
    leave_by: leaveBy,
    arrive_by: fmtTime(arriveMin),
    calories_kcal: round2(calories),
    effort, gear, splits,
  };
}

export const DEMO_INPUT: RideInput = {
  distance_km: 8.5, speed_kmh: 18, elevation_m: 60, temperature_c: 21,
  rain: false, wind_kmh: 10, arrive_by: "08:30", night: false,
};

export function demoText(lang: string): string {
  const headers: Record<string, string> = {
    en: "ARA 1805 Bike Commute Planner — demo (8.5 km, arrive 08:30)",
    pt: "ARA 1805 Bike Commute Planner — demo (8,5 km, chegar 08:30)",
    es: "ARA 1805 Bike Commute Planner — demo (8,5 km, llegar 08:30)",
  };
  const r = planRide(DEMO_INPUT);
  return (headers[lang] || headers.en) + "\n"
    + `leave by ${r.leave_by}, ride ${r.ride_min.toFixed(0)} min at ${r.adjusted_speed_kmh.toFixed(1)} km/h adjusted\n`
    + `calories ${r.calories_kcal.toFixed(0)} kcal, effort ${r.effort}\n`
    + `gear: ${r.gear.join(", ")}\n`;
}

export interface Bar { label: string; value: number; display: string; }

export function chartBars(): Bar[] {
  const r = planRide(DEMO_INPUT);
  return r.splits.map((s, i) => ({
    label: `Q${i + 1}`, value: s.km, display: `${s.km.toFixed(1)} km`,
  }));
}
