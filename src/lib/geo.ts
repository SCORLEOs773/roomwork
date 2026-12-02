import type { Job, Room } from "../types";
import type { AppTimetable } from "./timetable";
import { weeklyLimit } from "./timetable";

export interface LatLng {
  lat: number;
  lng: number;
}

const DETOUR = 1.3;
const MODES = [
  { mode: "walk", speed: 4.8, overhead: 0 },
  { mode: "bike", speed: 15, overhead: 2 },
  { mode: "bus", speed: 18, overhead: 8 },
] as const;

export function distanceKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function commute(a: LatLng, b: LatLng) {
  const km = distanceKm(a, b) * DETOUR;
  let best: { minutes: number; mode: "walk" | "bike" | "bus" } = {
    minutes: Infinity,
    mode: "walk",
  };
  for (const m of MODES) {
    const minutes = Math.round(m.overhead + (km / m.speed) * 60);
    if (minutes < best.minutes) best = { minutes, mode: m.mode };
  }
  return best;
}

export function radiusKmForMinutes(minutes: number): number {
  return Math.max(
    ...MODES.map(
      (m) => (Math.max(0, minutes - m.overhead) * m.speed) / 60 / DETOUR,
    ),
  );
}

export function jobsNearRoom(
  room: Room,
  jobs: Job[],
  maxMinutes: number,
): Job[] {
  return jobs.filter((j) => commute(room, j).minutes <= maxMinutes);
}

export function shiftClashes(
  s: Job["shifts"][number],
  tt: AppTimetable,
): boolean {
  if (s.day === 5) return !tt.sat;
  if (s.day === 6) return !tt.sun;
  for (let h = s.start; h < s.end; h++) {
    if (tt.lectures.includes(`${s.day}-${h}`)) return true;
  }
  return false;
}

export function jobFits(job: Job, tt: AppTimetable): boolean {
  if (job.hoursPerWeek > Math.min(tt.maxHours, weeklyLimit(tt))) return false;
  return job.shifts.every((s) => !shiftClashes(s, tt));
}
