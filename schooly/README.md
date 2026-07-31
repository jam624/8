# Schooly — React + Tailwind

A full React port of the original vanilla HTML/CSS/JS Smart School management system, rebuilt with **Vite + React 18 + React Router + Tailwind CSS**.

## What's included

- **Landing page** — hero, about, features, pricing, contact, footer
- **Auth** — role-based login (Student / Staff / School Login / Platform Admin) — any credentials work, it's a demo
- **School registration wizard** — 3-step signup with plan selection + payment method
- **5 role-based dashboards**, each with full sidebar navigation and ~15-20 pages:
  - **Student** — dashboard, profile, results, attendance, fees, timetable, assignments, announcements, resources, settings
  - **Staff** — dashboard, student/staff management, attendance, full result pipeline (compute → publish → analyze → transcript), subjects/classes, timetable, fees, library, announcements, reports
  - **School Admin** (multi-tenant school owner) — same academic/finance tooling, plus billing, branding, portal users
  - **Legacy Admin** (single-school super admin) — academic management, users & roles, security/system logs, system config, billing
  - **Platform Admin** (SaaS owner) — all schools, revenue, payments, invoices, subscriptions, website/pricing config, support tickets

All data is **mock data** living in `src/data/db.js` (ported from the original app's `DB` object) — there is no backend. Every "save" action shows a toast notification but doesn't persist.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/       Reusable UI: Card, Button, Badge, DataTable, Modal, Sidebar, Topbar, Charts...
  context/          AuthContext (logged-in user/role), ToastContext (notifications)
  data/             db.js (mock data + helpers), menus.js (sidebar nav per role)
  pages/
    landing/        Public marketing site
    auth/           Login page (role tabs)
    register/       4-step school signup wizard
    dashboard/
      student/      Student-only views
      staff/        Staff dashboard
      admin/        Legacy super-admin views
      school/       School-admin (multi-tenant) views
      platform/     Platform/SaaS-owner views
      shared/       Views reused across roles (student lists, attendance, results, fees, library, timetable...)
  App.jsx           All routes
  main.jsx          Entry point
```

## Connecting a real backend

Everything reads from `src/data/db.js`. To wire up a real API:

1. Replace the static exports in `db.js` with API calls (e.g. React Query or a simple `fetch` + `useEffect`).
2. Replace the `login()` call in `AuthPage.jsx` with a real authentication request.
3. Replace the `setTimeout` "save" simulations (search for `toast(` calls after form submits) with actual `POST`/`PUT` requests.

## Notes on the conversion

This was converted from a single 2,500-line `index.html` + 3,000-line `app.js` vanilla JS SPA that did manual DOM string-templating and hash-based routing. The React version:

- Uses **React Router** instead of the hand-rolled hash router
- Uses **React Context** for auth/toast state instead of global mutable objects
- Uses **Tailwind utility classes** instead of the original hand-written CSS (colors, spacing, and radii were mapped 1:1 from the original CSS custom properties — see `tailwind.config.js`)
- Uses **Chart.js via react-chartjs-2** instead of the original vanilla Chart.js wrapper
- Splits the ~90 route handlers into componentized, reusable pages instead of one giant `renderRoute()` switch statement
