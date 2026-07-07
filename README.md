# Assessment: Wanderlist (Travel Trip Planner)

A MERN-style trip planner: an Express API serving a destination catalog and
trip bookings, and a React + TypeScript client with a global trip-cart
context, custom hooks backed by browser event listeners, and business logic
shared between the two layers. The previous engineer left bugs behind and a
few features unfinished. Your job is to understand the existing code, fix
what's broken, and finish what's missing — not to rewrite it.

## Setup

This is an npm workspace: one install at the root sets up both the `server`
and `client` packages.

```bash
npm install
npm run dev     # boots the API (port 4000) and the React app (port 5173) together
npm test        # runs both test suites once (server, then client)
npm run test:server   # just the API/logic tests (Jest + Supertest)
npm run test:client   # just the React tests (Vitest + Testing Library)
```

Open `http://localhost:5173` — the frontend dev server proxies `/api/*`
requests straight to the Express server, so you only ever need that one URL.

You may use an AI assistant the way you normally would on the job: to
navigate the codebase faster, to explain why a test is failing, or to
sanity-check an approach. It should not be doing the understanding for you.

## Time box

Give yourself **2 hours**, uninterrupted. This is a larger surface area than
a single-package frontend exercise (a real API layer plus a React client), so
budget accordingly.

## Task

Run `npm test`. You'll see a mix of passing and failing tests across both
packages:

**Server (`server/src`)**
- `logic/pricing.js` — trip cost calculation
- `logic/validation.js` — date range and budget checks
- `logic/filters.js` — destination search/category/price filtering
- `routes/destinations.js`, `routes/trips.js` — the Express endpoints that
  wire the above logic together

**Client (`client/src`)**
- `context/TripContext.tsx` — the trip cart, built with `useReducer` + Context
- `hooks/useOnlineStatus.ts` — tracks connectivity via `window` events
- `hooks/useClickOutside.ts` — closes dropdowns on an outside click
- `hooks/useEscapeKey.ts` — closes modals on Escape
- `hooks/useLocalStorage.ts` — persists a value across reloads
- `components/DestinationList.tsx` — loading/error/empty rendering
- `components/TripCartSidebar.tsx` — renders and removes items from the cart

Each file has a doc comment above the relevant function/component describing
its contract — read that before changing anything. Some failures are bugs
(the logic is wrong); some are missing features (a piece was never written).
Treat the tests as the spec: make them pass without changing what they assert.

When you're done, use the running app end to end: search and filter
destinations, add a few to your trip, remove one, check the total updates,
clear the trip, toggle your browser's network to offline/online (devtools →
Network → "Offline") and watch the navbar badge, and reload the page to
confirm your name persists.

## Suggested approach

1. Read the full `npm test` output before changing anything. Group failures
   into "bug" vs. "not implemented", and note which ones are server-side vs.
   client-side.
2. Start with the server. The client's trip-cost display depends on numbers
   the server's `pricing.js`/`validation.js` produce, so fixing those first
   avoids chasing symptoms in the UI that actually originate in the API.
3. Fix one file at a time and re-run just that file's tests
   (`npx jest pricing.test.js` from `server/`, or
   `npx vitest run src/__tests__/TripContext.test.tsx` from `client/`)
   rather than editing broadly and running everything once.
4. Verify in the browser once tests are green.

## What this is evaluating

Whether you can safely change a codebase you didn't write, across a real
client/server boundary: do you read the contract before editing? Do you
notice when a hook's bug is specifically about missing cleanup (a classic
memory-leak/stale-closure shape), versus a piece of logic that was simply
never written? Do you verify the actual running app, not just a green test
runner?
