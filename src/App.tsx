import { Routes, Route, Link } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Welcome from "./pages/Welcome";
import Signup from "./pages/Signup";
import Explore from "./pages/Explore";
import Search from "./pages/Search";
import RoomDetail from "./pages/RoomDetail";
import Cost from "./pages/Cost";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import Timetable from "./pages/Timetable";
import Saved from "./pages/Saved";
import About from "./pages/About";

function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-600">That page doesn't exist.</p>
      <Link
        to="/explore"
        className="mt-4 inline-block rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white"
      >
        Back to the map
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<AppLayout />}>
        <Route path="/explore" element={<Explore />} />
        <Route path="/search" element={<Search />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/cost" element={<Cost />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
