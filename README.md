# Piyu's Date Invitation 💌

A fully static, mobile-first date invitation built with Next.js. No login, no OTP, no database, no backend.

## How it works
- The opening screen asks for a name. Names containing `piyu` or `priyanka` (case-insensitive) unlock the invitation.
- Five steps: date, time, place, venue, food.
- The venue step shows 5 curated cafes and 5 restaurants for the chosen location, plus a "somewhere else" field for a custom place.
- The final screen shows the plan and a WhatsApp button that opens the contact picker with the plan pre-filled.
- Nothing is stored on a server. Her answers stay in the browser and are shared only when she taps the WhatsApp button.

> The name gate is a cute surprise, not real security. Anyone who knows the name can open the page.

## Venue picks
The cafe and restaurant shortlists are curated from public Mumbai food guides (2025–26). They are hardcoded in `lib/venues.ts` so the site stays static — edit that file to swap venues. Timings, availability and closures change, so double-check before the date.

## Birthday surprise
There is also a birthday page at `/birthday`, separate from the date card:
- Gift-unwrap intro, then an animated cake where tapping the cake or button blows out the candles with confetti.
- Heartfelt letter, polaroid gallery using `public/photos/`, and tappable birthday coupons.
- All names, messages, photos and coupons live in `lib/birthday.ts` so it's easy to personalise.
- The page links back to the date card at `/`.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
Deploy to Vercel (or any Next.js host). No environment variables are needed.
"# coffeeD" 
