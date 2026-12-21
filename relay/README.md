# Relay

Roadside assistance, as two apps that share one service:

- **Relay** (`apps/relay`): the app drivers use to get help.
- **Relay Partner** (`apps/partner`): the app mechanics, workshops and tow operators use to take jobs.

Both apps use the shared design package in `packages/ui`, which holds the Relay colours, fonts (Outfit and Noto Sans), logo and core components. These match the "Relay" styles and components in the Figma file.

## What's in here

```
apps/
  relay/      Next.js app for drivers
  partner/    Next.js app for partners
packages/
  ui/         Shared Relay design system
```

## Running it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install            # once, downloads everything the project needs
npm run dev:relay      # driver app at http://localhost:3000
npm run dev:partner    # partner app (run in a second terminal)
```

## Hosting

Each app is its own project on Vercel. Pushing to the main branch updates the live site.

## Roadmap

- Phase 0: project set-up and live splash screens ✅
- Phase 1: clickable driver app with sample data
- Phase 2: real data with Supabase (sign-in, vehicles, requests)
- Phase 3: Relay Partner app, live jobs and tracking
- Phase 4: small pilot in one Bengaluru neighbourhood
- Phase 5: payments, SMS, legal and operations
