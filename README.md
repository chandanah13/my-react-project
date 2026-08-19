# Sri Krishna Real Estate

Property website for Sri Krishna Real Estate, a Bengaluru agency: a public marketing/listing site
(React 19 + TypeScript + Vite) and an Express + TypeScript + MongoDB API with a JWT-protected admin
panel for managing inventory.

## Requirements

- Node.js 22 (see `.nvmrc`). Node 20 with npm 10.8.2 fails to install the platform-specific
  `oxlint` / `rolldown` native bindings.
- MongoDB 6+ running locally (or a MongoDB Atlas connection string).
- A Cloudinary account if you want to upload property images from the admin panel (optional — the
  admin form also accepts image URLs).

### MongoDB via Docker

```bash
docker run -d --name skre-mongo -p 27017:27017 mongo:7
```

## Setup

```bash
nvm use                     # Node 22

# frontend
npm install
cp .env.example .env        # VITE_API_BASE_URL, defaults to http://localhost:4000/api

# backend
cd server
npm install
cp .env.example .env        # set MONGODB_URI, JWT_SECRET, Cloudinary keys
npm run seed                # one admin account + sample properties
```

`.env` files are git-ignored; only `.env.example` is committed. Cloudinary and JWT secrets live in
`server/.env` and are never sent to the browser.

## Running

```bash
cd server && npm run dev    # API on http://localhost:4000
npm run dev                 # site on http://localhost:5173
```

Admin panel: <http://localhost:5173/admin/login>. Credentials come from `SEED_ADMIN_EMAIL` /
`SEED_ADMIN_PASSWORD` in `server/.env` — change them before deploying anywhere.

## Scripts

| Frontend | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b` + production build into `dist/` |
| `npm run lint` | oxlint |
| `npm run preview` | Serve the production build |

| Backend (`server/`) | Purpose |
| --- | --- |
| `npm run dev` | tsx watch on `src/server.ts` |
| `npm run build` | `tsc` into `dist/` |
| `npm start` | Run the compiled server |
| `npm run lint` | oxlint |
| `npm run seed` | Seed the admin account and sample properties |

## Environment variables

Backend (`server/.env`):

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (default `4000`) |
| `NODE_ENV` | `development` / `production` |
| `CORS_ORIGIN` | Comma-separated list of allowed origins |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Signing secret for admin tokens |
| `JWT_EXPIRES_IN` | Token lifetime (default `7d`) |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` / `SEED_ADMIN_NAME` | Seeded admin account |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Image uploads |
| `CLOUDINARY_FOLDER` | Upload folder (default `sri-krishna-real-estate`) |

Frontend (`.env`): `VITE_API_BASE_URL`.

## API

All responses are `{ "success": true, "data": ..., "meta"?: ... }` or
`{ "success": false, "error": { "message": ..., "details"?: ... } }`.
Admin routes require `Authorization: Bearer <token>`.

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | – | Health/uptime |
| POST | `/api/auth/login` | – | Admin login, returns a JWT |
| GET | `/api/auth/me` | admin | Current admin |
| GET | `/api/properties` | – | Published properties (search/filter) |
| GET | `/api/properties/:idOrSlug` | – | Published property by id or slug |
| GET | `/api/admin/properties` | admin | All properties incl. drafts |
| GET | `/api/admin/properties/:id` | admin | Any property by id or slug |
| POST | `/api/admin/properties` | admin | Create a property |
| PUT | `/api/admin/properties/:id` | admin | Update a property |
| DELETE | `/api/admin/properties/:id` | admin | Delete a property |
| PATCH | `/api/admin/properties/:id/publish` | admin | Publish |
| PATCH | `/api/admin/properties/:id/unpublish` | admin | Unpublish |
| PATCH | `/api/admin/properties/:id/feature` | admin | Mark featured |
| PATCH | `/api/admin/properties/:id/unfeature` | admin | Unmark featured |
| POST | `/api/admin/properties/images` | admin | Upload images (`multipart/form-data`, field `images`, max 10 × 5 MB) to Cloudinary; returns URLs |
| DELETE | `/api/admin/properties/images` | admin | Remove a Cloudinary image (`{ "publicId": "..." }`) |
| GET | `/api/admin/properties/stats` | admin | Dashboard counts (total, land, plots, commercial, published, unpublished, featured) |

`propertyType` is `Land | Apartment | Villa | Plot | Commercial`. All types are managed from one
centralized admin panel: `/admin/dashboard` (counts) and `/admin/properties` (type selector,
filters, search, add/edit, image management, publish, feature, delete). The add/edit form only
shows the fields that apply to the selected type — land area for Land, area plus `dimensions` for
Plot/Lot, and area plus `floors` (with the existing furnishing/possession/amenities fields) for
Commercial buildings.

Query parameters on the listing endpoints: `search`, `city`, `locality`, `propertyType`,
`listingType`, `status`, `minPrice`, `maxPrice`, `bedrooms`, `featured`, `published`, `sort`
(`relevance` | `price-asc` | `price-desc` | `area-desc` | `newest`), `page`, `limit`.

## Structure

```
src/                        React app
  api/                      Fetch client, endpoint wrappers, API → view mappers
  components/
    layout/                 Header (responsive nav), Footer
    property/               PropertyCard, PropertyFilters, ImageGallery
    sections/               Hero, FeaturedProperties, WhyUs, Contact
    ui/                     Container, Button/LinkButton, Badge, SectionHeading
  context/                  Admin auth provider + hook (JWT in localStorage)
  hooks/                    useProperties, useProperty
  pages/                    Home, Properties, PropertyDetails, NotFound, admin/*
  types/                    ApiProperty (API shape) and Property (view shape)

server/src/                 Express API
  config/                   env loading, MongoDB connection
  models/                   Admin, Property (Mongoose)
  controllers/              auth, property
  routes/                   public, auth, admin
  middleware/               authenticate, validate, upload, errorHandler
  services/                 token, cloudinary, property
  utils/                    ApiError, responses, asyncHandler, zod schemas, slug, price
  scripts/                  seed
```

Property data (listings, featured, details) comes from MongoDB through the API. Each property stores
its own Google Maps URL (opened in a new tab), contact number (`tel:`) and WhatsApp number
(`wa.me`). Seed listings are fictional and their photos are hot-linked from Unsplash.
