import { Link } from "react-router-dom";
import { Briefcase, Check, Clock } from "lucide-react";
import type { Job } from "../types";
import { useApp } from "../context/useApp";
import { jobFits } from "../lib/geo";

interface Props {
  job: Job;
  minutes: number;
}

export default function JobCard({ job, minutes }: Props) {
  const { timetable } = useApp();
  const fits = jobFits(job, timetable);

  return (
    <Link
      to={`/jobs/${job.id}`}
      className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
        <Briefcase size={22} />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <h3 className="truncate text-sm font-semibold">{job.title}</h3>
        <p className="truncate text-xs text-slate-500">
          {job.employer} · {job.area}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span>€{job.payPerHour.toFixed(2)}/h</span>
          <span>{job.hoursPerWeek} h/week</span>
          <span className="flex items-center gap-1">
            <Clock size={13} /> {minutes} min
          </span>
          {fits && (
            <span className="flex items-center gap-1 font-medium text-emerald-700">
              <Check size={13} /> Fits timetable
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
