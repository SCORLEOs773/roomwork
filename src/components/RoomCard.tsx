import { Link } from "react-router-dom";
import { BadgeCheck, Clock, Briefcase } from "lucide-react";
import type { Room } from "../types";
import RoomArt from "./RoomArt";

interface Props {
  room: Room;
  minutes: number;
  nearbyJobs: number;
  horizontal?: boolean;
}

export default function RoomCard({
  room,
  minutes,
  nearbyJobs,
  horizontal = false,
}: Props) {
  return (
    <Link
      to={`/rooms/${room.id}`}
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-lg ${
        horizontal ? "flex" : "block"
      }`}
    >
      <RoomArt room={room} className={horizontal ? "w-28 shrink-0" : "h-32"}>
        {room.addedDaysAgo <= 7 && (
          <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
            New
          </span>
        )}
      </RoomArt>
      <div className="min-w-0 flex-1 space-y-1.5 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug group-hover:text-brand-700">
            {room.title}
          </h3>
          {room.idVerified && (
            <BadgeCheck
              size={18}
              className="shrink-0 text-emerald-600"
              aria-label="ID verified"
            />
          )}
        </div>
        <p className="text-xs capitalize text-slate-500">
          {room.area} · {room.roomType}
        </p>
        <p className="text-xl font-extrabold text-brand-700">
          €{room.rent}
          <span className="text-xs font-medium text-slate-500"> / month</span>
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1">
            <Clock size={12} /> {minutes} min
          </span>
          <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-amber-800">
            <Briefcase size={12} /> {nearbyJobs} jobs nearby
          </span>
        </div>
      </div>
    </Link>
  );
}
