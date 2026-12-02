import { Link } from "react-router-dom";
import { useApp } from "../context/useApp";
import { jobs } from "../data/jobs";
import { jobFits } from "../lib/geo";
import { DAYS, fmtHour, weeklyLimit } from "../lib/timetable";

const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 08:00 - 19:00

function chip(active: boolean) {
  return `rounded-full border px-4 py-1.5 text-sm ${
    active
      ? "border-brand-600 bg-brand-600 text-white"
      : "border-slate-300 bg-white text-slate-700"
  }`;
}

export default function Timetable() {
  const { timetable, setTimetable } = useApp();
  const limit = weeklyLimit(timetable);
  const hourOptions = timetable.holiday ? [10, 20, 30, 40] : [10, 15, 20];
  const effectiveMax = Math.min(timetable.maxHours, limit);
  const fitting = jobs.filter((j) => jobFits(j, timetable)).length;

  function toggleSlot(day: number, hour: number) {
    const key = `${day}-${hour}`;
    setTimetable((t) => ({
      ...t,
      lectures: t.lectures.includes(key)
        ? t.lectures.filter((k) => k !== key)
        : [...t.lectures, key],
    }));
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My timetable</h1>
        <p className="text-sm text-slate-600">
          Tap the hours when you have lectures. We only show jobs whose shifts
          avoid them.
        </p>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3">
        <div className="grid min-w-[420px] grid-cols-[3rem_repeat(5,1fr)] gap-1 text-center text-xs">
          <div />
          {DAYS.slice(0, 5).map((d) => (
            <div key={d} className="py-1 font-semibold text-slate-600">
              {d}
            </div>
          ))}
          {HOURS.map((h) => (
            <div key={h} className="contents">
              <div className="pr-1 pt-2 text-right text-slate-400">
                {fmtHour(h)}
              </div>
              {[0, 1, 2, 3, 4].map((d) => {
                const on = timetable.lectures.includes(`${d}-${h}`);
                return (
                  <button
                    key={d}
                    onClick={() => toggleSlot(d, h)}
                    aria-pressed={on}
                    aria-label={`${DAYS[d]} ${fmtHour(h)} ${on ? "lecture" : "free"}`}
                    className={`h-9 rounded-md border ${
                      on
                        ? "border-brand-600"
                        : "border-dashed border-slate-300 hover:bg-slate-50"
                    }`}
                    style={
                      on
                        ? {
                            backgroundImage:
                              "repeating-linear-gradient(135deg, #c7d2fe 0 4px, #eef2ff 4px 8px)",
                          }
                        : undefined
                    }
                  />
                );
              })}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          <span
            className="mr-1 inline-block h-3 w-3 rounded-sm border border-brand-600 align-middle"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, #c7d2fe 0 3px, #eef2ff 3px 6px)",
            }}
          />
          lecture &nbsp;·&nbsp;
          <span className="mr-1 inline-block h-3 w-3 rounded-sm border border-dashed border-slate-400 align-middle" />
          free to work
        </p>
      </div>

      {/* Weekends */}
      <div>
        <p className="mb-2 text-sm font-medium">Can you work weekends?</p>
        <div className="flex gap-2">
          <button
            className={chip(timetable.sat)}
            aria-pressed={timetable.sat}
            onClick={() => setTimetable((t) => ({ ...t, sat: !t.sat }))}
          >
            Sat
          </button>
          <button
            className={chip(timetable.sun)}
            aria-pressed={timetable.sun}
            onClick={() => setTimetable((t) => ({ ...t, sun: !t.sun }))}
          >
            Sun
          </button>
        </div>
      </div>

      {/* Period */}
      <div>
        <p className="mb-2 text-sm font-medium">Time of year</p>
        <div className="flex gap-2">
          <button
            className={chip(!timetable.holiday)}
            onClick={() => setTimetable((t) => ({ ...t, holiday: false }))}
          >
            Term time
          </button>
          <button
            className={chip(!!timetable.holiday)}
            onClick={() => setTimetable((t) => ({ ...t, holiday: true }))}
          >
            Holiday period
          </button>
        </div>
        <p className="mt-2 rounded-lg bg-brand-50 p-2 text-xs text-brand-900">
          Students on a Stamp 2 permission can usually work up to 20 hours a
          week in term and 40 hours in specified holiday periods. Your current
          limit here is <strong>{limit} hours</strong>. Always check the
          official immigration guidance for your own situation.
        </p>
      </div>

      {/* Hours */}
      <div>
        <p className="mb-2 text-sm font-medium">
          Hours per week you want to work (up to)
        </p>
        <div className="flex flex-wrap gap-2">
          {hourOptions.map((h) => (
            <button
              key={h}
              className={chip(effectiveMax === h)}
              onClick={() => setTimetable((t) => ({ ...t, maxHours: h }))}
            >
              ≤ {h}
            </button>
          ))}
        </div>
      </div>

      <div className="sticky bottom-2 rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-slate-200">
        <Link
          to="/jobs"
          className="block rounded-xl bg-brand-600 py-3 text-center font-semibold text-white hover:bg-brand-700"
        >
          Show jobs that fit ({fitting})
        </Link>
      </div>
    </div>
  );
}
