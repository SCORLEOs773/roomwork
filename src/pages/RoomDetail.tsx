import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Home,
  BadgeCheck,
  ShieldAlert,
  Camera,
  Clock,
  Check,
  X,
} from "lucide-react";
import { rooms } from "../data/rooms";
import { jobs } from "../data/jobs";
import { useApp } from "../context/useApp";
import { commute, jobFits } from "../lib/geo";
import { useRequireAccount } from "../lib/useRequireAccount";
import JobCard from "../components/JobCard";

export default function RoomDetail() {
  const { id } = useParams();
  const room = rooms.find((r) => r.id === id);
  const { origin, maxCommute, savedRooms, toggleRoom, timetable } = useApp();
  const requireAccount = useRequireAccount();
  const [tab, setTab] = useState<"about" | "work">("about");
  const [contactOpen, setContactOpen] = useState(false);
  const [sent, setSent] = useState(false);

  if (!room) {
    return (
      <div className="p-8 text-center">
        <p>Room not found.</p>
        <Link to="/search" className="text-brand-700 underline">
          Back to rooms
        </Link>
      </div>
    );
  }

  const saved = savedRooms.includes(room.id);
  const total = room.rent + room.bills + room.wifi + room.transport;
  const fromOrigin = commute(origin, room);
  const nearbyJobs = jobs
    .map((job) => ({ job, minutes: commute(room, job).minutes }))
    .filter((x) => x.minutes <= maxCommute)
    .sort((a, b) => a.minutes - b.minutes);
  const fitting = nearbyJobs.filter((x) => jobFits(x.job, timetable)).length;

  return (
    <div className="mx-auto max-w-3xl space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <Link
          to="/search"
          className="flex items-center gap-1 text-sm text-slate-600 hover:underline"
        >
          <ArrowLeft size={18} /> Back
        </Link>
        <button
          onClick={() => requireAccount(() => toggleRoom(room.id))}
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save room"}
          className="rounded-full border border-slate-300 bg-white p-2"
        >
          <Heart
            size={20}
            className={saved ? "fill-rose-500 text-rose-500" : "text-slate-600"}
          />
        </button>
      </div>

      <div className="flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 text-brand-500">
        <Home size={56} />
      </div>

      <div>
        <h1 className="text-2xl font-bold">{room.title}</h1>
        <p className="text-sm text-slate-500">
          {room.area} · {room.roomType} · {room.occupants} people in the
          property · {fromOrigin.minutes} min from {origin.name} (
          {fromOrigin.mode})
        </p>
      </div>

      {/* Costs */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-lg font-bold text-brand-700">€{room.rent}</p>
          <p className="text-xs text-slate-500">rent</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-lg font-bold">€{room.bills + room.wifi}</p>
          <p className="text-xs text-slate-500">bills + Wi-Fi</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-lg font-bold">€{room.transport}</p>
          <p className="text-xs text-slate-500">transport</p>
        </div>
      </div>
      <Link
        to={`/cost?room=${room.id}`}
        className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700"
      >
        <span>Estimated monthly total: €{total}</span>
        <span className="underline">See breakdown</span>
      </Link>

      {/* Trust */}
      <div
        className="space-y-2 rounded-xl border border-slate-200 bg-white p-4"
        aria-label="Trust checks"
      >
        <h2 className="text-sm font-semibold">Trust checks</h2>
        <div className="flex items-center gap-2 text-sm">
          {room.idVerified ? (
            <BadgeCheck className="text-emerald-600" size={18} />
          ) : (
            <ShieldAlert className="text-amber-600" size={18} />
          )}
          {room.idVerified
            ? "Landlord ID verified"
            : "Landlord ID not yet verified"}
        </div>
        <div className="flex items-center gap-2 text-sm">
          {room.photosMatch ? (
            <Camera className="text-emerald-600" size={18} />
          ) : (
            <ShieldAlert className="text-amber-600" size={18} />
          )}
          {room.photosMatch
            ? "Photos match the property"
            : "Photos not yet checked against the property"}
        </div>
        {(!room.idVerified || !room.photosMatch) && (
          <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-800">
            Take extra care: never send a deposit before you have viewed the
            room, in person or by live video.
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200" role="tablist">
        {(["about", "work"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium ${
              tab === t
                ? "border-b-2 border-brand-600 text-brand-700"
                : "text-slate-500"
            }`}
          >
            {t === "about" ? "About" : `Work near here (${nearbyJobs.length})`}
          </button>
        ))}
      </div>

      {tab === "about" ? (
        <p className="text-sm leading-relaxed text-slate-700">
          {room.description}
        </p>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            {nearbyJobs.length} jobs within {maxCommute} min of this room,{" "}
            {fitting} fit your timetable.
          </p>
          {nearbyJobs.length === 0 && (
            <p className="text-sm text-slate-500">
              No jobs in range. Try a longer commute on the Explore page.
            </p>
          )}
          {nearbyJobs.map(({ job, minutes }) => (
            <JobCard key={job.id} job={job} minutes={minutes} />
          ))}
        </div>
      )}

      {/* Sticky contact bar */}
      <div className="fixed inset-x-0 bottom-14 z-[500] border-t border-slate-200 bg-white p-3 md:bottom-0">
        <div className="mx-auto max-w-3xl">
          <button
            onClick={() => requireAccount(() => setContactOpen(true))}
            className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700"
          >
            Contact landlord
          </button>
        </div>
      </div>

      {contactOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40 md:items-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-t-2xl bg-white p-5 md:rounded-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Message the landlord</h2>
              <button
                onClick={() => {
                  setContactOpen(false);
                  setSent(false);
                }}
                aria-label="Close"
              >
                <X />
              </button>
            </div>
            {sent ? (
              <p className="mt-4 flex items-center gap-2 text-emerald-700">
                <Check size={18} /> Message sent (prototype).
              </p>
            ) : (
              <>
                <textarea
                  defaultValue={`Hi, I'm interested in "${room.title}". Is it still available, and could I arrange a viewing (in person or by video)?`}
                  rows={4}
                  className="mt-4 w-full rounded-lg border border-slate-300 p-3 text-sm"
                />
                <button
                  onClick={() => setSent(true)}
                  className="mt-3 w-full rounded-xl bg-brand-600 py-3 font-semibold text-white"
                >
                  Send
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
