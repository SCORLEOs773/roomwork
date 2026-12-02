import type { ReactNode } from "react";
import { AppContext } from "./AppContext";
import type { ViewMode } from "./AppContext";
import { places } from "../lib/places";
import type { Place } from "../lib/places";
import { defaultTimetable } from "../lib/timetable";
import type { AppTimetable } from "../lib/timetable";
import { useLocalStorage } from "../lib/useLocalStorage";

export default function AppProvider({ children }: { children: ReactNode }) {
  const [origin, setOrigin] = useLocalStorage<Place>("rw-origin", places[0]);
  const [maxCommute, setMaxCommute] = useLocalStorage<number>("rw-commute", 20);
  const [view, setView] = useLocalStorage<ViewMode>("rw-view", "both");
  const [timetable, setTimetable] = useLocalStorage<AppTimetable>(
    "rw-timetable",
    defaultTimetable,
  );
  const [savedRooms, setSavedRooms] = useLocalStorage<string[]>(
    "rw-saved-rooms",
    [],
  );
  const [savedJobs, setSavedJobs] = useLocalStorage<string[]>(
    "rw-saved-jobs",
    [],
  );
  const [user, setUser] = useLocalStorage<{ name: string } | null>(
    "rw-user",
    null,
  );

  const toggle =
    (setter: (fn: (prev: string[]) => string[]) => void) => (id: string) =>
      setter((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );

  return (
    <AppContext.Provider
      value={{
        origin,
        setOrigin,
        maxCommute,
        setMaxCommute,
        view,
        setView,
        timetable,
        setTimetable,
        savedRooms,
        savedJobs,
        toggleRoom: toggle(setSavedRooms),
        toggleJob: toggle(setSavedJobs),
        user,
        setUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
