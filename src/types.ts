export type RoomType = "single" | "double" | "ensuite" | "shared";
export type TransportMode = "walk" | "bike" | "bus";

export interface Room {
  id: string;
  title: string;
  area: string;
  lat: number;
  lng: number;
  rent: number;
  bills: number;
  wifi: number;
  transport: number;
  roomType: RoomType;
  occupants: number;
  idVerified: boolean;
  photosMatch: boolean;
  groupFriendly: boolean;
  addedDaysAgo: number;
  description: string;
}

export interface Job {
  id: string;
  title: string;
  employer: string;
  area: string;
  lat: number;
  lng: number;
  payPerHour: number;
  hoursPerWeek: number;
  shifts: { day: number; start: number; end: number }[]; // day 0=Mon ... 6=Sun, hours 24h
  employerVerified: boolean;
  description: string;
}
