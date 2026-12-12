<p align="center">
  <img src="client/assets/natural-beauty-logo.png" alt="Natural Beauty logo" width="440" />
</p>

# Natural Beauty

Natural Beauty is a bilingual, multi-tenant salon management SaaS for unisex and feminine beauty salons in Brazil and the United States. The project combines a public salon-discovery experience with the foundation of an operations platform for salon owners and teams.

This repository currently contains the first complete vertical slice: the responsive, bilingual **Home / discovery page** for web, iOS, and Android, plus the existing Express API, PostgreSQL schema, and a production-ready Docker image for serving the web build.

---

## Table of contents

- [Project objectives](#project-objectives)
- [Current status](#current-status)
- [What was built](#what-was-built)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database](#database)
- [API reference](#api-reference)
- [Frontend details](#frontend-details)
- [Docker](#docker)
- [Quality checks and QA](#quality-checks-and-qa)
- [Known limitations and next steps](#known-limitations-and-next-steps)
- [Security notes](#security-notes)
- [License](#license)

---

<img width="1350" height="639" alt="image" src="https://github.com/user-attachments/assets/bc444a85-0382-4c97-b507-fc5c1ae489df" />

<img width="1350" height="639" alt="image" src="https://github.com/user-attachments/assets/0b0983e7-55d3-4ff9-8336-b003ad9000b4" />


<img width="1350" height="639" alt="image" src="https://github.com/user-attachments/assets/281d5d99-83b2-4cc2-90e6-167ab862c020" />

<img width="1350" height="639" alt="image" src="https://github.com/user-attachments/assets/b6113fdf-2e78-4aeb-8a6a-264e51cdf7ff" />






## Project objectives

Natural Beauty is designed as a two-sided platform:

1. **For clients** — discover exceptional salons, compare services and prices, and book appointments in a calm, trustworthy experience. The product covers both Brazil and the United States, with localized language, currency, and content.
2. **For salon owners and teams** — manage services, staff, schedules, appointments, payments, and client history from one platform, with tenant isolation built into the data model.

The experience goals are:

- A warm, editorial, premium visual identity built around natural beauty rather than generic SaaS styling.
- Real salon photography and a clear, human tone.
- A fully responsive interface that feels intentional on mobile, tablet, and desktop.
- Complete English and Brazilian Portuguese support, including device-language detection and user preference persistence.
- A calm, accessible, and fast UI with reusable design tokens and components.

The engineering goals are:

- One Expo/React Native codebase for web, iOS, and Android.
- A reusable design system instead of one-off styles.
- A clean separation between presentation, localization, data, and API access.
- A multi-tenant PostgreSQL foundation with Express APIs.
- A containerized, production-shaped web delivery path.

The current milestone focuses on the public Home page as the first complete slice. Authentication, salon dashboards, and the full booking flow are the next milestones.

---

## Current status

### Completed

- Full responsive Home page for mobile, tablet, and desktop.
- Bilingual UI in English and Brazilian Portuguese with a language toggle and persistence.
- Curated salon marketplace content with real photography, ratings, prices, categories, and locations in Brazil and the United States.
- Live search and category filtering over the featured salons.
- Public platform, testimonial, CTA, and footer sections.
- Reusable theme tokens, responsive helpers, and component set.
- Web, Android, and iOS bundles successfully exported with Expo.
- ESLint configured and passing.
- Expo Doctor passing all checks.
- Multi-stage Docker image that builds the web export and serves it through Nginx.
- Docker smoke test verified: static rendering, SPA fallback, long-lived asset caching, security headers, and no browser console errors.

### Not yet implemented

- Authentication, authorization, and role-based access.
- Salon dashboard, service management, team management, and appointment screens.
- Booking flow and payment flow.
- Home-to-API integration for salon data.
- Automated test suites.
- Native store builds.

---

## What was built

### Frontend experience

The Home page is composed of independent, reusable sections:

| Section | Purpose |
| --- | --- |
| Hero | Editorial headline, search field, popular cities, primary and secondary CTAs, trust stats, and top navigation. |
| Header | Brand, section navigation, language switcher, and primary action. Adapts between desktop and mobile. |
| Search bar | Free-text search with a mobile-friendly layout and popular city shortcuts. |
| Categories | Filter chips for hair, barber, color, nails, skincare, and makeup. Selecting the active category again clears it. |
| Featured salons | Responsive salon cards. A snap carousel on mobile and a two- or three-column grid on tablet and desktop. |
| Platform section | Dark, editorial section describing booking, team, payments, and client-history capabilities. |
| Testimonials | Three client testimonials presented as social proof. |
| CTA section | Final conversion section with a real salon image. |
| Footer | Product, company, and support links, social actions, and a second language switcher. |
| Toast | Lightweight, localized feedback for actions that are not yet connected. |

Key interactions:

- Searching by salon name, city, country, or category updates the featured results immediately.
- Selecting a category filters the results and scrolls to the salon section.
- Selecting the active category again returns to all salons.
- Popular city shortcuts fill the search field and reveal matching salons.
- “View all salons” clears search and category filters.
- Booking and account actions show a localized “coming soon” toast until the flows are implemented.
- Header navigation scrolls smoothly to the corresponding sections; footer links are placeholders that show the localized toast for now.

### Internationalization

- Active client translations live in `client/src/translations/en.json` and `client/src/translations/pt-BR.json`.
- The client i18n layer is configured in `client/src/i18n.js`.
- `client/src/context/I18nProvider.js` provides `useTranslation()` with `t`, `locale`, `setLocale`, and `toggleLocale`.
- The initial locale is detected from the device/browser language and persisted in `localStorage` when available.
- The UI falls back to Brazilian Portuguese when no stored or recognized device locale exists; English is fully supported.
- Currency and rating formatting use the active locale.
- UI labels, navigation, search, categories, platform copy, testimonials, CTA, footer, and toast messages are all translated.

### Design system

- `client/src/theme.js` contains the palette, typography stacks, radii, shadows, spacing helpers, and responsive layout logic.
- The visual language uses warm creams, clay, sage, gold, and deep ink tones.
- Display typography uses a serif stack (Georgia on iOS/web, system serif on Android); body copy uses the system sans-serif stack.
- The scale is responsive: mobile below 640px, tablet from 640px to 1023px, and desktop from 1024px upward.
- Content is centered with a maximum width of 1200px inside a 1296px section shell.
- Shadows and hover states are adapted per platform.

### Accessibility and performance

- Pressable elements expose roles, labels, selected states, and hit areas.
- Decorative images are hidden from assistive technology.
- Text scales with the layout instead of relying on fixed desktop sizes.
- Salon images use `expo-image` with caching and a blurhash placeholder.
- Search filtering is memoized.
- All data is local and static for the current Home milestone, so there are no network waterfalls.
- The exported web bundle is served as long-lived static assets with compression enabled.

### Tooling and validation

- ESLint with the Expo flat config.
- Expo Doctor validation.
- Web, Android, and iOS export checks.
- Headless-browser QA for desktop and mobile layouts, language switching, search, filtering, toasts, and console errors.
- Multi-stage Docker build with an Nginx production stage.

> The frontend work documented here did not modify the existing database or backend.

---

## Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                        Expo client                          │
│  React Native + React Native Web (web, iOS, Android)        │
│  Design tokens · i18n provider · Home components            │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP (api.js)
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     Express API (Node.js)                   │
│  Health check · Salons · Users · Services · Appointments    │
└──────────────────────────┬──────────────────────────────────┘
                           │ pg Pool
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  PostgreSQL 15 (Docker)                     │
│  salons · users · services · appointments                   │
│  appointments_attendants · RLS · indexes                    │
└─────────────────────────────────────────────────────────────┘

Web delivery:
Expo export ──► static dist ──► Nginx (client-docker) ──► browser
```

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Client | Expo SDK 58, React Native 0.88, React 19, React Native Web |
| Client language | JavaScript (JSX) |
| Client UI | Custom components, `expo-image`, `expo-linear-gradient`, `@expo/vector-icons` |
| Client i18n | `i18n-js`, `expo-localization` |
| Client tooling | ESLint, `eslint-config-expo`, Expo Doctor |
| API | Node.js, Express 4, `pg`, `helmet`, `cors`, `dotenv` |
| Database | PostgreSQL 15 |
| Web container | Node 24 build stage, Nginx Alpine runtime |
| Local orchestration | Docker Compose for PostgreSQL |

---

## Project structure

```text
natural-beauty/
├── client/                        Expo application
│   ├── App.js                     Root providers and Home screen
│   ├── app.json                   Expo app configuration and branding
│   ├── eslint.config.js           Expo ESLint flat config
│   ├── package.json               Client dependencies and scripts
│   ├── assets/                    App icons, splash, favicon, brand logo
│   └── src/
│       ├── api.js                 API client helpers
│       ├── components/            Home sections and shared UI
│       ├── context/               I18n provider
│       ├── data/                  Curated salon and content data
│       ├── screens/               Home screen composition
│       ├── translations/          English and PT-BR dictionaries
│       ├── i18n.js                i18n-js configuration
│       └── theme.js               Colors, fonts, shadows, responsive layout
├── client-docker/
│   ├── Dockerfile                 Multi-stage web build and Nginx runtime
│   └── nginx.conf                 SPA fallback, gzip, caching, security headers
├── database/
│   └── 01_initial_schema.sql      PostgreSQL schema and sample data
├── i18n/
│   ├── en.json                    Backend translation scaffolding
│   └── pt-BR.json                 Backend translation scaffolding
├── server/
│   └── index.js                   Express API
├── docker-compose.yml             PostgreSQL 15 service
├── .dockerignore                  Keeps build contexts small and secret-free
├── .env                           Local configuration (never commit real secrets)
└── package.json                   Backend dependencies and root scripts
```

---

## Getting started

### Prerequisites

- Node.js `^22.13.0`, `^24.3.0`, or newer, matching the Expo SDK 58 engine requirement.
- npm.
- Docker and Docker Compose for PostgreSQL and the web image.
- Optional: Expo Go, Android Studio, or Xcode for native development.

### 1. Install dependencies

```bash
# Backend dependencies (run from the repository root)
npm install

# Client dependencies
cd client
npm ci
```

> Run Expo commands from `client/`. The Expo project is not configured at the repository root.

### 2. Configure environment

Create or update the root `.env` with your own values. A safe example is shown in [Environment variables](#environment-variables). Never commit real credentials.

### 3. Start PostgreSQL

```bash
docker compose up -d postgres
```

The Compose service publishes PostgreSQL on host port `7777` and stores data in the `pg_data` volume.

### 4. Initialize the database

> **Destructive step:** `database/01_initial_schema.sql` begins with `DROP TABLE ... CASCADE`. Use it only on a disposable development database, never on a database that contains data you need.

```bash
docker compose exec -T postgres sh -c \
  'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"' \
  < database/01_initial_schema.sql
```

The workspace assumes the database is already provisioned. If you bootstrap from the SQL file, review the sample-user seed first: the `users.password_hash` column is `NOT NULL`, but the sample insert does not provide a value. Add a hashed password or adjust the seed before applying it to a fresh database.

### 5. Run the API

```bash
# From the repository root
npm run server

# Development mode with nodemon
npm run dev
```

The API listens on `http://localhost:4000` by default. Verify it with:

```bash
curl http://localhost:4000/health
```

If the API runs on the host while PostgreSQL runs through Compose, set `POSTGRES_PORT=7777` so the API reaches the published database port. The API defaults to port `5432`.

### 6. Run the client

```bash
cd client
npm run web
```

Or start the Expo dev server and choose a platform:

```bash
cd client
npm start
# press w for web, a for Android, or i for iOS
```

Native platform shortcuts:

```bash
npm run android
npm run ios
```

---

## Environment variables

The repository includes a local `.env` file. Its real values are intentionally **not** reproduced in this README. Use your own credentials.

| Variable | Read by | Purpose | Default / example |
| --- | --- | --- | --- |
| `POSTGRES_HOST` | API | PostgreSQL host | `localhost` |
| `POSTGRES_PORT` | API | PostgreSQL port | `5432`; use `7777` with the provided Compose service |
| `POSTGRES_USER` | API | PostgreSQL user | Your own value |
| `POSTGRES_PASSWORD` | API | PostgreSQL password | Your own secret value |
| `POSTGRES_DB` | API | PostgreSQL database name | Your own value |
| `PORT` | API | HTTP port for the Express server | `4000` |
| `CORS_ORIGIN` | API | Allowed browser origin | `*` by default; restrict in production |
| `DB_PORT` | Reserved | Present in `.env` but not currently read by the API or Compose file | Not used yet |
| `APP_NAME` | Reserved | Application label | Not used yet |
| `APP_URL` | Reserved | Public application URL | Not used yet |
| `API_PREFIX` | Reserved | API prefix convention | Not used yet |
| `TENANT_DEFAULT_SCHEMA` | Reserved | Default tenant schema convention | Not used yet |
| `DEFAULT_LOCALE` | Reserved | Backend default locale | Not used yet |
| `AVAILABLE_LOCALES` | Reserved | Backend supported locales | Not used yet |

Example `.env` shape with placeholders only:

```dotenv
POSTGRES_HOST=localhost
POSTGRES_PORT=7777
POSTGRES_USER=your_database_user
POSTGRES_PASSWORD=your_database_password
POSTGRES_DB=your_database_name

PORT=4000
CORS_ORIGIN=http://localhost:8081
```

> The `.env` file is excluded from the Docker build context by `.dockerignore`. Keep it out of version control and rotate credentials if they are ever exposed.

---

## Database

The schema is defined in `database/01_initial_schema.sql` and targets PostgreSQL 15.

### Tables

| Table | Responsibility |
| --- | --- |
| `salons` | Tenant records: identity, contact details, address, locale defaults, currency, status, and settings. |
| `users` | Staff members and attendants linked to a salon, with roles and permissions. |
| `services` | Services offered by a salon, including price, duration, category, and display order. |
| `appointments` | Bookings, client details, assigned attendant, status, timing, notes, and source. |
| `appointments_attendants` | Junction table for attendants assigned to an appointment, with a role at the appointment. |

### Relationships and indexes

- `users`, `services`, and `appointments` reference `salons` with cascading deletes.
- `appointments` references `users` and `services`.
- `appointments_attendants` references appointments and users and enforces a unique appointment/user pair.
- Scheduling indexes cover `(salon_id, scheduled_at)` and `user_id`.
- Appointment-attendant indexes cover the appointment and user lookups.

### Row-level security

- RLS is enabled on all five tables.
- Tenant-scoped policies compare `salon_id` with `current_setting('app.current_salon_id')::uuid`.
- The `salons` policy is currently permissive (`USING (true)`), and the API pins the tenant context to a demo salon UUID for this milestone. This is intentionally a development-stage setup and should be hardened before production.

### Sample data

The schema seeds:

- One demo salon.
- Five services covering haircuts, color, treatment, and styling.
- Three staff users.

The seed also includes development-oriented grants. Review and tighten these before any production deployment.

---

## API reference

The Express API lives in `server/index.js` and provides the following routes:

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check with status and timestamp. |
| `GET` | `/api/v1/salons` | List active salons. |
| `GET` | `/api/v1/salons/:id` | Fetch a single salon. |
| `GET` | `/api/v1/users?salon_id=...` | List active users for a salon. |
| `GET` | `/api/v1/users/:id` | Fetch a single user. |
| `GET` | `/api/v1/services?salon_id=...` | List active services for a salon. |
| `GET` | `/api/v1/services/:id?salon_id=...` | Fetch a single service. |
| `GET` | `/api/v1/appointments?salon_id=...` | List appointments; supports `status` and `date` filters. |
| `POST` | `/api/v1/appointments` | Create an appointment. |
| `PUT` | `/api/v1/appointments/:id` | Update appointment status, timing, or notes. |

Notes:

- The API uses a PostgreSQL connection pool.
- `helmet` is enabled, CORS is configurable through `CORS_ORIGIN`, and JSON bodies are supported.
- The current implementation has no authentication or authorization layer.
- Requests default to a demo salon UUID when no salon is supplied.
- Error responses are generic `500` responses with server-side logging.

The client-side API helpers live in `client/src/api.js`. They currently point to `http://localhost:4000/api/v1` and are ready to be connected to the Home data source in a future milestone.

---

## Frontend details

### Data source

- `client/src/data/salons.js` contains the curated Home content: hero image, CTA image, six salons across Brazil and the United States, categories, platform features, testimonials, and footer columns.
- Salon photography uses the Unsplash image CDN. All image identifiers were checked during development.
- The salon names and business details are illustrative sample data, not real business listings. Replace them with API data when the discovery flow is connected.

### Search and filtering

- The search haystack includes salon name, city, localized country name, and localized category tags.
- Category filtering checks the salon’s tag list.
- Results are computed with `useMemo`.
- Empty results are handled by the featured section with a localized empty state and a way to clear filters.

### Responsive behavior

- `useWindowDimensions()` drives all responsive decisions.
- Mobile: single-column layout, snap carousel for salons, stacked actions, compact header.
- Tablet: two-column salon grid and adjusted spacing.
- Desktop: three-column salon grid, wider editorial spacing, and full navigation.
- Safe-area insets are respected on native devices and in the browser.

### Internationalization behavior

- Locale is resolved in this order: stored preference, device locale, default `pt-BR`.
- Only `en` and `pt-BR` are accepted from storage.
- `setLocale` updates `i18n-js`, persists the selection, and re-renders the UI.
- The header and footer both expose the language switcher.

### Brand and visual assets

- App name: **Natural Beauty**.
- Expo slug: `natural-beauty`.
- URL scheme: `naturalbeauty`.
- App icons, splash assets, and favicon live in `client/assets/`.
- The brand logo lockup is available as `client/assets/natural-beauty-logo.svg` with a PNG export at `client/assets/natural-beauty-logo.png`; the PNG is displayed at the top of this README.
- The client template includes its own MIT license in `client/LICENSE`.

---

## Docker

The `client-docker/` directory contains a multi-stage Docker build for the web frontend.

### Build

Run from the repository root so the build context includes both `client/` and `client-docker/`:

```bash
docker build -f client-docker/Dockerfile -t natural-beauty-web .
```

### Run

```bash
docker run --rm -p 8080:80 natural-beauty-web
```

Open `http://localhost:8080`.

### How it works

1. A `node:24-bookworm-slim` builder installs the client dependencies with `npm ci`.
2. The builder runs `npx expo export --platform web` and produces the static `dist/` bundle.
3. An `nginx:alpine` runtime copies the export and the custom Nginx configuration.
4. Nginx serves the SPA with:
   - `index.html` fallback for client-side routes.
   - Gzip compression.
   - One-year caching for static assets.
   - No-cache behavior for `index.html`.
   - `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy` headers.
   - A container health check against `/`.

The final image is approximately 110 MB. It serves the web build only and does not need database credentials.

---

## Quality checks and QA

### Automated checks

```bash
cd client
npm run lint
npx expo-doctor
npx expo export --platform web
npx expo export --platform android
npx expo export --platform ios
```

Results during development:

- ESLint: clean.
- Expo Doctor: 20/20 checks passed.
- Web, Android, and iOS exports: successful.
- Docker image build: successful.
- Docker smoke test:
  - `/` returns `200` with `text/html`.
  - SPA fallback returns `200` with `text/html`.
  - Hashed assets return long-lived cache headers.
  - Security headers are present.
  - The home page rendered with six salon cards and no browser console errors.

### Manual QA scenarios

- Desktop and mobile layouts render correctly across the hero, salons, platform, CTA, and footer sections.
- Switching to Brazilian Portuguese updates the full interface.
- Searching for `Miami` returns `Coastal Glow Salon`.
- Filtering by `Barber` returns `Westline Barbers`.
- Selecting the active category again clears the filter.
- Booking a salon displays the localized toast.
- Popular city shortcuts update the search and scroll to results.
- The page exposes no failed network requests in the browser console.

### Test suite

The root `package.json` includes Jest, but no automated test files exist yet. `npm test` is configured but will not exercise application behavior until tests are added.

---

## Known limitations and next steps

### Known limitations

- Only the public Home page is implemented. Authentication, dashboards, and booking flows are not part of this milestone.
- Home uses local curated data and does not fetch salons from the API yet.
- The API base URL is hardcoded to `http://localhost:4000/api/v1`.
- Account, booking, platform, footer, and social actions are intentionally wired to localized “coming soon” toasts.
- The backend has no authentication or authorization yet.
- The API’s tenant context is pinned to a demo salon, and the `salons` RLS policy is currently permissive.
- The root `i18n/*.json` backend dictionaries are scaffolding and are not wired into the server. The complete active translations are in the client.
- Some `.env` keys are reserved for future work and are not read yet.
- The Docker image serves the web build only; native binaries are not containerized.
- The database seed requires review around `password_hash` before a fresh bootstrap.
- Sample salon names, prices, ratings, and photos are illustrative and must be replaced with real partner data.

### Recommended next steps

1. Connect the Home page to `/api/v1/salons` and move the API base URL into an environment-driven client configuration.
2. Add authentication, roles, and tenant selection.
3. Build the salon dashboard: services, staff, schedules, appointments, and client history.
4. Implement the end-to-end booking and payment flows.
5. Add API and UI tests, then wire them into CI.
6. Harden RLS, per-request tenant context, CORS, and production secrets management.
7. Wire the backend translation dictionaries and add server-side localization.
8. Add native build pipelines with EAS and publish the web build to the chosen hosting provider.
9. Replace curated sample content and Unsplash imagery with real salon data and licensed assets.

---

## Security notes

- No database credentials, passwords, tokens, or other secret values are documented in this README.
- Keep `.env` local. Do not commit real secrets to the repository.
- `.dockerignore` excludes `.env` and `.env.*` from Docker build contexts.
- The Nginx image adds basic security headers, but production deployments should also terminate TLS and enforce HTTPS.
- Restrict `CORS_ORIGIN` in production instead of using `*`.
- Apply the SQL schema only to disposable development databases; it is destructive.
- Review the development grants and permissive RLS policy before production use.
- Treat sample data and third-party images according to their licensing and privacy requirements.

---

## License

The Expo client template includes an MIT license in `client/LICENSE`. The repository root does not declare a separate project-wide license; add one before distributing the project if required.
