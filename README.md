# JZL Tea · شاهي جزل — Website

Bilingual (English / Arabic, full RTL) website for JZL Tea, Al Masani St, Al Hamra, Riyadh.
React 19 + TypeScript + Tailwind CSS 3 + Framer Motion + React Router + Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build into /dist
```

## Deploy to Vercel

1. Push this folder to a GitHub repo (or drag it into Vercel).
2. Framework preset: **Vite**. Build command `npm run build`, output folder `dist`.
3. `vercel.json` is already included, so refreshing on /menu, /space or /visit will not 404.

## Pages

| Route    | What's on it |
|----------|--------------|
| `/`      | Hero with steeping preloader, the name story, signature pours, the poetry wall, the room, hours and location |
| `/menu`  | Live teapot menu: the glass pot changes colour and level for each drink |
| `/space` | Gallery of the real café photos with full-screen lightbox (keyboard arrows + Esc) |
| `/visit` | Call / WhatsApp / directions cards, Google Map, opening hours |

## Effects built for this client only

- **Steeping preloader**: the logo glass fills with tea, then the page lifts away in tea-red. Runs once per browser session.
- **Glowing arch reveals**: photos rise inside arch masks, then an LED-style halo switches on (copies the backlit niches in the café).
- **Poetry wall**: pinned horizontal scroll through the four verses on the café wall. Each verse writes itself in right-to-left; the English translation fades in underneath.
- **Live teapot menu**: SVG glass teapot with candle warmer, liquid colour and level animate per drink, mint leaves appear for mint drinks.
- **Cup-sleeve petal band**: the petal pattern from JZL's cups, as a slow moving divider (reverses direction in Arabic).
- **Language curtain**: switching EN ⇄ AR sweeps a tea-red curtain with the logo across the screen.
- **Live open/closed badge**: always uses Riyadh time, handles the after-midnight hours (open until 3:30 AM).
- Procedural terrazzo texture (matches their floor), film grain, Lenis smooth scrolling, scroll-shrinking main-hall image.

## Where to edit things

Everything the client might change is in **`src/lib/content.ts`**:

- `BUSINESS`: phone, WhatsApp link, Google Maps links, address
- `HOURS`: opening hours (24h, Riyadh time)
- `MENU`: categories and drinks (English + Arabic name, note, teapot colour, photo)
- `T`: every heading and paragraph, in both languages
- `GALLERY`: photos on the Our Space page

Photos are in `public/images/` (already converted to WebP). To add one, drop it there and reference it as `/images/your-file.webp`.

## Before handing over, confirm with the client

1. **Menu & prices**: the menu was written from the photos (red tea glass, red tea pot with mint, mint tea to go, green tea pot, hot green tea to go, iced green tea, Saudi coffee dallah with dates). No prices are shown. Add/remove drinks in `MENU`.
2. **Logo**: `src/components/Mark.tsx` is a hand-redrawn SVG of their sign. If they have the official vector logo, replace the paths.
3. **Arabic street name**: written as شارع المصانع; check they agree.
4. **Instagram / TikTok / delivery apps**: none were provided. Add links to the footer in `src/components/Layout.tsx` when available.
5. **Footer credit**: "Website by Desiglo" links to desiglo.com (in `Layout.tsx`). Remove if the client prefers.
6. **Domain**: update `og:image` in `index.html` to the full URL once the domain is live.
