import type { ReactNode } from "react";
import { BedSingle, BedDouble, Bath, Users } from "lucide-react";
import type { Room } from "../types";
import { gradientFor } from "../lib/visual";

const icons = {
  single: BedSingle,
  double: BedDouble,
  ensuite: Bath,
  shared: Users,
};

interface Props {
  room: Room;
  size?: number;
  className?: string;
  children?: ReactNode;
}

export default function RoomArt({
  room,
  size = 36,
  className = "",
  children,
}: Props) {
  const Icon = icons[room.roomType];
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden text-white ${className}`}
      style={{ backgroundImage: gradientFor(room.id) }}
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/25" />
      <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-white/15" />
      <Icon
        size={size}
        className="relative drop-shadow-sm"
        strokeWidth={1.75}
      />
      {children}
    </div>
  );
}
