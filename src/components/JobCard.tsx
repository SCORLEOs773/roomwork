import { Link } from "react-router-dom";
import { Check, Clock, BadgeCheck } from "lucide-react";
import type { Job } from "../types";
import { useApp } from "../context/useApp";
import { jobFits } from "../lib/geo";
import { weeklyLimit } from "../lib/timetable";
import { avatarFor } from "../lib/visual";

interface Props {
  job: Job;
  minutes: number;
}

export default function JobCard({ job, minutes }: Props) {
  const { timetable } = useApp();
  const fits = jobFits(job, timetable);
  const limit = weeklyLimit(timetable);
  const pct = Math.min(100, Math.round((job.hoursPerWeek / limit) * 100));
  const av = avatarFor(job.employer);

  return (
    <Link
      to={`/jobs/${job.id}`}
      className="group flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-extrabold"
        style={{ background: av.bg, color: av.fg }}
        aria-hidden="true"
      >
        {job.employer[0]}
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-semibold group-hover:text-brand-700">
            {job.title}
          </h3>
          <span className="shrink-0 text-sm font-bold text-brand-700">
            €{job.payPerHour.toFixed(2)}
            <span className="text-xs font-medium text-slate-500">/h</span>
          </span>
        </div>
        <p className="flex items-center gap-1 truncate text-xs text-slate-500">
          {job.employer} · {job.area}
          {job.employerVerified && (
            <BadgeCheck
              size={14}
              className="shrink-0 text-emerald-600"
              aria-label="Employer verified"
            />
          )}
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-slate-600">
            <Clock size={12} /> {minutes} min
          </span>
          {fits && (
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 font-medium text-emerald-700">
              <Check size={12} /> Fits timetable
            </span>
          )}
        </div>
        <div>
          <div className="text-[11px] text-slate-500">
            {job.hoursPerWeek} of {limit} h / week
          </div>
          <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
