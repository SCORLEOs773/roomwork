import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Bookmark } from "lucide-react";
import { useApp } from "../context/useApp";
import { rooms } from "../data/rooms";
import { jobs } from "../data/jobs";
import { commute, jobsNearRoom } from "../lib/geo";
import { weeklyLimit } from "../lib/timetable";
import { addDays, fmtShort, startOfWeek, toISO } from "../lib/dates";
import { useLocalStorage } from "../lib/useLocalStorage";
import RoomCard from "../components/RoomCard";
import JobCard from "../components/JobCard";

interface Shift {
  id: string;
  date: string;
  label: string;
  hours: number;
}

function seedShifts(): Shift[] {
  const mon = startOfWeek(new Date());
  return [
    {
      id: "s1",
      date: toISO(addDays(mon, -5)),
      label: "Café assistant",
      hours: 6,
    },
    {
      id: "s2",
      date: toISO(addDays(mon, -12)),
      label: "Café assistant",
      hours: 8,
    },
    {
      id: "s3",
      date: toISO(addDays(mon, -19)),
      label: "Café assistant",
      hours: 12,
    },
    {
      id: "s4",
      date: toISO(addDays(mon, 0)),
      label: "Café assistant",
      hours: 5,
    },
  ];
}

function sumBetween(shifts: Shift[], from: Date, to: Date): number {
  const a = toISO(from);
  const b = toISO(to);
  return shifts
    .filter((s) => s.date >= a && s.date < b)
    .reduce((t, s) => t + s.hours, 0);
}

function HoursTab() {
  const { timetable, savedJobs } = useApp();
  const [shifts, setShifts] = useLocalStorage<Shift[]>(
    "rw-shifts",
    seedShifts(),
  );
  const limit = weeklyLimit(timetable);

  const savedJobList = jobs.filter((j) => savedJobs.includes(j.id));
  const [label, setLabel] = useState(savedJobList[0]?.title ?? "Other job");
  const [date, setDate] = useState(toISO(new Date()));
  const [hours, setHours] = useState("4");
  const [open, setOpen] = useState(false);

  const monday = startOfWeek(new Date());
  const thisWeek = sumBetween(shifts, monday, addDays(monday, 7));
  const over = thisWeek > limit;
  const weeks = [3, 2, 1, 0].map((i) => {
    const start = addDays(monday, -7 * i);
    return { start, total: sumBetween(shifts, start, addDays(start, 7)) };
  });
  const scaleMax = Math.max(limit, ...weeks.map((w) => w.total));

  function addShift(e: FormEvent) {
    e.preventDefault();
    const h = Number(hours);
    if (!h || h <= 0 || h > 16) return;
    setShifts((prev) => [
      ...prev,
      { id: crypto.randomUUID(), date, label, hours: h },
    ]);
    setOpen(false);
  }

  const recent = [...shifts]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-semibold">This week</h2>
          <span
            className={`text-sm font-medium ${over ? "text-rose-600" : "text-slate-700"}`}
          >
            {thisWeek} / {limit} h
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full ${over ? "bg-rose-500" : "bg-brand-500"}`}
            style={{ width: `${Math.min(100, (thisWeek / limit) * 100)}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          {over
            ? "You have logged more than your weekly limit. Check the official guidance and speak to your employer."
            : `${Math.max(0, limit - thisWeek)} hours left this week. Limit shown for ${timetable.holiday ? "holiday period" : "term time"}.`}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="font-semibold">Last 4 weeks</h2>
        <div
          className="mt-3 flex h-36 items-end gap-3"
          role="img"
          aria-label="Hours worked in the last four weeks"
        >
          {weeks.map((w, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-xs text-slate-600">{w.total} h</span>
              <div className="flex w-full flex-1 items-end">
                <div
                  className={`w-full rounded-t-md ${w.total > limit ? "bg-rose-400" : "bg-brand-500"}`}
                  style={{
                    height: `${(w.total / scaleMax) * 100}%`,
                    minHeight: w.total ? 4 : 0,
                  }}
                />
              </div>
              <span className="text-[11px] text-slate-500">
                {w.start.toLocaleDateString("en-IE", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Recent shifts</h2>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1 rounded-full border border-brand-600 px-3 py-1.5 text-sm font-medium text-brand-700"
          >
            <Plus size={16} /> Log a shift
          </button>
        </div>

        {open && (
          <form
            onSubmit={addShift}
            className="mt-3 space-y-3 rounded-xl bg-slate-50 p-3"
          >
            <label className="block text-sm">
              Job
              <select
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
              >
                {savedJobList.map((j) => (
                  <option key={j.id}>{j.title}</option>
                ))}
                <option>Other job</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                Date
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                />
              </label>
              <label className="block text-sm">
                Hours
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="16"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                />
              </label>
            </div>
            <button className="w-full rounded-xl bg-brand-600 py-2.5 font-semibold text-white">
              Add shift
            </button>
          </form>
        )}

        {recent.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No shifts logged yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-200">
            {recent.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between py-2 text-sm"
              >
                <span>
                  {s.label} · {fmtShort(s.date)}
                </span>
                <span className="flex items-center gap-3">
                  {s.hours} h
                  <button
                    onClick={() =>
                      setShifts((p) => p.filter((x) => x.id !== s.id))
                    }
                    aria-label={`Delete shift on ${fmtShort(s.date)}`}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Saved() {
  const { user, origin, maxCommute, savedRooms, savedJobs } = useApp();
  const [tab, setTab] = useState<"rooms" | "jobs" | "hours">("rooms");

  if (!user) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <Bookmark className="mx-auto text-brand-500" size={32} />
        <h1 className="mt-3 text-xl font-bold">Your saved rooms and jobs</h1>
        <p className="mt-1 text-sm text-slate-600">
          Create a free account to save listings and track your working hours.
        </p>
        <Link
          to="/signup?next=/saved"
          className="mt-5 block rounded-xl bg-brand-600 py-3 font-semibold text-white"
        >
          Create account or log in
        </Link>
        <Link
          to="/explore"
          className="mt-3 block text-sm text-slate-500 underline"
        >
          Keep browsing as guest
        </Link>
      </div>
    );
  }

  const roomList = rooms.filter((r) => savedRooms.includes(r.id));
  const jobList = jobs.filter((j) => savedJobs.includes(j.id));

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Saved</h1>
      <div className="flex gap-2" role="tablist">
        {(["rooms", "jobs", "hours"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-full border px-4 py-1.5 text-sm capitalize ${
              tab === t
                ? "border-brand-700 bg-brand-900 text-white"
                : "border-slate-300 bg-white text-slate-700"
            }`}
          >
            {t}
            {t === "rooms"
              ? ` (${roomList.length})`
              : t === "jobs"
                ? ` (${jobList.length})`
                : ""}
          </button>
        ))}
      </div>

      {tab === "rooms" &&
        (roomList.length === 0 ? (
          <Empty text="No saved rooms yet." to="/search" cta="Browse rooms" />
        ) : (
          <div className="space-y-3">
            {roomList.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                minutes={commute(origin, room).minutes}
                nearbyJobs={jobsNearRoom(room, jobs, maxCommute).length}
                horizontal
              />
            ))}
          </div>
        ))}

      {tab === "jobs" &&
        (jobList.length === 0 ? (
          <Empty text="No saved jobs yet." to="/jobs" cta="Find jobs" />
        ) : (
          <div className="space-y-3">
            {jobList.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                minutes={commute(origin, job).minutes}
              />
            ))}
          </div>
        ))}

      {tab === "hours" && <HoursTab />}
    </div>
  );
}

function Empty({ text, to, cta }: { text: string; to: string; cta: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
      <p>{text}</p>
      <Link
        to={to}
        className="mt-3 inline-block rounded-lg border border-brand-600 px-4 py-2 font-medium text-brand-700"
      >
        {cta}
      </Link>
    </div>
  );
}
