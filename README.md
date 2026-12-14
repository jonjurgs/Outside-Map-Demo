# Outside – Map Demo

Clickable responsive web demo of the Outside Community map, built from the themed Figma screens ("Web – Outside theme" page in *Outside Community app – Wireframes*). Pilot resort: Park City Mountain.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Live demo: https://jonjurgs.github.io/Outside-Map-Demo/ (deployed by GitHub Actions on every push to main).

```bash
# (local build)
npm run build    # type-check and production build into dist/
```

## What's in the demo

- **Map** (`/`): topo or satellite base with ski runs from OpenSnowMap, avatar pins for member posts, colored pins for filters (parking, lodges, lodging, restaurants…), card carousel sorted by likes, pin detail panel, drop a pin, lift tickets by date, featured SKI Mag article.
- **Profile** (`/profile`): Outings (Trips / Stays & Eats), Gear Lockers with 0–5 ratings and shop links, Following (people and places), Messages with group chats.
- **Visitor profile** (`/u/jess`): Jess Morgan's Stays & Eats as another member sees it. No Messages tab.
- **Outing detail** (`/outing/o1`): photos, day by day, lodging, food, parking, activities, gear used, pass & tickets, mini map.
- **Logged-out view**: use the "Demo: member / logged out" toggle in the nav to see join prompts.

Responsive breakpoints: 1200px (detail panel becomes an overlay) and 900px (phone layout: hamburger nav, filters behind a button, bottom sheets).

## Demo data

All people, pins, prices and stays are sample data in `src/data.ts`. Lift ticket prices are placeholders; the live product would pull prices from Park City. Photos and avatars are AI-generated, except the article photo. The "Trail map" view is disabled until the resort grants permission. The Park City logo is a text placeholder until the real file is added.

Stack: Vite, React 18, TypeScript, React Router, Leaflet.
