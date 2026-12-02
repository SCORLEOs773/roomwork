import { Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  BadgeCheck,
  Check,
  BedSingle,
} from "lucide-react";
import Logo from "../components/Logo";

export default function Welcome() {
  return (
    <div className="relative min-h-full overflow-hidden bg-gradient-to-br from-brand-50 via-white to-amber-50">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-100 opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-100 opacity-70 blur-3xl" />

      <div className="relative mx-auto grid min-h-full max-w-6xl items-center gap-12 px-6 py-10 lg:grid-cols-2">
        <div className="fade-in">
          <Logo size="lg" />
          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-brand-900 md:text-5xl">
            Find a room and a job that{" "}
            <span className="text-brand-600">fit together</span>
          </h1>
          <p className="mt-4 max-w-lg text-lg text-slate-600">
            See rooms and part-time jobs on one map, with commute times and your
            lecture timetable built in.
          </p>

          <ul className="mt-6 space-y-3 text-slate-700">
            {[
              [MapPin, "Rooms and jobs on one map"],
              [
                Clock,
                "Jobs that fit your timetable and your weekly hours limit",
              ],
              [ShieldCheck, "Clear monthly costs and verified listings"],
            ].map(([Icon, text], i) => {
              const I = Icon as typeof MapPin;
              return (
                <li key={i} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-200">
                    <I size={18} />
                  </span>
                  {text as string}
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/explore"
              className="flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700"
            >
              Browse as guest <ArrowRight size={18} />
            </Link>
            <Link
              to="/signup"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 hover:bg-slate-50"
            >
              Create account
            </Link>
            <Link
              to="/signup"
              className="px-2 text-sm text-slate-500 underline"
            >
              Log in
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            No account needed to explore. We only ask when you save, contact or
            apply.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-block text-xs text-slate-400 underline"
          >
            About this prototype
          </Link>
        </div>

        {/* Product preview */}
        <div
          className="relative mx-auto hidden w-full max-w-md lg:block"
          aria-hidden="true"
        >
          <div className="rotate-[-3deg] rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-slate-200">
            <div className="flex items-center gap-3">
              <div
                className="flex h-20 w-20 items-center justify-center rounded-2xl text-white"
                style={{
                  backgroundImage: "linear-gradient(135deg, #6366f1, #a5b4fc)",
                }}
              >
                <BedSingle size={32} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Single room in shared house
                  </p>
                  <BadgeCheck size={18} className="text-emerald-600" />
                </div>
                <p className="text-xs text-slate-500">Clonskeagh · single</p>
                <p className="text-xl font-extrabold text-brand-700">
                  €980
                  <span className="text-xs font-medium text-slate-500">
                    {" "}
                    / month
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-2 py-1">
                10 min
              </span>
              <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-800">
                5 jobs nearby
              </span>
            </div>
          </div>

          <div className="relative -mt-3 ml-10 rotate-[2deg] rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-slate-200">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-lg font-extrabold text-amber-700">
                Q
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Café assistant</p>
                  <span className="text-sm font-bold text-brand-700">
                    €14.50/h
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Quad Coffee Co. · Belfield
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 font-medium text-emerald-700">
                <Check size={12} /> Fits timetable
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-1">4 min</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-brand-500 to-brand-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
