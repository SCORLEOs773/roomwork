import { useMemo, useState } from "react";
import {
  Search as SearchIcon,
  SlidersHorizontal,
  LayoutGrid,
  List,
} from "lucide-react";
import { useApp } from "../context/useApp";
import { commute, jobsNearRoom } from "../lib/geo";
import { rooms } from "../data/rooms";
import { jobs } from "../data/jobs";
import RoomCard from "../components/RoomCard";
import FiltersSheet, { defaultFilters } from "../components/FiltersSheet";
import type { RoomFilters } from "../components/FiltersSheet";

export default function Search() {
  const { origin, maxCommute, setMaxCommute } = useApp();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<RoomFilters>({
    ...defaultFilters,
    maxCommute,
  });
  const [showFilters, setShowFilters] = useState(false);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [onlyNew, setOnlyNew] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rooms
      .map((room) => ({ room, minutes: commute(origin, room).minutes }))
      .filter(({ room, minutes }) => {
        if (q && !`${room.title} ${room.area}`.toLowerCase().includes(q))
          return false;
        if (room.rent < filters.minBudget || room.rent > filters.maxBudget)
          return false;
        if (minutes > maxCommute) return false;
        if (
          filters.roomTypes.length &&
          !filters.roomTypes.includes(room.roomType)
        )
          return false;
        if (filters.searchingAs === "group" && !room.groupFriendly)
          return false;
        if (onlyNew && room.addedDaysAgo > 7) return false;
        return true;
      })
      .sort((a, b) =>
        onlyNew
          ? a.room.addedDaysAgo - b.room.addedDaysAgo
          : a.minutes - b.minutes,
      );
  }, [query, filters, maxCommute, origin, onlyNew]);

  const activeCount =
    (filters.searchingAs === "group" ? 1 : 0) +
    (filters.minBudget !== defaultFilters.minBudget ||
    filters.maxBudget !== defaultFilters.maxBudget
      ? 1
      : 0) +
    (filters.roomTypes.length ? 1 : 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search rooms near ${origin.name}`}
            aria-label="Search rooms"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3"
          />
        </div>
        <button
          onClick={() => setShowFilters(true)}
          className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium"
        >
          <SlidersHorizontal size={18} /> Filters
          {activeCount > 0 && (
            <span className="rounded-full bg-brand-600 px-2 text-xs text-white">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setOnlyNew(!onlyNew)}
          className={`rounded-full border px-3 py-1.5 text-sm ${
            onlyNew
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-slate-300 bg-white text-slate-700"
          }`}
        >
          New this week
        </button>
        <span className="text-sm text-slate-500">
          {results.length} rooms within {maxCommute} min of {origin.name}
        </span>
        <div className="ml-auto flex rounded-lg bg-slate-200 p-1">
          <button
            aria-label="Grid view"
            onClick={() => setLayout("grid")}
            className={`rounded-md p-1.5 ${layout === "grid" ? "bg-white shadow-sm" : ""}`}
          >
            <LayoutGrid size={18} />
          </button>
          <button
            aria-label="List view"
            onClick={() => setLayout("list")}
            className={`rounded-md p-1.5 ${layout === "list" ? "bg-white shadow-sm" : ""}`}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
          No rooms match. Try widening your budget or commute.
        </div>
      ) : (
        <div
          className={
            layout === "grid"
              ? "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
              : "space-y-3"
          }
        >
          {results.map(({ room, minutes }) => (
            <RoomCard
              key={room.id}
              room={room}
              minutes={minutes}
              nearbyJobs={jobsNearRoom(room, jobs, maxCommute).length}
              horizontal={layout === "list"}
            />
          ))}
        </div>
      )}

      {showFilters && (
        <FiltersSheet
          initial={{ ...filters, maxCommute }}
          onClose={() => setShowFilters(false)}
          onApply={(f) => {
            setFilters(f);
            setMaxCommute(f.maxCommute);
            setShowFilters(false);
          }}
        />
      )}
    </div>
  );
}
