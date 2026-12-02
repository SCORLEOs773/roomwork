import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { rooms } from "../data/rooms";
import { jobs } from "../data/jobs";
import { useApp } from "../context/useApp";
import { commute, jobFits } from "../lib/geo";
import { useRequireAccount } from "../lib/useRequireAccount";
import type { Room } from "../types";

function CostEditor({ room }: { room: Room }) {
  const { maxCommute, timetable } = useApp();
  const requireAccount = useRequireAccount();
  const [vals, setVals] = useState({
    rent: room.rent,
    bills: room.bills,
    wifi: room.wifi,
    transport: room.transport,
  });
  const [saved, setSaved] = useState(false);

  const total = vals.rent + vals.bills + vals.wifi + vals.transport;

  const best = jobs
    .filter(
      (j) => commute(room, j).minutes <= maxCommute && jobFits(j, timetable),
    )
    .sort(
      (a, b) => b.payPerHour * b.hoursPerWeek - a.payPerHour * a.hoursPerWeek,
    )[0];
  const monthlyIncome = best
    ? Math.round((best.payPerHour * best.hoursPerWeek * 52) / 12)
    : 0;

  const rows: { key: keyof typeof vals; label: string }[] = [
    { key: "rent", label: "Rent" },
    { key: "bills", label: "Bills (electricity, heating)" },
    { key: "wifi", label: "Wi-Fi" },
    { key: "transport", label: "Transport" },
  ];

  return (
    <div className="space-y-4">
      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {rows.map(({ key, label }) => (
          <label
            key={key}
            className="flex items-center justify-between px-4 py-3 text-sm"
          >
            <span>{label}</span>
            <span className="flex items-center gap-1">
              €
              <input
                type="number"
                min={0}
                value={vals[key]}
                onChange={(e) =>
                  setVals({ ...vals, [key]: Number(e.target.value) || 0 })
                }
                className="w-24 rounded-md border border-slate-300 px-2 py-1 text-right"
              />
            </span>
          </label>
        ))}
        <div className="flex items-center justify-between px-4 py-4 text-lg font-bold">
          <span>Total per month</span>
          <span className="text-brand-700">€{total}</span>
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-brand-500 bg-brand-50 p-4 text-sm text-slate-700">
        {best ? (
          <>
            A part-time job like <strong>{best.title}</strong> (
            {best.hoursPerWeek} h/week at €{best.payPerHour.toFixed(2)}/h) could
            earn roughly <strong>€{monthlyIncome}</strong> a month before tax,
            covering about{" "}
            <strong>
              {Math.min(100, Math.round((monthlyIncome / total) * 100))}%
            </strong>{" "}
            of this total.
          </>
        ) : (
          <>
            No jobs that fit your timetable within {maxCommute} min of this
            room. Try a longer commute or update your timetable.
          </>
        )}
      </div>

      <button
        onClick={() => requireAccount(() => setSaved(true))}
        className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700"
      >
        Save estimate
      </button>
      {saved && (
        <p className="flex items-center gap-2 text-sm text-emerald-700">
          <Check size={16} /> Estimate saved (prototype).
        </p>
      )}
      <p className="text-xs text-slate-400">
        Estimates only. Check real costs with the landlord before you commit.
      </p>
    </div>
  );
}

export default function Cost() {
  const [params, setParams] = useSearchParams();
  const room = rooms.find((r) => r.id === params.get("room")) ?? rooms[0];

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Link
        to={`/rooms/${room.id}`}
        className="text-sm text-slate-600 hover:underline"
      >
        ← Back to room
      </Link>
      <h1 className="text-2xl font-bold">Monthly cost</h1>
      <label className="block text-sm">
        <span className="text-slate-500">Room</span>
        <select
          value={room.id}
          onChange={(e) => setParams({ room: e.target.value })}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
        >
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title} ({r.area})
            </option>
          ))}
        </select>
      </label>
      <CostEditor key={room.id} room={room} />
    </div>
  );
}
