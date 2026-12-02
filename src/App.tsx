import { Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Placeholder from "./components/Placeholder";
import Welcome from "./pages/Welcome";
import Signup from "./pages/Signup";
import Explore from "./pages/Explore";
import Search from "./pages/Search";
import RoomDetail from "./pages/RoomDetail";
import Cost from "./pages/Cost";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<AppLayout />}>
        <Route path="/explore" element={<Explore />} />
        <Route path="/search" element={<Search />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
        <Route path="/jobs" element={<Placeholder title="Jobs that fit" />} />
        <Route path="/jobs/:id" element={<Placeholder title="Job details" />} />
        <Route path="/saved" element={<Placeholder title="Saved" />} />
        <Route
          path="/timetable"
          element={<Placeholder title="My timetable" />}
        />
        <Route path="/cost" element={<Cost />} />
      </Route>
    </Routes>
  );
}
