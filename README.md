# RoomWork

**Find a room and a job that fit together.**

RoomWork is a high-fidelity, interactive prototype built for a UX design project (University College Dublin, MSc Information Systems). It helps third-level students in Ireland, especially international students, search for accommodation and part-time work in one place, with commute times, monthly costs and lecture timetables built in.

> **Prototype notice:** all rooms, jobs, employers and prices are fictional sample data. Nothing is sent to a server. Commute times are estimates calculated from distance.

**Live prototype:** [ADD LIVE URL HERE]

## Try it

1. Open the live link and choose **Browse as guest**. No account is needed.
2. On **Explore**, set a starting point and maximum commute. Rooms and jobs appear on one map.
3. Open a room to see costs, trust checks and **Work near here**.
4. Set your lectures on **Timetable**, then open **Jobs** to see only jobs that fit.
5. Try to save, contact or apply. This is the only point where sign-up is requested (any email and password work).
6. The **About** page lists which requirement each feature meets and has a **Reset demo data** button.

## Features

| Area           | What it does                                                                                                                  |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Explore map    | Rooms and jobs on one map with price and pay pins, a commute radius, and a Rooms / Jobs / Both switch                         |
| Rooms search   | Text search, filters (just me or group, budget, commute, room type), "New this week", grid and list views                     |
| Room detail    | Rent, bills and transport costs, trust checks (ID verified, photos match), warnings for unverified listings, "Work near here" |
| Monthly cost   | Editable cost breakdown with an estimate of how much a fitting part-time job could cover                                      |
| Timetable      | Tap-to-mark lecture grid, weekend availability, term (20 h) or holiday (40 h) weekly limit                                    |
| Jobs           | Jobs filtered by commute and timetable, with shifts marked Free or Clash and an hours bar                                     |
| Saved          | Saved rooms and jobs, plus an hours tracker with a four-week chart and "Log a shift"                                          |
| Guest browsing | Account only requested to save, contact or apply, then the user returns to where they were                                    |

## Tech stack

- [React](https://react.dev/) 19 and TypeScript, built with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React Router](https://reactrouter.com/) for navigation
- [Leaflet](https://leafletjs.com/) and [react-leaflet](https://react-leaflet.js.org/) with [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles
- [lucide-react](https://lucide.dev/) icons and the Inter typeface
- Browser `localStorage` for saved items, timetable and logged hours
- Hosted on [Cloudflare](https://www.cloudflare.com/) using Workers static assets

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/SCORLEOs773/roomwork.git
cd roomwork
npm install
npm run dev
```

Then open the local address printed in the terminal (usually http://localhost:5173).

### Scripts

| Command               | Purpose                                                  |
| --------------------- | -------------------------------------------------------- |
| `npm run dev`         | Start the development server                             |
| `npm run build`       | Type-check and create a production build in `dist/`      |
| `npm run preview`     | Serve the production build locally                       |
| `npx wrangler deploy` | Deploy `dist/` to Cloudflare (run `npm run build` first) |

## Project structure

```
src/
  components/   Layout, cards, filters sheet, logo
  context/      App state (origin, commute, timetable, saved items, user)
  data/         Sample rooms and jobs
  lib/          Commute and timetable logic, dates, helpers
  pages/        Welcome, Explore, Search, RoomDetail, Cost, Jobs, JobDetail,
                Timetable, Saved, Signup, About
wrangler.jsonc  Cloudflare configuration (single-page app routing)
```

## Design background

The design came from a survey of 28 students (accommodation and employment difficulties), two personas, and two lo-fi concepts. The map-first concept ("Live + work map") was chosen over a housing-first concept with separate tabs. Requirements R1 to R11 are mapped to features on the in-app About page.

## Known limitations

- Sample data only. There is no backend, real authentication or real landlord and employer verification.
- Commute times are straight-line estimates, not live routing.
- Room images are generated placeholders, not photographs.
- Accessibility has been considered in the design but not formally audited.

## Credits

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Icons by [Lucide](https://lucide.dev/).

## Author

Hi-fi prototype by Sukhad Sharma as part of a group design project. [ADD GROUP MEMBERS IF REQUIRED]
