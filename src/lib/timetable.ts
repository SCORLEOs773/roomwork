export interface AppTimetable {
  lectures: string[]; // "day-hour", e.g. "0-10" = Monday 10:00-11:00
  sat: boolean;
  sun: boolean;
  maxHours: number; // the student's own preference
  holiday?: boolean; // true = holiday period (40 h limit), false/undefined = term (20 h)
}

export const defaultTimetable: AppTimetable = {
  lectures: ["0-10", "0-11", "1-9", "1-10", "3-10", "3-11", "3-12"],
  sat: true,
  sun: true,
  maxHours: 20,
  holiday: false,
};

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function weeklyLimit(tt: AppTimetable): number {
  return tt.holiday ? 40 : 20;
}

export function fmtHour(h: number): string {
  return `${String(h % 24).padStart(2, "0")}:00`;
}
