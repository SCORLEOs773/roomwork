import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Place } from "../lib/places";
import type { AppTimetable } from "../lib/timetable";

export type ViewMode = "rooms" | "jobs" | "both";

export interface AppState {
  origin: Place;
  setOrigin: Dispatch<SetStateAction<Place>>;
  maxCommute: number;
  setMaxCommute: Dispatch<SetStateAction<number>>;
  view: ViewMode;
  setView: Dispatch<SetStateAction<ViewMode>>;
  timetable: AppTimetable;
  setTimetable: Dispatch<SetStateAction<AppTimetable>>;
  savedRooms: string[];
  savedJobs: string[];
  toggleRoom: (id: string) => void;
  toggleJob: (id: string) => void;
  user: { name: string } | null;
  setUser: Dispatch<SetStateAction<{ name: string } | null>>;
}

export const AppContext = createContext<AppState | null>(null);
