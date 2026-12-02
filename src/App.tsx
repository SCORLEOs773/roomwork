import { Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Placeholder from "./components/Placeholder";
import Welcome from "./pages/Welcome";
import Explore from "./pages/Explore";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route
        path="/signup"
        element={<Placeholder title="Sign up / Log in" />}
      />

      <Route element={<AppLayout />}>
        <Route path="/explore" element={<Explore />} />
        <Route path="/search" element={<Placeholder title="Rooms" />} />
        <Route
          path="/rooms/:id"
          element={<Placeholder title="Room details" />}
        />
        <Route path="/jobs" element={<Placeholder title="Jobs that fit" />} />
        <Route path="/jobs/:id" element={<Placeholder title="Job details" />} />
        <Route path="/saved" element={<Placeholder title="Saved" />} />
        <Route
          path="/timetable"
          element={<Placeholder title="My timetable" />}
        />
        <Route path="/cost" element={<Placeholder title="Monthly cost" />} />
      </Route>
    </Routes>
  );
}
