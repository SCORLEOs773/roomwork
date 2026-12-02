import { Link } from "react-router-dom";
import { Home, BadgeCheck, Clock } from "lucide-react";
import type { Room } from "../types";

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
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md ${
        horizontal ? "flex" : "block"
      }`}
    >
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-brand-500 ${
          horizontal ? "w-28 shrink-0" : "h-28"
        }`}
      >
        <Home size={36} />
        {room.addedDaysAgo <= 7 && (
          <span className="absolute left-2 top-2 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
            New
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-1 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug">{room.title}</h3>
          {room.idVerified && (
            <BadgeCheck
              size={18}
              className="shrink-0 text-emerald-600"
              aria-label="ID verified"
            />
          )}
        </div>
        <p className="text-xs text-slate-500">
          {room.area} · {room.roomType}
        </p>
        <p className="text-lg font-bold text-brand-700">
          €{room.rent}
          <span className="text-xs font-normal text-slate-500"> / month</span>
        </p>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="flex items-center gap-1">
            <Clock size={13} /> {minutes} min
          </span>
          <span>{nearbyJobs} jobs nearby</span>
        </div>
      </div>
    </Link>
  );
}
