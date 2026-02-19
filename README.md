# Trend Afrique Pulse

This project is now configured with:
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui-style component structure

## Run locally

```bash
yarn install
yarn dev
```

Open `http://localhost:3000`.

## Scripts

- `yarn dev` - start Next.js dev server
- `yarn build` - create production build
- `yarn start` - run production server
- `yarn lint` - run ESLint

## App structure

- `src/app/layout.tsx` - root layout and global providers
- `src/app/page.tsx` - home page route
- `src/app/not-found.tsx` - 404 page
- `src/app/globals.css` - global Tailwind/styles
- `src/components/TrendWallLanding.tsx` - landing experience (`"use client"`)
