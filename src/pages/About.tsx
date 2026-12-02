import { Link } from "react-router-dom";

const reqs = [
  [
    "R1",
    "Rooms and jobs in one interface",
    'Explore map, "Work near here" tab',
  ],
  ["R2", "Commute-time filter", "From + max commute chips, map radius"],
  [
    "R3",
    "Trust indicators",
    "ID verified and photos match badges, employer verified",
  ],
  ["R4", "Newly available rooms", '"New this week" filter and badge'],
  ["R5", "Individual and group search", "Filters: Just me / Group"],
  ["R6", "Monthly cost estimate", "Monthly cost page"],
  ["R7", "Timetable-based job filter", "My timetable and Jobs that fit"],
  ["R8", "Hours guidance and tracker", "Hours limit bars, Saved > Hours"],
  ["R9", "Essential property details", "Listing detail"],
  [
    "R11",
    "Guest browsing, minimal data",
    "Account only asked on save, contact or apply",
  ],
];

export default function About() {
  function reset() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("rw-"))
      .forEach((k) => localStorage.removeItem(k));
    window.location.href = "/";
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold">About this prototype</h1>
      <p className="text-sm leading-relaxed text-slate-700">
        RoomWork is a high-fidelity prototype for a UX design project. It helps
        students find a room and a part-time job together. All rooms, jobs,
        employers and prices are fictional sample data, nothing is sent to a
        server, and commute times are estimated from distance. Your timetable,
        saved items and logged hours stay in your browser only.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Requirement</th>
              <th className="px-3 py-2">Where to find it</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {reqs.map(([id, r, w]) => (
              <tr key={id}>
                <td className="px-3 py-2 font-medium">{id}</td>
                <td className="px-3 py-2">{r}</td>
                <td className="px-3 py-2 text-slate-600">{w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/explore"
          className="rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white"
        >
          Try the prototype
        </Link>
        <button
          onClick={reset}
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium"
        >
          Reset demo data
        </button>
      </div>
    </div>
  );
}
