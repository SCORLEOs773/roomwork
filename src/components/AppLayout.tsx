import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import {
  Map,
  Search,
  Briefcase,
  Bookmark,
  CalendarDays,
  LogOut,
  UserRound,
  Info,
} from "lucide-react";
import { useApp } from "../context/useApp";

const links = [
  { to: "/explore", label: "Explore", icon: Map },
  { to: "/search", label: "Rooms", icon: Search },
  { to: "/jobs", label: "Jobs", icon: Briefcase },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/timetable", label: "Timetable", icon: CalendarDays },
];

export default function AppLayout() {
  const { user, setUser } = useApp();
  const navigate = useNavigate();

  const account = user ? (
    <span className="flex items-center gap-2 text-sm text-slate-700">
      <UserRound size={18} /> {user.name}
      <button
        onClick={() => {
          setUser(null);
          navigate("/explore");
        }}
        aria-label="Sign out"
        className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
      >
        <LogOut size={16} />
      </button>
    </span>
  ) : (
    <Link
      to="/signup"
      className="rounded-lg border border-brand-600 px-3 py-1.5 text-sm font-medium text-brand-700"
    >
      Log in
    </Link>
  );

  return (
    <div className="flex h-full flex-col">
      {/* Desktop header */}
      <header className="hidden border-b border-slate-200 bg-white md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <Link to="/" className="text-xl font-bold text-brand-700">
            RoomWork
          </Link>
          <nav className="flex gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                <Icon size={18} /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/about"
              aria-label="About this prototype"
              className="text-slate-500 hover:text-brand-700"
            >
              <Info size={18} />
            </Link>
            {account}
          </div>
        </div>
      </header>

      {/* Mobile top bar */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2 md:hidden">
        <Link to="/" className="text-lg font-bold text-brand-700">
          RoomWork
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/about"
            aria-label="About this prototype"
            className="text-slate-500"
          >
            <Info size={18} />
          </Link>
          {account}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 overflow-y-auto px-4 py-4 md:px-6">
        <Outlet />
      </main>

      <nav className="grid grid-cols-5 border-t border-slate-200 bg-white md:hidden">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2 text-xs ${isActive ? "text-brand-700" : "text-slate-500"}`
            }
          >
            <Icon size={20} /> {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
