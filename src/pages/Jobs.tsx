import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Check, CalendarDays } from "lucide-react";
import { useApp } from "../context/useApp";
import { commute, jobFits } from "../lib/geo";
import { jobs } from "../data/jobs";
import JobCard from "../components/JobCard";
import { weeklyLimit } from "../lib/timetable";

export default function Jobs() {
  const { origin, maxCommute, setMaxCommute, timetable } = useApp();
  const [fitsOnly, setFitsOnly] = useState(true);
  const [sort, setSort] = useState<"commute" | "pay">("commute");

  const results = useMemo(
    () =>
      jobs
        .map((job) => ({ job, minutes: commute(origin, job).minutes }))
        .filter(
          ({ job, minutes }) =>
            minutes <= maxCommute && (!fitsOnly || jobFits(job, timetable)),
        )
        .sort((a, b) =>
          sort === "commute"
            ? a.minutes - b.minutes
            : b.job.payPerHour - a.job.payPerHour,
        ),
    [origin, maxCommute, fitsOnly, sort, timetable],
  );

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold">Jobs that fit</h1>
          <p className="text-sm text-slate-600">
            {results.length} jobs within {maxCommute} min of {origin.name} ·
            limit {weeklyLimit(timetable)} h/week
          </p>
        </div>
        <Link
          to="/timetable"
          className="flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
        >
          <CalendarDays size={16} /> Edit timetable
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFitsOnly(!fitsOnly)}
          aria-pressed={fitsOnly}
          className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm ${
            fitsOnly
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-slate-300 bg-white text-slate-700"
          }`}
        >
          {fitsOnly && <Check size={14} />} Fits my timetable
        </button>
        {[10, 20, 30].map((m) => (
          <button
            key={m}
            onClick={() => setMaxCommute(m)}
            className={`rounded-full border px-3 py-1.5 text-sm ${
              maxCommute === m
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-slate-300 bg-white text-slate-700"
            }`}
          >
            ≤ {m} min
          </button>
        ))}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "commute" | "pay")}
          aria-label="Sort jobs"
          className="ml-auto rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="commute">Nearest first</option>
          <option value="pay">Highest pay</option>
        </select>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          <p>No jobs match your timetable and commute.</p>
          <div className="mt-3 flex justify-center gap-2">
            <button
              onClick={() => setFitsOnly(false)}
              className="rounded-lg border border-slate-300 px-3 py-1.5"
            >
              Show all jobs
            </button>
            <button
              onClick={() => setMaxCommute(30)}
              className="rounded-lg border border-slate-300 px-3 py-1.5"
            >
              Allow 30 min
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {results.map(({ job, minutes }) => (
            <JobCard key={job.id} job={job} minutes={minutes} />
          ))}
        </div>
      )}
    </div>
  );
}
