<div align="center">
 <span>
 <img src="logo.png" alt="YuvaLink" width="150" height="auto" />
</span>
</div>

# YuvaLink — Disaster Response & Volunteer Coordination Platform

Demo Video: [YuvaLink Walkthrough](https://drive.google.com/file/d/1cAi_RZHOWRD9cXYe6cX6-DajQ9nbUSej/view?usp=drivesdk)

YuvaLink is a full-stack emergency response and volunteer coordination platform that connects disaster control rooms with verified, city-ready volunteers through live disaster intelligence, interactive geo-crisis mapping, structured task checkpoints, and per-incident command chat.

---

## Problem Statement

In disaster situations, incident reports reach authorities through helplines and control rooms, but the real challenge begins afterward—coordinating volunteers quickly, safely, and without duplication:

```
Disaster Occurs
      |--> Public informs authorities via helplines / control rooms
      |--> Authorities lack real-time coordination & mapping tools
      |--> Unverified volunteers & skill mismatches slow down relief
      |--> Resource duplication in some zones while others are underserved
      |--> Fragmented communication creates chaos during emergencies
```

---

## Key Features Implemented

### Admin Command Center (`/admin`)
- **Live Disaster Intelligence & Cached News Proxy (`GET /news`):** Fetches India-focused disaster news via a server-side proxy (10-minute cache + curated fallback alerts) for human verification.
- **Manual SOS Incident Reporting (`POST /incidents`):** Control room admins can log helpline/manual emergencies directly with severity levels (`Critical`, `High`, `Medium`, `Low`) and target city.
- **Interactive Crisis Map (Leaflet + OpenStreetMap):** Visualizes active incident zones (color-coded by severity) alongside `Available` and `Offline` volunteers with popups and auto-fitted bounds.
- **Volunteer Verification Queue (`GET /auth/pending-volunteers`, `PATCH /auth/volunteers/:id/verify`):** Review unverified responders and approve them into `Tier 1`, `Tier 2`, or `Tier 3`.
- **Direct Dispatch & Incident Lifecycle:** Assign or unassign volunteers to any active incident (`POST/DELETE /tasks/assigned-volunteers`) and mark resolved incidents closed (`PATCH /incidents/:id/resolve`).
- **Command Chat (`GET/POST /incidents/:id/messages`):** Per-incident communication rooms persisted in PostgreSQL with **Urgent Broadcast** support.

### Volunteer Field Hub (`/volunteer`)
- **Live Availability Toggle (`PATCH /auth/availability`):** Switch between `Available` (`active`) and `Offline` (`inactive`) in real time.
- **City-Matched & Direct Mission Feed (`GET /tasks/pending`):** Displays active missions matching the volunteer's city as well as direct admin dispatches.
- **Persistent Abuse Guardrail:** Tracks `decline_count` in PostgreSQL and enforces a server-side 3-decline limit (`403 Forbidden` once exhausted).
- **Field Mission Checkpoints (`PATCH /tasks/:id/progress`):** Update mission progress from `Accepted → En Route → On Site → Completed` with optional field notes.
- **Squad & Control Room Chat + Real Activity History (`GET /auth/activity`):** Collaborate inside active incident rooms and review real assignment history.
- **3-Step Volunteer Onboarding (`/onboarding`):** Captures basic info, live browser GPS coordinates (reverse-geocoded via OpenStreetMap Nominatim), experience, skills, and verification consent.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 7, React Router v7, Tailwind CSS v4, Bootstrap Icons |
| **Maps & Geolocation** | Leaflet, OpenStreetMap tiles, Browser Geolocation API, Nominatim |
| **Backend** | AdonisJS v6 (TypeScript), Lucid ORM, `scrypt` Auth, RBAC Middleware |
| **Database** | PostgreSQL (7 relational tables, 8 versioned migrations) |

---

## Repository Links
- **Frontend:** [Ayushmangit/yuvalinkFrontendHack](https://github.com/Ayushmangit/yuvalinkFrontendHack)
- **Backend:** [Ayushmangit/yuvalinkBackend](https://github.com/Ayushmangit/yuvalinkBackend)
- **Overview Repo:** [bhavyaagarwal25/YuvaLink](https://github.com/bhavyaagarwal25/YuvaLink)

---

## System Architecture

<div align="center">
  <img src="architecture.png" alt="YuvaLink System Architecture" width="700"/>
</div>

1. **Client Layer (React + Vite):** Role-aware routing (`ProtectedRoute`) isolates `/admin` and `/volunteer`. `AuthContext` persists Bearer tokens and hydrates user state via `GET /auth/me`.
2. **API & Security Layer (AdonisJS v6):** CORS, Bearer token authentication (`auth` middleware), and role-based access control (`admin` middleware) protect all operational endpoints.
3. **Service & Data Layer (Lucid ORM + PostgreSQL):** `GeoHelper` resolves city coordinates, `NewsController` caches external disaster alerts, and PostgreSQL enforces `UNIQUE(name, city)` on incidents, `UNIQUE(incident_id, volunteer_id)` on assignments, and `UNIQUE(task_id, user_id)` on task progress.

---

## Local Setup & Running the Project

### Prerequisites
- Node.js >= 18
- PostgreSQL >= 14

### 1. Start the Backend (`yuvalinkBackend`)
```bash
git clone https://github.com/Ayushmangit/yuvalinkBackend.git
cd yuvalinkBackend
npm install
cp .env.example .env
# Update DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_DATABASE in .env
node ace generate:key
node ace migration:run
npm run dev
```
Backend runs at `http://127.0.0.1:3333`.

### 2. Start the Frontend (`yuvalinkFrontendHack`)
```bash
git clone https://github.com/Ayushmangit/yuvalinkFrontendHack.git
cd yuvalinkFrontendHack
npm install
npm run dev
```
Frontend runs at `http://localhost:5173` (or next available port).

> **Tip (Creating an Admin User):** New signups via `/register` default to `role = 'volunteer'`. To promote an account to admin for testing `/admin`, run:
> ```sql
> UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
> ```

---

## Project Structure (Frontend)

```text
src/
├── api/auth.js                  # Auth API client (login, register, me, logout)
├── context/
│   ├── AuthContext.jsx          # Global auth state, token persistence & refreshUser
│   ├── AdminDashboard.jsx       # Admin Command Center (Map, News, SOS, Chat, Stats)
│   └── VolunteerDashboard.jsx   # Volunteer Field Hub (Availability, Missions, Chat, Log)
├── components/
│   ├── CrisisMap.jsx            # Interactive Leaflet + OpenStreetMap crisis map
│   ├── NewsFeed.jsx             # Disaster feed via cached backend /news proxy
│   ├── StatsPanel.jsx           # Live KPI cards & drilldown modal triggers
│   ├── Chat.jsx                 # Per-incident command & squad chat room
│   ├── ActiveIncident.jsx       # Incident table with assign volunteer & resolve actions
│   ├── PendingRequest.jsx       # Volunteer verification queue (Tier 1/2/3 approval)
│   ├── AssignedVolunteers.jsx   # Deployed volunteers table with unassign action
│   ├── Totalvolunteer.jsx       # Filterable responder directory
│   ├── TasksSection.jsx         # Volunteer mission list with persistent decline limit
│   ├── TaskCard.jsx             # Mission card with En Route / On Site / Completed stages
│   └── onboarding/              # 3-step volunteer onboarding + GPS capture
└── App.jsx                      # Route configuration & ProtectedRoute guards
```

---

## Team Contributions

- **Bhavya Agarwal** — Designed and implemented the Admin Command Center UI, News API integration, Crisis Map, and full-stack UI redesign.
- **Anushka Negi** — Designed the Volunteer Dashboard, mission cards, and real-time incident chat workflows.
- **Saurabh Singh** — Managed PostgreSQL schema design using Lucid ORM and volunteer verification logic.
- **Ayushman Chauhan** — Developed AdonisJS backend services, authentication, APIs, and system integration.

---

## Future Scope
- **WebSocket Rooms (Adonis Transmit / Socket.IO):** Upgrade 5-second chat polling to instant bi-directional event streams.
- **PostGIS Radius Matching:** Spatial `ST_DWithin` queries to match responders within an exact kilometer radius.
- **Redis Presence & Cooldowns:** Real-time availability caching and automated decline cooldown timers.
- **Mobile / PWA Offline Mode:** Push alerts and offline task access during low-connectivity emergencies.
