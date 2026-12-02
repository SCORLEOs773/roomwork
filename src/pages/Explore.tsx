import { useEffect, useMemo } from "react";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Circle,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { useApp } from "../context/useApp";
import { places } from "../lib/places";
import { commute, jobsNearRoom, radiusKmForMinutes } from "../lib/geo";
import { rooms } from "../data/rooms";
import { jobs } from "../data/jobs";
import RoomCard from "../components/RoomCard";
import JobCard from "../components/JobCard";
import type { ViewMode } from "../context/AppContext";

const roomIcon = (rent: number) =>
  L.divIcon({
    className: "",
    html: `<div class="rw-pin rw-pin-room">€${rent}</div>`,
    iconSize: [0, 0],
  });

const jobIcon = (pay: number) =>
  L.divIcon({
    className: "",
    html: `<div class="rw-pin rw-pin-job">€${Math.round(pay)}/h</div>`,
    iconSize: [0, 0],
  });

const originIcon = L.divIcon({
  className: "",
  html: '<div class="rw-origin"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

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
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <label className="flex items-center gap-2 text-sm">
          <MapPin size={18} className="text-brand-600" />
          <span className="text-slate-500">From</span>
          <select
            value={origin.name}
            onChange={(e) =>
              setOrigin(places.find((p) => p.name === e.target.value)!)
            }
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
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
              aria-pressed={maxCommute === m}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                maxCommute === m
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              ≤ {m} min
            </button>
          ))}
        </div>

        <div
          className="ml-auto flex rounded-xl bg-slate-100 p-1"
          role="tablist"
          aria-label="What to show"
        >
          {views.map((v) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${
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

      <div className="grid gap-4 lg:grid-cols-[minmax(0,26rem)_1fr]">
        {/* Map */}
        <div className="lg:order-2">
          <div className="h-[48vh] overflow-hidden rounded-2xl border border-slate-200 shadow-sm lg:sticky lg:top-0 lg:h-[calc(100vh-12rem)]">
            <MapContainer
              center={[origin.lat, origin.lng]}
              zoom={13}
              scrollWheelZoom
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Recenter lat={origin.lat} lng={origin.lng} />

              <Circle
                center={[origin.lat, origin.lng]}
                radius={radiusKmForMinutes(maxCommute) * 1000}
                pathOptions={{
                  color: "#4f46e5",
                  weight: 2,
                  dashArray: "8 8",
                  fillColor: "#6366f1",
                  fillOpacity: 0.06,
                }}
              />
              <Marker position={[origin.lat, origin.lng]} icon={originIcon}>
                <Popup>{origin.name}</Popup>
              </Marker>

              {showRooms &&
                roomResults.map(({ room, minutes }) => (
                  <Marker
                    key={room.id}
                    position={[room.lat, room.lng]}
                    icon={roomIcon(room.rent)}
                  >
                    <Popup>
                      <strong>{room.title}</strong>
                      <br />€{room.rent}/month · {minutes} min
                      <br />
                      <Link to={`/rooms/${room.id}`}>View room</Link>
                    </Popup>
                  </Marker>
                ))}

              {showJobs &&
                jobResults.map(({ job, minutes }) => (
                  <Marker
                    key={job.id}
                    position={[job.lat, job.lng]}
                    icon={jobIcon(job.payPerHour)}
                  >
                    <Popup>
                      <strong>{job.title}</strong>
                      <br />
                      {job.employer} · {minutes} min
                      <br />
                      <Link to={`/jobs/${job.id}`}>View job</Link>
                    </Popup>
                  </Marker>
                ))}
            </MapContainer>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5 lg:order-1">
          <p className="text-sm text-slate-600">
            Showing {showRooms ? `${roomResults.length} rooms` : ""}
            {showRooms && showJobs ? " and " : ""}
            {showJobs ? `${jobResults.length} jobs` : ""} within {maxCommute}{" "}
            min of {origin.name}.
          </p>

          {showRooms && (
            <section>
              <h2 className="mb-2 text-lg font-bold">Rooms</h2>
              {roomResults.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                  No rooms in range. Try a longer commute.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {roomResults.map(({ room, minutes }) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      minutes={minutes}
                      nearbyJobs={jobsNearRoom(room, jobs, maxCommute).length}
                      horizontal
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {showJobs && (
            <section>
              <h2 className="mb-2 text-lg font-bold">Jobs</h2>
              {jobResults.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                  No jobs in range. Try a longer commute.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {jobResults.map(({ job, minutes }) => (
                    <JobCard key={job.id} job={job} minutes={minutes} />
                  ))}
                </div>
              )}
            </section>
          )}

          <p className="pb-4 text-center text-xs text-slate-400">
            Prototype: all listings, employers and prices are fictional sample
            data. Commute times are estimates.
          </p>
        </div>
      </div>
    </div>
  );
}
