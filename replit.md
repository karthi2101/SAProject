# Arunachala Grace

## Overview

A modern spiritual tourism website for Arunachala Grace — a pilgrimage and retreat service based in Tiruvannamalai, India. Built as a pnpm workspace monorepo with TypeScript.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/arunachala-grace) with Tailwind CSS v4, Framer Motion, shadcn/ui
- **API framework**: Express 5 (artifacts/api-server)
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

## Website Sections

The Arunachala Grace website includes these sections:
1. **Navbar** - Sticky with smooth scroll links
2. **Hero** - Fullscreen with mountain imagery
3. **Info/About** - Sacred land of Tiruvannamalai
4. **Services** - 4 service cards (Pilgrimage, Ashram Stays, Photography, Wellness)
5. **Booking Form** - Submit booking via POST /api/bookings
6. **Know Your Founder** - Sri Krishnamurthy founder profile section
7. **Feedback** - Testimonials from GET /api/feedbacks + submit form
8. **Contact** - Phone, WhatsApp, Email, Address
9. **Footer** - Links and social media
10. **Admin** - /admin route showing bookings and feedbacks tables

## Database Schema

- **bookings** - id, created_at, full_name, email, service_type, preferred_date, notes
- **feedbacks** - id, created_at, name, content, rating (1-5)

## API Endpoints

- `GET /api/healthz` - Health check
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - List all bookings (admin)
- `GET /api/feedbacks` - List feedbacks (public, latest 20)
- `POST /api/feedbacks` - Submit feedback

## Brand

- Primary color: Orange (#ea580c / orange-600)
- Neutral: Stone/warm grays
- Typography: Playfair Display (serif headings) + DM Sans (body)
- Theme: Warm, spiritual, premium, earth tones
