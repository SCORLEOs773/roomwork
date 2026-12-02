import { Link } from "react-router-dom";
import { Briefcase, Check, Clock, BadgeCheck } from "lucide-react";
import type { Job } from "../types";
import { useApp } from "../context/useApp";
import { jobFits } from "../lib/geo";
import { weeklyLimit } from "../lib/timetable";

interface Props {
  job: Job;
  minutes: number;
}

export default function JobCard({ job, minutes }: Props) {
  const { timetable } = useApp();
  const fits = jobFits(job, timetable);
  const limit = weeklyLimit(timetable);
  const pct = Math.min(100, Math.round((job.hoursPerWeek / limit) * 100));

  return (
    <Link
      to={`/jobs/${job.id}`}
      className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
        <Briefcase size={22} />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-semibold">{job.title}</h3>
          <span className="flex shrink-0 items-center gap-1 text-xs text-slate-600">
            <Clock size={13} /> {minutes} min
          </span>
        </div>
        <p className="flex items-center gap-1 truncate text-xs text-slate-500">
          {job.employer} · {job.area}
          {job.employerVerified && (
            <BadgeCheck
              size={14}
              className="text-emerald-600"
              aria-label="Employer verified"
            />
          )}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span>€{job.payPerHour.toFixed(2)}/h</span>
          {fits && (
            <span className="flex items-center gap-1 font-medium text-emerald-700">
              <Check size={13} /> Fits timetable
            </span>
          )}
        </div>
        <div>
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>
              {job.hoursPerWeek} of {limit} h / week
            </span>
          </div>
          <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-brand-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
