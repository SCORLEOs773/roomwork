import { Link } from "react-router-dom";
import { Home, BadgeCheck, Clock } from "lucide-react";
import type { Room } from "../types";

interface Props {
  room: Room;
  minutes: number;
  nearbyJobs: number;
}

export default function RoomCard({ room, minutes, nearbyJobs }: Props) {
  return (
    <Link
      to={`/rooms/${room.id}`}
      className="block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="flex h-28 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50 text-brand-500">
        <Home size={36} />
      </div>
      <div className="space-y-1 p-3">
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
