# TaskFlow

TaskFlow is a task management prototype: a dark-themed, glassmorphic productivity app with authentication screens, a dashboard, and a full task manager. It's a frontend-only demo built for showcasing UI/UX and interaction design.

## Tech stack

- **React 18** + **Vite** — app shell and build tooling
- **React Router** — client-side routing across Login, Signup, Dashboard, and Task Manager
- **Tailwind CSS** — styling, theming (dark/light), and responsive layout
- **Framer Motion** — page transitions, staggered reveals, hover/tap micro-interactions
- **lucide-react** — icon set

## Pages

- `/` — marketing landing page
- `/login`, `/signup` — authentication screens
- `/dashboard` — stats, recent tasks, profile summary
- `/tasks` — full task manager with search, filters, sorting, and CRUD

## Data

This prototype has no backend. Accounts and tasks are stored in the browser's `localStorage`, scoped per signed-up user, so the app behaves like a real product across reloads without a live database. New accounts start with a small set of seeded example tasks.

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL. Sign up with any name, email, and password (min. 6 characters) to create an account and land on the dashboard.

## Build

```bash
npm run build
```

Outputs a static site to `dist/`, ready for any static host (this repo is configured for Netlify via `netlify.toml`).
