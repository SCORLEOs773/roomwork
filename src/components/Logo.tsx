import { MapPin } from "lucide-react";

export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-11 w-11" : "h-8 w-8";
  const text = size === "lg" ? "text-2xl" : "text-lg";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`${box} flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-sm`}
      >
        <MapPin size={size === "lg" ? 24 : 18} strokeWidth={2.5} />
      </span>
      <span className={`${text} font-extrabold tracking-tight text-brand-900`}>
        Room<span className="text-brand-600">Work</span>
      </span>
    </span>
  );
}
