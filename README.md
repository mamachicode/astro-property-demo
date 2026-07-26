# Astro Property API Demo

A small Astro real-estate demo focused on defensive integration with imperfect third-party property data.

## Architecture

Third-party data -> Zod validation -> normalization -> safe fallbacks -> Astro pages

## Features

- Astro 7 + TypeScript
- Zod validation
- Property listing and detail pages
- Graceful handling of malformed records
- Fallback images and missing-price handling
- SEO metadata and canonical URLs
- JSON-LD structured data
- Mobile-responsive layout

## API Reliability

The sample dataset intentionally contains incomplete and malformed property records.
The integration layer validates and normalizes upstream data before it reaches the UI.
Usable records render with safe fallbacks instead of breaking the page.

## Development

Run npm install, then npm run dev.

Validation: npx astro check and npm run build.

Current result: 0 errors, 0 warnings, 0 hints, 5 generated pages.

Designed for deployment on Cloudflare Pages.
