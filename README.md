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

## New Year pixel wish
There is also a standalone New Year page at `/newyear`:
- Each photo is cropped to a face-and-shoulders portrait and rendered as a dot-matrix board — every pixel is a square dot separated by thin dark gaps over a crisp pixelated canvas, with a natural vivid grade so her face stays clear and recognizable. On phones it sits in a framed 84×105 card; on laptops (≥900px) the portrait fills the entire screen edge-to-edge as a full-bleed dotted-cube wallpaper (`wide` landscape crops, grid sized to the viewport) with the wish text, countdown, switcher and controls overlaid.
- It plays on its own like a little reel: bright random pixels settle into one photo, hold for a few seconds with twinkling edges and confetti, then shuffle into the next — looping through all five automatically. Tapping re-bursts the pixels and resets the timer; a photo switcher, rotating wishes and a live countdown to New Year are included.
- Messages, year, photos, crops and wishes live in `lib/newyear.ts`; the pixel renderer is the `PixelPortraitEngine` class in `app/newyear/PixelPortrait.ts`.
- Share the deployed `/newyear` link directly — there is no name gate on this page.

## For Priyanka — a New Year wish
There is a personal New Year storybook page at `/for-priyanka`:
- A cinematic scroll from midnight to sunrise: a cover, the New Year wish, the Sunday movie-and-beach memory, a proposal, the cafe story, five little future promises, and a closing polaroid gallery.
- Gentle interactions: confetti on "Open my wish" and on both "Yes" buttons, reveal animations, a chapter rail on desktop and a scroll progress bar. Reduced-motion preferences are respected.
- After she says yes (to the proposal and/or the future), she can write an optional note and tap "Send my answer on WhatsApp" — it opens WhatsApp with her answers and note pre-filled so she can send them to Vinay. Set `whatsappNumber` in `lib/forPriyanka.ts` (country code, digits only, e.g. `"919876543210"`) to address Vinay directly; leave it empty to open the contact picker.
- All copy, promises, button labels, reply labels and photo captions live in `lib/forPriyanka.ts`; the polaroids use `public/photos/` and the visuals are in `app/for-priyanka/Decor.tsx`.
- Share the deployed `/for-priyanka` link directly — there is no name gate on this page.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
Deploy to Vercel (or any Next.js host). No environment variables are needed.
"# coffeeD" 
