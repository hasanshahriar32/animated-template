# AGENTS.md: boat tour website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a boat trip and charter operator that sells seats from a pier kiosk. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original pure HTML and CSS version of this template is a separate download; edit one of the two, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `lib/motion/scenes.js` and `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts: `components/ui/NavBar.tsx` (the header with the Menu button, the `is-solid`, `is-hidden` and `is-open` classes, Escape; uses `.nav__toggle`, `.nav__toggle-label`, `.nav__menu` and `data-close`) and `components/ui/AwaySection.tsx` (adds `is-away` to the opening while it is off screen).
- Selectors the scene scripts use: `.route__track` `.place__lift` (route), `.onboard__stage` `.onboard__window` `.onboard__line` (onboard), `.reviews__hold` `.quote` (reviews).
- `style={{ '--len': '8' }}` = characters in that display line, spaces included. The footer wordmark sets its size this way: `Pierhead` is 8. Change the number when the name changes length.
- The route section becomes a sideways strip only while scroll motion runs: CSS lays the cards out in a flex row and holds the section for 1.15 times the row's overflow, and a scene script measures the overflow into `--route-distance` and the wave from each `.place__lift`. Keep each card inside its `.place__lift` wrapper.
- The reviews deck stacks every `.quote` in one grid cell, front card first from `--i` and `--n`, and adds about half a screen of scroll per card; a card more or less only changes the hold.
- The trip rows are laid out by CSS grid and their sideways spread is set per row: an inline style on each `.trip` holds its start offsets, and the photo pan rules are written for three rows (the second carries `.trip--flip`). Keep a card and its two photos as the direct children of each `.trip`; a fourth row needs its own offsets and pan rule.
- The charter frame wipes to photos 2 to 4 as occasions 2 to 4 reach the middle of the screen (CSS `:nth-of-type` rules): keep four occasions and four photos, or add matching rules.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #eef0f2 (page background, the solid nav bar and the wordmark tab, the charter photo frame backing on phones), `--color-2` #0c0d10 (text and headings on the light ground, dark button pills), `--color-3` #070a0f (the opening frame and the trips, onboard, reviews, contact and footer panels, and the phone menu overlay), `--color-4` #ffffff (text on dark panels, white button pills, the FAQ question cards), `--color-5` #ff8a1f (the only accent: hover fills, focus outlines, the five stars), `--color-6` #545a63 (secondary text on the light ground), `--color-7` #a1a8b2 (secondary text on dark panels), `--color-8` #11161e (dark cards inside panels and the colour behind photos while they load). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a seat button in the first screen (`components/sections/Opening.tsx`): now `#trips`; the owner's online ticket shop or booking page, or keep it on the trips section.
- Plan your trip button and the three Book links (Book the Loop, Book the Light, Book the Sail) in `components/sections/Trips.tsx`: now `#contact`; the ticket page of each trip on the booking system, or keep them on the contact block.
- Ask about a charter button in `components/sections/Charter.tsx`: now `#contact`; a charter enquiry form or an email link.
- Book a seat link in the menu (`components/sections/Nav.tsx`): now `#contact`; the online ticket shop.
- Gift vouchers link in the footer: now `#contact`; the voucher page, or remove the link if none are sold.
- Sailing news email form in the contact block (`components/sections/Contact.tsx`): nothing receives the address; connect it to a mailing list endpoint (Mailchimp, Formspree, Netlify Forms) or remove the form.
- Privacy and terms of carriage link in the footer: now `#footer`; the owner's privacy policy and terms of carriage page.
- The name Pierhead (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (29, Unsplash: opening 4, trips 6, route 5, fleet 3, onboard 1, crew 3, charter 4, faq 1, contact 2): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Rating and volume: "Rated 4.9 out of 5 by 3,100 passengers" (opening).
- Season and frequency: "Nine departures a day from Pier 3, April to October, and weekends through the winter" (opening, meta description; the demo timetable lists eight).
- Trips, boats and times: Harbour Loop on Marigold at 10:00, 11:30, 13:00, 14:30 and 16:00; Lighthouse & Seals on Kittiwake at 10:30 and 14:00; Sundown Sail on Hesper an hour before sunset, Thursday to Sunday.
- Fares: £16 and £9 for the Loop, £32 and £18 for the Light, £38 for the Sail (twelve and over), children under four free on a lap (trips, FAQ).
- Durations and route: fifty minutes, two hours, ninety minutes; Gull Point Light "lit since 1871"; the places on the route.
- Vessels: names, build years (1958, 1974, 1936), seats (36, 60, 12), the brass bell, heated saloon, step-free ramp and toilet, the bar on Kittiwake and Hesper (fleet, onboard).
- People: Ros Pennick (skipper since 1996), Jonah Reyes (since 2017), Tomas Kerrow (since 1981), their quotes; the portraits are stock photos (crew).
- Charter prices and capacity: up to sixty, Marigold from £420 for two hours, Kittiwake from £680, Hesper from £520 for an evening, school trips from £9 a head on weekdays.
- Reviews: Hannah Lowe, Marcus Bell, Priya Nair and Tom Ashdown, described as comment cards copied as written.
- Policies: bad weather cancellation (text by eight in the morning, full refund), dogs on Marigold and Kittiwake only, free changes up to a day before, arrive a quarter of an hour early (FAQ).
- Place and hours: Pier 3, North Quay, Kelmouth, ten minutes' walk from the station, kiosk from 8:30 until the last boat is in (FAQ, contact).
- Licence and history: "licensed by the Kelmouth harbour authority and sailing since 1961", "family firm" (footer).
- Phone and email in the FAQ card and the contact block, set to placeholders: put in your own.

## Known limits
- The sailing news form does not send anything until you connect it to a service.
- The route and reviews sections are held while you scroll: the route for about 1.15 times its overflow width and the reviews for roughly 1.65 screen heights, which feels long on short laptop screens.
- In browsers without CSS scroll-driven animations (Firefox today), with reduced motion or without JavaScript, the scroll motion and the smooth wheel are off: the route is a grid of five cards, the reviews a two-column grid, onboard shows its full picture and the charter frame its last photo. Firefox still plays the opening load-in.
- Without JavaScript the Menu button cannot open the overlay at 900px and narrower; the desktop bar links and the footer anchors stay reachable. The questions are native details and open without it.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Pierhead left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #eef0f2, `primary` or `on-surface` #0c0d10, `night` #070a0f, `surface` #ffffff, `tertiary` #ff8a1f, `secondary` #545a63, `caption-on-night` #a1a8b2, `night-card` #11161e. Fonts: `font-national-park`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__face`, `.m-btn__face--next`, `.m-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__row`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
