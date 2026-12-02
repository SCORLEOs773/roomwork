import { Link } from "react-router-dom";
import { MapPin, Clock, ShieldCheck } from "lucide-react";

export default function Welcome() {
  return (
    <div className="flex min-h-full items-center justify-center bg-linear-to-b from-brand-50 to-white px-6 py-10">
      <div className="w-full max-w-md text-center">
        <div className="text-3xl font-bold text-brand-700">RoomWork</div>
        <h1 className="mt-6 text-3xl font-bold leading-tight text-slate-900">
          Find a room and a job that fit together
        </h1>
        <p className="mt-3 text-slate-600">
          See rooms and part-time jobs on one map, with commute times and your
          lecture timetable built in.
        </p>

        <ul className="mt-8 space-y-3 text-left text-sm text-slate-700">
          <li className="flex items-center gap-3">
            <MapPin className="text-brand-600" size={20} /> Rooms and jobs on
            one map
          </li>
          <li className="flex items-center gap-3">
            <Clock className="text-brand-600" size={20} /> Jobs that fit your
            timetable
          </li>
          <li className="flex items-center gap-3">
            <ShieldCheck className="text-brand-600" size={20} /> Clear costs and
            verified listings
          </li>
        </ul>

        <div className="mt-10 space-y-3">
          <Link
            to="/explore"
            className="block rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
          >
            Browse as guest
          </Link>
          <Link
            to="/signup"
            className="block rounded-xl border border-brand-600 px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50"
          >
            Create account
          </Link>
          <Link to="/signup" className="block text-sm text-slate-500 underline">
            Log in
          </Link>
          <Link
            to="/about"
            className="mt-8 block text-xs text-slate-400 underline"
          >
            About this prototype
          </Link>
        </div>
      </div>
    </div>
  );
}
