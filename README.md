# Bestie HQ

Dr. Shaunell Lior's personal AI CEO command center. Mobile-first, installable on iPhone, and synced through a persistent store.

## Rooms

- Today
- Hand It To Lior
- Content & Reels
- My Businesses
- Bestie Team

## Local

```bash
npm install
node scripts/make-icons.mjs
env -u DATABASE_URL npm run dev
```

`GET /api/state` returns the live HQ state. `POST /api/briefing` updates the Note from Lior, Today's Schedule, and Top Priorities.
