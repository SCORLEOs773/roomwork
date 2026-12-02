import { useState } from "react";
import { X } from "lucide-react";
import type { RoomType } from "../types";

export interface RoomFilters {
  searchingAs: "solo" | "group";
  minBudget: number;
  maxBudget: number;
  maxCommute: number;
  roomTypes: RoomType[];
}

export const defaultFilters: RoomFilters = {
  searchingAs: "solo",
  minBudget: 400,
  maxBudget: 1500,
  maxCommute: 20,
  roomTypes: [],
};

interface Props {
  initial: RoomFilters;
  onApply: (f: RoomFilters) => void;
  onClose: () => void;
}

const types: RoomType[] = ["single", "double", "ensuite", "shared"];

function chip(active: boolean) {
  return `rounded-full border px-4 py-1.5 text-sm capitalize ${
    active
      ? "border-brand-600 bg-brand-600 text-white"
      : "border-slate-300 bg-white text-slate-700"
  }`;
}

export default function FiltersSheet({ initial, onApply, onClose }: Props) {
  const [f, setF] = useState<RoomFilters>(initial);

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40 md:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
    >
      <div className="w-full max-w-md rounded-t-2xl bg-white p-5 md:rounded-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button onClick={onClose} aria-label="Close filters">
            <X />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          <div>
            <p className="mb-2 text-sm font-medium">Searching as</p>
            <div className="flex gap-2">
              <button
                className={chip(f.searchingAs === "solo")}
                onClick={() => setF({ ...f, searchingAs: "solo" })}
              >
                Just me
              </button>
              <button
                className={chip(f.searchingAs === "group")}
                onClick={() => setF({ ...f, searchingAs: "group" })}
              >
                Group
              </button>
            </div>
            {f.searchingAs === "group" && (
              <p className="mt-1 text-xs text-slate-500">
                Showing rooms suitable for friends searching together.
              </p>
            )}
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">
              Budget: €{f.minBudget} – €{f.maxBudget} / month
            </p>
            <label className="text-xs text-slate-500">Minimum</label>
            <input
              type="range"
              min={400}
              max={1500}
              step={10}
              value={f.minBudget}
              className="w-full"
              onChange={(e) =>
                setF({
                  ...f,
                  minBudget: Math.min(Number(e.target.value), f.maxBudget),
                })
              }
            />
            <label className="text-xs text-slate-500">Maximum</label>
            <input
              type="range"
              min={400}
              max={1500}
              step={10}
              value={f.maxBudget}
              className="w-full"
              onChange={(e) =>
                setF({
                  ...f,
                  maxBudget: Math.max(Number(e.target.value), f.minBudget),
                })
              }
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Max commute</p>
            <div className="flex gap-2">
              {[10, 20, 30].map((m) => (
                <button
                  key={m}
                  className={chip(f.maxCommute === m)}
                  onClick={() => setF({ ...f, maxCommute: m })}
                >
                  {m} min
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Room type</p>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => {
                const on = f.roomTypes.includes(t);
                return (
                  <button
                    key={t}
                    className={chip(on)}
                    onClick={() =>
                      setF({
                        ...f,
                        roomTypes: on
                          ? f.roomTypes.filter((x) => x !== t)
                          : [...f.roomTypes, t],
                      })
                    }
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => setF(defaultFilters)}
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium"
          >
            Reset
          </button>
          <button
            onClick={() => onApply(f)}
            className="flex-1 rounded-xl bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
