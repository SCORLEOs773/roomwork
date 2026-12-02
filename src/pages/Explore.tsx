import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Circle,
  Popup,
  useMap,
} from "react-leaflet";
import { Link } from "react-router-dom";
import { useApp } from "../context/useApp";
import { places } from "../lib/places";
import { commute, jobsNearRoom, radiusKmForMinutes } from "../lib/geo";
import { rooms } from "../data/rooms";
import { jobs } from "../data/jobs";
import RoomCard from "../components/RoomCard";
import JobCard from "../components/JobCard";
import type { ViewMode } from "../context/AppContext";

function Recenter({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
}

const views: { id: ViewMode; label: string }[] = [
  { id: "rooms", label: "Rooms" },
  { id: "jobs", label: "Jobs" },
  { id: "both", label: "Both" },
];

export default function Explore() {
  const { origin, setOrigin, maxCommute, setMaxCommute, view, setView } =
    useApp();

  const roomResults = useMemo(
    () =>
      rooms
        .map((room) => ({ room, minutes: commute(origin, room).minutes }))
        .filter((r) => r.minutes <= maxCommute)
        .sort((a, b) => a.minutes - b.minutes),
    [origin, maxCommute],
  );

  const jobResults = useMemo(
    () =>
      jobs
        .map((job) => ({ job, minutes: commute(origin, job).minutes }))
        .filter((j) => j.minutes <= maxCommute)
        .sort((a, b) => a.minutes - b.minutes),
    [origin, maxCommute],
  );

  const showRooms = view !== "jobs";
  const showJobs = view !== "rooms";

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm">
          <span className="text-slate-500">From</span>
          <select
            value={origin.name}
            onChange={(e) =>
              setOrigin(places.find((p) => p.name === e.target.value)!)
            }
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {places.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </label>

        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Maximum commute"
        >
          {[10, 20, 30].map((m) => (
            <button
              key={m}
              onClick={() => setMaxCommute(m)}
              className={`rounded-full border px-3 py-1.5 text-sm ${
                maxCommute === m
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-300 bg-white text-slate-700"
              }`}
            >
              ≤ {m} min
            </button>
          ))}
        </div>

        <div
          className="ml-auto flex rounded-lg bg-slate-200 p-1"
          role="tablist"
        >
          {views.map((v) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={`rounded-md px-4 py-1.5 text-sm font-medium ${
                view === v.id
                  ? "bg-white text-brand-700 shadow-sm"
                  : "text-slate-600"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="h-[55vh] overflow-hidden rounded-2xl border border-slate-200 md:h-[60vh]">
        <MapContainer
          center={[origin.lat, origin.lng]}
          zoom={13}
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Recenter lat={origin.lat} lng={origin.lng} />

          <Circle
            center={[origin.lat, origin.lng]}
            radius={radiusKmForMinutes(maxCommute) * 1000}
            pathOptions={{
              color: "#4f46e5",
              dashArray: "6 6",
              fillOpacity: 0.05,
            }}
          />
          <CircleMarker
            center={[origin.lat, origin.lng]}
            radius={9}
            pathOptions={{
              color: "#1e1b4b",
              fillColor: "#1e1b4b",
              fillOpacity: 1,
            }}
          >
            <Popup>{origin.name}</Popup>
          </CircleMarker>

          {showRooms &&
            roomResults.map(({ room, minutes }) => (
              <CircleMarker
                key={room.id}
                center={[room.lat, room.lng]}
                radius={9}
                pathOptions={{
                  color: "#4338ca",
                  fillColor: "#6366f1",
                  fillOpacity: 0.9,
                }}
              >
                <Popup>
                  <strong>{room.title}</strong>
                  <br />€{room.rent}/month · {minutes} min
                  <br />
                  <Link to={`/rooms/${room.id}`}>View room</Link>
                </Popup>
              </CircleMarker>
            ))}

          {showJobs &&
            jobResults.map(({ job, minutes }) => (
              <CircleMarker
                key={job.id}
                center={[job.lat, job.lng]}
                radius={8}
                pathOptions={{
                  color: "#b45309",
                  fillColor: "#f59e0b",
                  fillOpacity: 0.9,
                }}
              >
                <Popup>
                  <strong>{job.title}</strong>
                  <br />
                  {job.employer} · {minutes} min
                  <br />
                  <Link to={`/jobs/${job.id}`}>View job</Link>
                </Popup>
              </CircleMarker>
            ))}
        </MapContainer>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-brand-500" /> Rooms
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-amber-500" /> Jobs
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-brand-900" /> Starting point
        </span>
        <span className="ml-auto">
          Showing {showRooms ? `${roomResults.length} rooms` : ""}
          {showRooms && showJobs ? " and " : ""}
          {showJobs ? `${jobResults.length} jobs` : ""} within {maxCommute} min
          of {origin.name}
        </span>
      </div>

      {/* Results */}
      {showRooms && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">Rooms</h2>
          {roomResults.length === 0 ? (
            <p className="text-sm text-slate-500">
              No rooms in range. Try a longer commute.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roomResults.map(({ room, minutes }) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  minutes={minutes}
                  nearbyJobs={jobsNearRoom(room, jobs, maxCommute).length}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {showJobs && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">Jobs</h2>
          {jobResults.length === 0 ? (
            <p className="text-sm text-slate-500">
              No jobs in range. Try a longer commute.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {jobResults.map(({ job, minutes }) => (
                <JobCard key={job.id} job={job} minutes={minutes} />
              ))}
            </div>
          )}
        </section>
      )}

      <p className="pb-4 text-center text-xs text-slate-400">
        Prototype: all listings, employers and prices are fictional sample data.
        Commute times are estimates.
      </p>
    </div>
  );
}
