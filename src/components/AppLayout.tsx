import {
  NavLink,
  Outlet,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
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
import Logo from "./Logo";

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
  const { pathname } = useLocation();

  const account = user ? (
    <span className="flex items-center gap-2 text-sm text-slate-700">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <UserRound size={16} />
      </span>
      <span className="hidden sm:inline">{user.name}</span>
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
      className="rounded-lg bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
    >
      Log in
    </Link>
  );

  return (
    <div className="flex h-full flex-col">
      <header className="hidden border-b border-slate-200 bg-white/80 backdrop-blur md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="flex gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                    isActive
                      ? "bg-brand-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                <Icon size={17} /> {label}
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

      <header className="flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-2 backdrop-blur md:hidden">
        <Link to="/">
          <Logo />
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
        <div key={pathname} className="fade-in">
          <Outlet />
        </div>
      </main>

      <nav className="grid grid-cols-5 border-t border-slate-200 bg-white md:hidden">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
                isActive ? "text-brand-700" : "text-slate-500"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`rounded-full px-4 py-1 ${isActive ? "bg-brand-100" : ""}`}
                >
                  <Icon size={20} />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
