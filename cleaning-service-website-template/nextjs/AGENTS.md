# AGENTS.md: cleaning service website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original is a pure HTML and CSS version of the same page; this project matches it.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; the grids and nth-child rules below are fixed in CSS.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The five room colours are `--color-5` to `--color-9` in `styles/tokens.css`, and each room is tied to them by a `data-room` value (kitchen, bathroom, bedrooms, living, laundry) in the opening dots and cards, the visit rows, the step, crew and form chips; the contact cloths and the promise checks take the colours by order. The opening scene sends each dot to the badge of its room through the badges' `data-8b-box` values (`opening-badge-kitchen` and so on). If you change the rooms, change the names, the `data-room` values, the badge boxes and the colours together.
- The opening grid, the visit card, the visit steps, the contact cloths and the promise check list are built for five items; the details stack for four cards and the crew section for three notes. Add or remove items only with the matching CSS.
- The visit steps carry `data-done` and `data-now` values (room names) that the visit scene reads; keep them in step with the room rows. The hidden spans with `data-8b-motion="mark"` and `data-8b-enter` in the header, the visit steps and the app cards (the app ones with an `--app-at` value) are scroll marks the scenes read: keep them.
- The eight stickers in the opening sit at fixed slots (`data-n` 1 to 8) whose positions, tilts and scroll targets are set in the CSS per `data-n`; swap the images, keep the slots.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, nav bar, white app cards, form card, input fills), `--color-2` #151515 (all text, primary buttons, check strokes), `--color-3` #f1f2f4 (quiet fills, secondary buttons), `--color-4` #5c5d63 (secondary text), `--color-5` #ff6a2b (kitchen), `--color-6` #3b95ff (bathroom, the client's chat bubble), `--color-7` #b996ff (bedrooms), `--color-8` #46cf73 (living room, live dot), `--color-9` #ffc93d (laundry, chosen time slot, stars). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- The phone menu is a native `popover` (`#nav-overlay`, opened by `.nav__menu`, closed by `.nav__close` or Escape) and the FAQ uses native `details`: no client code is involved.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it. Keep the license header (its copyright notice is the one condition of the MIT license).

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a clean buttons (nav, phone menu, first screen): now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- Log in button in the nav: now `#app`; the owner's client login or app page.
- Choose weekly, Choose fortnightly, Choose monthly and Book once (`components/sections/Plans.tsx`): now `#contact`; the booking page with the plan chosen, or keep `#contact`.
- The booking form in `components/sections/Contact.tsx` (fields `name`, `email`, `postcode`, `size`, `rooms`, `notes`) posts to `#` and sends nothing: point `action` at the owner's form handler or booking service (Formspree, Netlify forms), or delete it. Request my clean is its button.
- The "send us your postcode" link in the FAQ answer about areas (`components/sections/Faq.tsx`): now `#contact`; a postcode checker or the contact page. The Work with us link in `components/sections/Footer.tsx`: now `#contact`; a jobs page, or remove it.
- The name Homefolk (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (22, Unsplash: opening 13, app 3, visit 2, crew 3, promise 1, kit 1, details 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md. They are linked by URL, so host your own before launch.

## Ask the owner for
All demo text, never to be invented:
- Prices: from $45 kitchen, $40 bathroom, $30 a room bedrooms, $35 living room, $25 laundry (opening); plans $118 weekly, $128 every two weeks, $142 monthly, $165 once (plans, and $128 in the app card).
- Plan basis: a two-bedroom home with one bathroom, all five rooms, about three hours; no contracts, pause or change up to 24 hours before a visit, no fee (plans, FAQ, app).
- Crew: Rosa (crew lead, kitchens), Dev (bathrooms) and June (bedrooms) with their quotes, shown as "Rosa and Dev, your crew" in the visit card. The portraits are stock photos of real people.
- Guarantee: a free re-clean within 48 hours, usually the next day, by the same crew (promise, FAQ, steps).
- Visit timing: "Tuesday 9:00 to 12:30", "signed off at 12:24", arrival within ten minutes, a photo of every room before leaving.
- Trust claims: vetted, trained and insured crews, "Insured and bonded in Oregon", plant-based products, keys in a coded lock box.
- Place and coverage: Portland, "inside the 205", Beaverton, Lake Oswego and Milwaukie, a depot in Southeast Portland (metadata, FAQ, kit, contact, footer), and the neighbourhoods in the reviews.
- Contact details: the phone (503) 000-0000, hello@homefolk.example and "1 Example Street, Portland, OR 97200" are placeholders.
- Hours and response: Monday to Saturday 7:30 to 19:00, a crew and a time confirmed within two hours every day except Sunday. Both name Monday to Saturday; change them together.
- Equipment claims: HEPA vacuums, steam for grout, refillable bottles, cloths washed hot, fragrance-free on request (kit).
- Tips: "Every cent of a tip goes to the crew, the same evening" (app).
- Reviews: ten named customers with neighbourhoods, plans and quotes; replace with real reviews or remove the section.
- Booking app: the calendar, slots, chat, rating and tip screens describe an app the demo business has; it must exist or be reworded.
- "© 2026 Homefolk Cleaning Co." and the line "Five rooms, five colours, one checklist" (footer).

## Known limits
- The scroll motion needs scroll-driven animation (Chrome and Edge 138, Safari 26.2, Firefox 159 or later) and JavaScript. Elsewhere, and with reduced motion, the finished layout shows: stickers stand still, the visit card shows all rooms done, the review rows are a wrapped grid and the wheel is not smoothed. The visit card and detail cards still stick (CSS sticky).
- The booking form sends nothing and shows no thank-you line. Connect an endpoint before launch.
- The phone menu stays open after a link in it is tapped until its close button or Escape shuts it.
- The app screens in the app section are pictures of an interface built from markup; nothing in them is clickable.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animation shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Homefolk left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #ffffff, `primary` or `on-surface` #151515, `quiet` #f1f2f4, `secondary` or `caption` #5c5d63, `room-kitchen` #ff6a2b, `room-bathroom` #3b95ff, `room-bedrooms` #b996ff, `room-living` #46cf73, `tertiary` or `room-laundry` #ffc93d. Fonts: `font-gabarito`, `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
