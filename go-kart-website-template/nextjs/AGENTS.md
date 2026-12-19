# AGENTS.md: go kart website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a kart circuit or karting centre, for drivers, groups and parents of junior racers. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-copies`, `data-8b-enter`, `data-8b-box` and `data-8b-bar`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). The page has no other script: the phone menu is a native `popover` and the questions are `details`.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': N }}` = characters in that display line, spaces included: the two opening headline lines are `Arrive and` (10) and `Drive` (5); the font size is worked out from them, so update both when you change the words.
- The scroll animations are built for their counts: four corners, four session faces on the cube, five lights and three cards in prices, and eight table rows each with its own `--lb-grid` start place. Change the items together with their rules in the scene styles.
- The stadium ring, the wedges, the lights, the corner marker and the logo mark are CSS shapes, not images: recolour them through the colour variables in the tokens.
- The photos are greyscale in CSS (a filter on `.m-photo img`) over a yellow ground that the wedge reveal sweeps away; colour photos show in grey unless you edit that filter.
- Colours and fonts are variables in the tokens: `--color-1` #111112 ground, `--color-2` #e6e4dc headings, `--color-3` #f0e226 the only accent, `--color-4` #a9a8a3 paragraph text, `--color-5` #1a1a1c card fills, `--color-6` #2e2e30 hairlines, `--color-7` #070707 nav bar, menu and footer. Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep the copyright notice in `LICENSE`, `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book button in the nav, Book a session in the opening, Plan an event in events, Join the academy in the academy: now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- Book a slot, Book a race night and Ask for a date in the three price cards (`components/sections/Prices.tsx`): now `#contact`; the booking page of each session, or one shared page.
- Race times link in the opening and See Grand Prix in race night: now `#prices`; the session times or Grand Prix booking page, or keep `#prices`.
- The Request a booking form in `components/sections/Contact.tsx` (fields `name`, `email`, `phone`, `date`, `session`, `drivers`, `message`): `action="#"` with method post, nothing receives it. Point the action at the owner's form handler or booking service (Formspree, Netlify Forms), or delete the form.
- The name Chicane (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (16, Unsplash: opening 1, corners 4, fleet 4, events 1, academy 4, paddock 2): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: Arrive and Drive £29, Grand Prix £59, Endurance £480 per team; birthday grids from £34 each, stag and hen heats from £62 each, league nights £45 a round.
- Circuit numbers: 1.1 km, fourteen corners, forty-two karts, free parking for eighty cars, "4.9 / 5 from 2,300 drivers this year".
- Karts and specs: Cadet 120, Sprint 270, E-Night, Pro 125 (ages, heights, engines, top speeds).
- Location and access: Ordsall Tram Depot, the placeholder Example Road, Salford M5 0ZZ, the MediaCityUK tram stop; the phone and email are placeholders.
- Opening hours (Monday to Sunday) and "floodlit until eleven".
- Race night format: Fridays and Saturdays from 7pm, twelve drivers, briefing, practice, qualifying and a fifteen lap race, 70 minutes in all.
- Event terms: group sizes, ages, the monthly league with ten rounds and a December trophy.
- People: Rosa Adeyemi, Mick Tanner, Lena Vogt, and the driver names, kart numbers and lap times in the results table; the portraits are stock photos.
- Academy: Saturday mornings, eight-week blocks for ages 8 to 15, a coach for every four drivers, a race licence test.
- Rules: ages and heights, closed shoes, under-16s signed in by a parent, helmet stickers, arriving twenty minutes early, rain and lightning policy, hand-control karts and a twin-seat kart (questions).
- Driver quotes with first names and sessions, the "within two hours" reply promise, the Pit Lane café, viewing deck and kit room.
- "© 2026 Chicane Karting Ltd" and "Board resets every Monday at noon".

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Elsewhere, with reduced motion or with scripting off, the finished layout shows without it: the corners become plain rows and the race night sessions a grid inside the ring. The nav bar still hides on scroll with reduced motion.
- The booking form sends nothing until it is connected.
- Without JavaScript the nav no longer hides on scroll, and the full-screen phone menu stays open after a link is tapped until its close button is pressed.
- Race night and corners hold the page for about three and a half and two and a half screens; on short screens or landscape phones the cube text and corner descriptions get little room.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Chicane left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #111112, `on-surface` #e6e4dc, `primary` #f0e226, `secondary` #a9a8a3, `surface` #1a1a1c, `line` #2e2e30, `night` #070707. Fonts: `font-climate-crisis`, `font-radio-canada-big`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Academy.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bars`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
