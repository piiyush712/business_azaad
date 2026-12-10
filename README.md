# AZAAD website (React)

React + Vite frontend with the original Express backend (`server.cjs`).

## Database (PostgreSQL)
Demo requests from the "Request my free demo" form are saved in PostgreSQL.
1. Create a database:  `CREATE DATABASE azaad;`  (pgAdmin or `psql -U postgres`)
2. Copy `.env.example` to `.env` and set `DATABASE_URL` (user, password, host, database).
3. Start the server. It creates the `demo_requests` table by itself and prints "PostgreSQL connected".

View the saved data with `SELECT * FROM demo_requests ORDER BY created_at DESC;`, or sign in through
`POST /api/auth/login` and call `GET /api/demo-requests` with `Authorization: Bearer <token>`
(add `?format=csv` for a CSV file).

## Run (development)
```
npm install
npm run dev:server   # API on http://localhost:3000
npm run dev          # React on http://localhost:5173 (proxies /api to :3000)
```

## Run (production)
```
npm install
npm run build        # creates ./dist
npm start            # serves ./dist + the API on http://localhost:3000
```
Demo login: `admin@azaad.example` / `azaad123` (change with `DEMO_USER` / `DEMO_PASS`).
To try the forms without a backend, start the frontend with `VITE_API_BASE_URL=demo npm run dev`.

## 5-second animation timing
- **JS timers**: `ANIMATION_MS = 5000` in `src/config.js` drives the key-features carousel, the flip cards,
  the spotlight cards (Why choose / Testimonials), the "Who can use" steps, the hero receipt, the dashboard
  charts and the counters.
- **CSS loops**: `--cycle: 5s` at the top of `src/style.css` drives every looping CSS animation
  (floating icons, card shine, truck and plane, pulses, chart bars, ...). The About orbit moves one step every 5 seconds.
- Left continuous on purpose, because they are smooth motion and not a repeating event: wheel spin,
  road lines, city scroll, the ticker strip, and the slow dashed rings.
- Users with "reduce motion" turned on in their system still get no animation.

## Structure
```
src/
  config.js        animation interval + API setting
  i18n.jsx         English / Hindi (strings in i18n-data.js)
  hooks.jsx        scroll reveal, in-view, cycle timers
  data.js          card and feature content
  components/      one file per section (FAQ.jsx holds the questions)
  style.css        styles
public/assets/     logos
server.cjs          Express API + static server for ./dist
```

## V9 UI update (this session)
- **Card backs** (`FlipGrid.jsx`): the "Flip back" pill is removed. Flip animation is unchanged.
- **Phones** (`Hand.jsx`, `style.css` "V9: PHONE-TO-PHONE LINK"): dotted line, travelling packet, arrow and one rotating phrase
  (top / bottom of the arrow alternately). Edit the `FLOW` list and `FLOW_MS` at the top of `Hand.jsx`.
- **Pricing** (`Pricing.jsx`): masked prices. Edit `STARTER_PRICE` / `GROWTH_PRICE` at the top of the file.
- **Key features** (`Features.jsx`, new `FeatureArt.jsx`): horizontal accordion carousel, advances every `ANIMATION_MS`.
  Cards use SVG product illustrations. To use a real photo, add `img: '/assets/your-photo.jpg'` to the feature in `data.js`.
- **Dashboard** (`Insights.jsx`): pastel gradient interactive cards. Live insights change every 5 s (`INSIGHTS` array).
  The old "replay all charts every 5 s" loop was removed, so charts draw once on scroll-in instead of resetting under the cursor.
- **Who can use** (`WhoCanUse.jsx`): Distributors removed, new hover and entrance animations.
