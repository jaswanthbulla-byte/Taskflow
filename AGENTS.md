# AGENTS.md

## Architecture

TaskFlow is a client-only React SPA (Vite + React Router). There is no server or API layer — all state lives in React context and is persisted to `localStorage`. This is intentional: the project is a UI/UX prototype, not a production task manager.

## Key directories

- `src/pages/` — one component per route (`Landing`, `Login`, `Signup`, `Dashboard`, `TaskManager`)
- `src/components/` — shared UI: `AppShell` (sidebar + topbar layout for authenticated pages), `AuthLayout` (split-screen layout for Login/Signup), `TaskCard`, `TaskModal`, `StatCard`, `FilterTabs`, `Logo`, `ThemeToggle`, `BackgroundMesh` (decorative gradient mesh background)
- `src/context/` — `AuthContext` (signup/login/session), `TaskContext` (per-user task CRUD), `ThemeContext` (dark/light toggle), `ToastContext` (notification queue)
- `src/lib/dateUtils.js` — due-date formatting and overdue/due-soon checks shared by task cards and dashboard stats

## Data model and persistence

- `AuthContext` stores all signed-up accounts under the `taskflow.users` localStorage key (plaintext demo passwords — never do this in a real app) and the active session under `taskflow.session`.
- `TaskContext` scopes tasks per user under `taskflow.tasks.<userId>`. On first login, a user gets seeded example tasks so the dashboard isn't empty.
- Because there's no backend, `AuthContext` must exist above `TaskContext` in the provider tree (see `src/App.jsx`) — `TaskContext` reads `user.id` to pick its storage key.

## Conventions

- All authenticated pages are wrapped in `AppShell` inside a `PrivateRoute` (see `App.jsx`); unauthenticated visitors are redirected to `/login`.
- Styling is Tailwind-first with a small set of custom tokens in `tailwind.config.js` (the `ink`/`amber`/`violet`/`mint`/`coral` palette, `glow` shadows, `mesh` gradients). Reuse those tokens rather than introducing new ad-hoc colors.
- The `.glass` / `.glass-light` utility classes (defined in `src/index.css`) implement the glassmorphism look — apply them to any new card-like surface instead of hand-rolling backdrop-blur styles.
- Framer Motion is used for entrance animations (stagger via incremental `delay`) and for list add/remove transitions (`AnimatePresence` + `layout` on `TaskCard`). Keep new animated elements consistent with the existing easing/duration values already used in each file.

## Extending this prototype

If this ever needs to become a real product, the natural next step is to move `AuthContext` and `TaskContext` onto real Netlify Database-backed API routes (Netlify Functions) instead of `localStorage`, keeping the same context interfaces so pages don't need to change.
