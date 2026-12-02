export interface AppTimetable {
  lectures: string[]; // "day-hour", e.g. "0-10" = Monday 10:00-11:00
  sat: boolean;
  sun: boolean;
  maxHours: number;
}

export const defaultTimetable: AppTimetable = {
  lectures: ["0-10", "0-11", "1-9", "1-10", "3-10", "3-11", "3-12"],
  sat: true,
  sun: true,
  maxHours: 20,
};
