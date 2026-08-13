# Sri Krishna Real Estate

Marketing website for Sri Krishna Real Estate, a Bengaluru property agency. Built with React 19,
TypeScript and Vite. This is the initial front-end only version — no admin panel and no backend.

## Requirements

Node.js 22 (see `.nvmrc`). Node 20 with npm 10.8.2 fails to install the platform-specific
`oxlint` / `rolldown` native bindings.

## Getting started

```bash
nvm use          # Node 22
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and produce a production build in `dist/` |
| `npm run lint` | Run oxlint |
| `npm run preview` | Serve the production build locally |

## Structure

```
src/
  components/
    layout/      Header (responsive nav) and Footer
    sections/    Hero, FeaturedProperties, PropertyCard, WhyUs, Contact
    ui/          Container, Button/LinkButton, Badge, SectionHeading
  data/          Placeholder property listings and site/contact copy
  types/         Shared domain types (Property, PropertyType, PropertyStatus)
  index.css      Design tokens (colour, spacing, radius, shadow) and base styles
```

Styling is plain CSS with custom properties — one co-located stylesheet per component, mobile-first
with breakpoints at 640 / 768 / 900 / 992 px.

## Placeholder content

Listings in `src/data/properties.ts` are fictional and photos are hot-linked from Unsplash. The
contact form has no backend: submitting it acknowledges the enquiry in the UI only.

## Not implemented yet

Admin panel, API/backend, property detail pages, search, routing.
