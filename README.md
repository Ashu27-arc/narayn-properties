# Narayan Properties — Luxury Modern Real Estate Theme

A responsive multi-page Next.js 15 + TypeScript starter theme using Tailwind CSS 4 and Lucide icons. The visual styling is implemented in `app/globals.css` for easy customization.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages included

- `/` — luxury homepage, property search UI, featured listings, locations and CTA
- `/properties` — all property listings
- `/properties/[slug]` — property detail pages generated from demo data
- `/buy`, `/rent`, `/commercial` — category listings
- `/agents` — agent directory
- `/about` — company story and values
- `/contact` — enquiry form UI (demo submit only)
- `/admin` — admin dashboard UI preview

## Customize

- Replace brand name, contact details and social links in `components/Header.tsx` and `components/Footer.tsx`.
- Edit sample listings and image URLs in `lib/properties.ts`.
- Replace sample agent profiles in `app/agents/page.tsx`.
- Update colors in the `:root` variables in `app/globals.css`.

## Important production notes

This is a frontend theme with sample data. The contact form currently shows a local success message only. Admin dashboard actions are visual placeholders. Before production, connect a database and API, implement authentication/authorization, image upload, enquiry delivery, server-side validation, and RERA/legal disclosures as applicable. Do not use the demo admin page as a secured admin system.

## Brand identity

The supplied Narayan Properties logo is stored at `public/narayan-properties-logo.webp`. The theme uses the brand navy `#071B59`, orange `#F47700`, and white.
# narayan-properties
# narayn-properties
