# AGENTS.md: board game cafe website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the code uses:
  - `components/sections/Nav.tsx`: `.nav-bar` (its height becomes `--nav-h`), `.nav-menu`, `.nav-close`, `#nav-overlay`, and `data-hidden` on the header (set when scrolling down)
  - `components/ui/VisitForm.tsx`: `.vs-form`, `.vs-status`, `data-error`, `data-done`
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Board game café` is 15, `The library` is 11, `Table guides` is 12, `The week` is 8, `The kitchen` is 11, `Private hire` is 12, `The long table` is 14, `Prototype night` is 15, `Regulars' card` is 14, `Questions` is 9, `Visit` is 5, `Quarter Turn` is 12. The `--len` that sizes the type is on the "The long table" heading and the footer name: update it whenever that text changes, or the line overflows or shrinks.
- The CSS animates fixed counts by class and position: four shelf cards (`lb-card--1` to `lb-card--4`), seven days plus the booking cell in the week (`wk-day--1` to `wk-day--7`) and ten cells in the regulars' card. Extra items do not move in step; change the scene CSS too if you change those numbers. The game lists inside the shelves and the menu items can be changed freely.
- The shapes (quarter tiles, arcs, the mark in the bar, the card cells) are CSS, not images: recolour them through the colour variables in the tokens. The shaped photos use `data-corner` to say which corner is rounded or cut.
- The 16 arc tiles in `components/sections/Visit.tsx` each carry a `data-turn` value (0 or 90) and an inline start and end angle (`--visit-div-vs-field-span-rotate-from` and `-to`); change both together and keep 16 tiles.
- Colours and fonts are variables in the tokens (`styles/`); body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, map, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a table buttons (`Nav`, the first screen), Book a night (`Week`), Ask at the counter (`Regulars`): now `#visit`; owner's target: the booking page, or keep `#visit` once the form is connected.
- Ask about a date button (`LongTable`): now `mailto:events@quarterturn.example?subject=The long table`; owner's target: the events email or enquiry form.
- Send a pitch for Thursday link (`Playtest`): now `mailto:playtest@quarterturn.example?subject=Prototype night`; owner's target: their own email or a sign-up form.
- Get directions link (`Visit`): now a Google Maps search for the city (`query=Sheffield`); owner's target: a map search for the real address.
- Instagram link (`Footer`): now https://www.instagram.com/; owner's target: the profile address.
- The table form (`components/ui/VisitForm.tsx`, fields `name`, `email`, `date`, `time`, `players`, `note`) sends nothing: `submit()` checks it and shows the status line. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms or the booking system) inside `submit()`, or delete the form and keep the phone and email.
- The name Quarter Turn (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (9, Unsplash: library 4, guides 1, kitchen 2, long table 1, playtest 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Fees: "£6 a head, all day", under-12s £3, the table fee covers teaching and the whole day, big groups asked to keep to four hours on busy evenings (opening, FAQ).
- Library: "seven hundred games", four shelves, 20 named games with player counts and times (real published games: replace them with the owner's library); "every game is counted back after it's played".
- Opening hours: Tuesday to Sunday 11:00 to 23:00, Monday closed, kitchen until 22:00, Saturday family morning 11:00 to 13:00, Sunday 11:00 to 20:00 (visit, week, footer).
- The weekly programme: Tuesday learn-to-play 18:00 to 23:00, Wednesday league from 19:00 (eight weeks), Thursday prototype night from 18:30, Friday big box from 17:00, Saturday and Sunday sessions.
- Menu: sixteen items and their prices, beer names such as "Sheffield pale ale", gluten-free bread and vegan cheese (kitchen, FAQ).
- Long table hire: seats 24, from £180 for an evening, £14 a head set menu, two guides on hand.
- Prototype night: four games each Thursday, first come first served, pitch emailed by Monday, a free coffee for the designer.
- Regulars' card: £35 a year, every tenth visit free, half-price table fee on Tuesdays, 10% off the kitchen and bar, two guest passes in the birthday month.
- Booking rules: walk-ins on weekdays, booking for Friday and Saturday evenings and groups of six or more, Friday tables go by Wednesday, confirmation by email "within the hour" (FAQ, week, form status in `VisitForm.tsx`).
- Location and access: Sheffield, the address; ground floor, toilets and the long table room step-free, the quiet room upstairs reached by stairs; the phone 0114 000 0000 and the emails are placeholders.
- Company: "Quarter Turn Games Café Ltd" and the year 2026 (footer).
- Staff claims: "a guide in every room", guides have played everything on the shelves at least twice (guides).

## Known limits
- Without JavaScript the menu button cannot open the overlay, and below 861 px the five bar links are hidden. The footer repeats most links, but Questions (`#faq`) has no other link; the Book a table button stays in the bar.
- The table form sends nothing: connect it to a handler or a booking system before launch.
- The library section grows to 330vh on desktop windows at least 720 px tall, and the week to 300vh on desktops at least 680 px tall and phones at least 740 px tall, so each holds its board for over two screens of scrolling. On shorter windows the week stays in order, and on wide short windows the library is not held: its cards swing in as the section passes.
- Without scroll-driven animation support (Firefox today) and with reduced motion, all motion but the hover fills and the bar's hide on scroll is off: no first screen load-in, no label slices, no smooth wheel; the shelves, the week, the long table heading and the loyalty card show their finished layout.
- Times and notes are small text on saturated coloured tiles; check their contrast again after recolouring.
- Photos are lazy-loaded from Unsplash, including the first ones below the first screen; self-host them before launch.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Quarter Turn left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #23264a, `secondary` #05a6f7, `tertiary` #ffab03, `accent-pink` #ff74a6, `on-primary` or `field` #ffffff, `neutral` or `surface` #e6ebf1. Fonts: `font-tiktok-sans`, `font-onest`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn`;
  - text links: `.m-link`;
  - form fields: `.m-field`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
