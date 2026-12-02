import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  BadgeCheck,
  ShieldAlert,
  Check,
  X,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { jobs } from "../data/jobs";
import { rooms } from "../data/rooms";
import { useApp } from "../context/useApp";
import { commute, jobFits, jobsNearRoom, shiftClashes } from "../lib/geo";
import { DAYS, fmtHour, weeklyLimit } from "../lib/timetable";
import { useRequireAccount } from "../lib/useRequireAccount";
import RoomCard from "../components/RoomCard";

export default function JobDetail() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === id);
  const { origin, maxCommute, timetable, savedJobs, toggleJob } = useApp();
  const requireAccount = useRequireAccount();
  const [applyOpen, setApplyOpen] = useState(false);
  const [sent, setSent] = useState(false);

  if (!job) {
    return (
      <div className="p-8 text-center">
        <p>Job not found.</p>
        <Link to="/jobs" className="text-brand-700 underline">
          Back to jobs
        </Link>
      </div>
    );
  }

  const saved = savedJobs.includes(job.id);
  const fits = jobFits(job, timetable);
  const limit = weeklyLimit(timetable);
  const fromOrigin = commute(origin, job);
  const committed = jobs
    .filter((j) => savedJobs.includes(j.id) && j.id !== job.id)
    .reduce((s, j) => s + j.hoursPerWeek, 0);
  const total = committed + job.hoursPerWeek;
  const over = total > limit;
  const earnings = Math.round((job.payPerHour * job.hoursPerWeek * 52) / 12);

  const nearRooms = rooms
    .map((room) => ({ room, minutes: commute(room, job).minutes }))
    .filter((x) => x.minutes <= maxCommute)
    .sort((a, b) => a.minutes - b.minutes)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <Link
          to="/jobs"
          className="flex items-center gap-1 text-sm text-slate-600 hover:underline"
        >
          <ArrowLeft size={18} /> Back
        </Link>
        <button
          onClick={() => requireAccount(() => toggleJob(job.id))}
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save job"}
          className="rounded-full border border-slate-300 bg-white p-2"
        >
          <Heart
            size={20}
            className={saved ? "fill-rose-500 text-rose-500" : "text-slate-600"}
          />
        </button>
      </div>

      <div>
        <h1 className="text-2xl font-bold">{job.title}</h1>
        <p className="flex items-center gap-1 text-sm text-slate-500">
          {job.employer} · {job.area}
          {job.employerVerified ? (
            <BadgeCheck
              size={16}
              className="text-emerald-600"
              aria-label="Employer verified"
            />
          ) : (
            <ShieldAlert
              size={16}
              className="text-amber-600"
              aria-label="Employer not yet verified"
            />
          )}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-lg font-bold text-brand-700">
            €{job.payPerHour.toFixed(2)}
          </p>
          <p className="text-xs text-slate-500">per hour</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-lg font-bold">{job.hoursPerWeek} h</p>
          <p className="text-xs text-slate-500">per week</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-lg font-bold">{fromOrigin.minutes} min</p>
          <p className="text-xs text-slate-500">
            from {origin.name.split(" ")[0]}
          </p>
        </div>
      </div>

      {fits ? (
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-emerald-500 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <Check size={18} /> Fits your timetable
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-amber-500 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          <AlertTriangle size={18} /> Some shifts clash with your lectures or
          availability
        </div>
      )}

      {!job.employerVerified && (
        <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
          This employer is not verified yet. Never pay to get a job, and be
          careful sharing ID documents before you have a written offer.
        </p>
      )}

      {/* Shifts */}
      <section>
        <h2 className="mb-2 text-sm font-semibold">Shifts</h2>
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {job.shifts.map((s, i) => {
            const clash = shiftClashes(s, timetable);
            return (
              <li
                key={i}
                className="flex items-center justify-between px-4 py-3 text-sm"
              >
                <span className="flex items-center gap-2">
                  <Clock size={16} className="text-slate-400" />
                  {DAYS[s.day]} {fmtHour(s.start)} – {fmtHour(s.end)}
                </span>
                {clash ? (
                  <span className="flex items-center gap-1 text-xs font-medium text-amber-700">
                    <X size={14} /> Clash
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <Check size={14} /> Free
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Hours limit */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex justify-between text-sm">
          <span className="font-medium">
            {saved ? "Your saved jobs" : "With this job"}: {total} of {limit} h
            / week
          </span>
          {over && (
            <span className="font-medium text-rose-600">Over the limit</span>
          )}
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full ${over ? "bg-rose-500" : "bg-brand-500"}`}
            style={{ width: `${Math.min(100, (total / limit) * 100)}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Estimated pay about €{earnings} a month before tax. Combined hours
          from all your jobs count toward your limit.
        </p>
      </section>

      <p className="text-sm leading-relaxed text-slate-700">
        {job.description}
      </p>

      {nearRooms.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold">Rooms near this job</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {nearRooms.map(({ room, minutes }) => (
              <RoomCard
                key={room.id}
                room={room}
                minutes={minutes}
                nearbyJobs={jobsNearRoom(room, jobs, maxCommute).length}
              />
            ))}
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-14 z-[500] border-t border-slate-200 bg-white p-3 md:bottom-0">
        <div className="mx-auto max-w-3xl">
          <button
            onClick={() => requireAccount(() => setApplyOpen(true))}
            className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700"
          >
            Apply
          </button>
        </div>
      </div>

      {applyOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40 md:items-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-t-2xl bg-white p-5 md:rounded-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Apply for {job.title}</h2>
              <button
                onClick={() => {
                  setApplyOpen(false);
                  setSent(false);
                }}
                aria-label="Close"
              >
                <X />
              </button>
            </div>
            {sent ? (
              <p className="mt-4 flex items-center gap-2 text-emerald-700">
                <Check size={18} /> Application sent (prototype). The employer
                usually replies within a few days.
              </p>
            ) : (
              <>
                {!fits && (
                  <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">
                    Some shifts clash with your timetable. You may want to
                    mention your availability.
                  </p>
                )}
                <textarea
                  defaultValue={`Hello, I'd like to apply for the ${job.title} role. I'm a student at UCD and I'm available for the shifts listed.`}
                  rows={4}
                  className="mt-3 w-full rounded-lg border border-slate-300 p-3 text-sm"
                />
                <button
                  onClick={() => setSent(true)}
                  className="mt-3 w-full rounded-xl bg-brand-600 py-3 font-semibold text-white"
                >
                  Send application
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
