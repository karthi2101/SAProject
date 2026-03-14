# SK Auto Service — Tiruvannamalai

## Overview

A modern website for **SK Auto Service** — a trusted auto-rickshaw transportation service in Tiruvannamalai, Tamil Nadu. Built as a pnpm workspace monorepo with TypeScript.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (`artifacts/arunachala-grace`) with Tailwind CSS v4, Framer Motion, shadcn/ui
- **API framework**: Express 5 (`artifacts/api-server`)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle for server)
- **Forms**: react-hook-form + @hookform/resolvers

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server (port 8080, served at /api)
│   └── arunachala-grace/   # React + Vite frontend (port 20252, served at /)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace config
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package
```

## Business Information

- **Business name**: SK Auto Service
- **Location**: Chengam Road, Tiruvannamalai, Tamil Nadu
- **Phone**: 9488436082 / 6382423366
- **WhatsApp**: 9488436082
- **Email**: skkarthi2131@gmail.com
- **Owner**: Mr. Srinivasan (Founder & Owner), 45+ years experience, 200+ trusted customers

## Services

1. Quick Rides
2. Girivalam Rides
3. Scheduled Pickup (bus stand / railway stations / anywhere)
4. Package Rides (3–5 days, digital payments supported)

## Color Scheme (Tamil Nadu Auto-Rickshaw Theme)

- **Primary**: Golden Yellow `hsl(44 95% 48%)` — auto body color
- **Secondary / Foreground**: Deep Forest Green `hsl(140 60% 12%)` — auto hood/accent
- **Background**: Warm Cream `hsl(47 35% 97%)`
- **Font**: Poppins (clean sans-serif)

## Website Sections

1. **Navbar** — SK Auto Service logo (custom auto-rickshaw SVG), sticky nav
2. **Hero** — City background, "Your Reliable Auto Ride", Book a Ride + Call Now
3. **About** — About SK Auto Service in Tiruvannamalai
4. **Services** — 4 service cards (Quick Rides, Girivalam, Scheduled Pickup, Package)
5. **Our Owner** — Mr. Srinivasan founder card with stats
6. **Book a Ride** — Booking form with updated service dropdown
7. **Feedback** — Customer testimonials + submit form with service dropdown
8. **Contact** — Phone, WhatsApp, Email, Location cards
9. **Footer** — Updated branding, links, contact
10. **Admin** — /admin route showing bookings and feedbacks tables

## Database Schema

- **bookings** — id, created_at, full_name, email, service_type, preferred_date, notes
- **feedbacks** — id, created_at, name, content, rating (1–5)

## API Endpoints

- `GET /api/healthz` — Health check
- `POST /api/bookings` — Create booking
- `GET /api/bookings` — List all bookings (admin)
- `GET /api/feedbacks` — List feedbacks (public, latest 20)
- `POST /api/feedbacks` — Submit feedback
