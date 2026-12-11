# AGENTS.md: lighting store website template (Next.js)

One-page website for a lighting shop and showroom that sells lamps, draws lighting plans and repairs old lamps. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this page is the visual reference.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - navigation (`components/sections/Nav.tsx`, client component): `.nav-toggle` `.nav-menu` `.nav-close`, classes `is-open` and `is-hidden` on the header
  - contact (`components/sections/Contact.tsx`, client component): `.ct-form` `.ct-status` `data-sent` `data-invalid`
  - rooms scene: `.rm-track` `.rm-room` `.rm-room__squiggle`
  - makers scene: `.mk-name`
  - repairs scene: `.rp-frame` `.rp-line`
- `style={{ '--len': '5' }}` = characters in that display line, spaces included: `Glim.` is 5. The footer wordmark takes its size from it; change it with the name. The wordmark in the nav bar is plain text.
- The yellow glows, strips, rings, squiggles and rules are CSS and SVG, not images: recolour them through `--color-4` and the other colour variables. The first screen's rules and the glow are drawn by CSS only.
- The rooms scene measures the `.rm-room` columns (the track width and how long the section is held), so rooms can be added or removed. The lamp list is fixed at six rows: on desktop the CSS raises each next photo into the frame through `:nth-of-type` rules for rows 2 to 6, so a seventh row needs its own rule. The first screen's three service columns and the three loan days sit on three-column grids, so changing their number means changing the grid.
- The repairs photo is used twice (a grey copy and a colour copy), so change both.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ececec (page background and the text colour of links on their hover fill), `--color-2` #121212 (text, hairline rules, outlines, the dark first screen, the late-opening section, the footer and the menu overlay), `--color-3` #ffffff (top bar, makers section background and text on the dark sections), `--color-4` #ffd000 (the light: glows, photo strips, lit lamp-list lines, makers row rules, repair line and step bars, loan day bars, button hover fill, footer wordmark), `--color-5` #555555 (notes, price lines, the product line under each workshop's city, unlit repair steps and photo placeholders), `--color-6` #a3a3a3 (body text on the dark sections, the first screen rules, the late-opening rings and the footer's resting wordmark). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- Shop lamps button on the first screen (`Opening.tsx`): now `#collection`, there is no online shop; owner's target: the online shop or product catalogue.
- Browse the lamps, Start a plan and Book a repair links under the three services on the first screen: now `#collection`, `#plans` and `#repairs`; owner's target: keep as anchors, or point them at the shop category, plan request and repair booking pages.
- Kitchen pendants, Bathroom wall lights, Bedside lights, Floor and table lamps, Desk lamps and Wall lights links in the six room columns (`Rooms.tsx`): now `#collection`; owner's target: the matching shop category pages.
- Start a plan button in the last room column and in the lighting plans section (`Plans.tsx`): now `#plans` and `#contact`; owner's target: the lighting plan request or booking page.
- Ask about pendants, table lamps, floor lamps, wall lights, outdoor lights and bulbs links in the lamp list (`Collection.tsx`): now `#contact`; owner's target: the product category pages, or keep `#contact`.
- Borrow a lamp button (`Try.tsx`), Book a repair button (`Repairs.tsx`) and Plan a Thursday visit link (`Thursdays.tsx`): now `#contact`; owner's target: the loan, repair and visit booking pages, or keep `#contact`.
- The contact form (`components/sections/Contact.tsx`, fields `name`, `email`, `topic`, `message`) sends nothing: `onSubmit` only checks the required fields and shows the thank-you or error line. Post `new FormData(form)` to the owner's service (Formspree or similar) in that handler before `form.reset()`, or delete the form and keep the phone and email.
- The name Glim (any letter case); the favicon `app/icon.svg`; the title, description and Open Graph tags in `app/layout.tsx`.
- Photos (17, Unsplash: opening 1, rooms 6, collection 6, plans 1, try 1, repairs 1, thursdays 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: lamp types "From £85", £64, £140, £58, £72, £6 (lamp list); lighting plan free with orders over £600, otherwise £90 taken off lamps bought from it within a year (plans, FAQ); rewiring from £45 (repairs); fitting from £65 a visit (FAQ); £20 loan deposit (try).
- Stock and range: "around six hundred lamps from small studios" and "fewer than a hundred lamps a year" per workshop (lamp list, makers).
- The ten workshops with their cities and products (Atelier Vass in Porto, Halden Works in Bergen, Morrow & Pike in Leeds, Studio Kiln in Stoke-on-Trent, Oro Lume in Milan, Fenwick Glass in Edinburgh, Tallow in Copenhagen, Ninefold in Lisbon, Brae Metalworks in Dundee, Kasa Lab in Rotterdam): demo names, replace with the real suppliers (`Makers.tsx`).
- Location and hours: Glasgow, the address, Tuesday to Saturday 10:00 to 18:00, Thursday until 21:00, Sunday 12:00 to 17:00, Monday closed, "Thursdays 17:00 to 21:00" (contact, footer, late opening, menu overlay).
- Contact details: the phone 0141 000 0000 and hello@glim.example are placeholders (menu overlay, contact, footer).
- Company: "Glim Lighting Ltd" and the year 2026 (footer copyright), "Glim Lighting" (contact address block).
- Service times: lighting plan drawn "within a week", repairs "usually within ten days", fitted "in a day", made-to-order shades "in three weeks".
- Delivery: UK in three to five working days, Glasgow orders over £150 in the shop's own van, often the next day (FAQ).
- Returns: thirty days, unused and in the box; made-to-order shades and repaired lamps cannot be returned (FAQ).
- Loan terms: one lamp at a time per household, Glasgow addresses only, Friday to Monday, deposit returned or taken off the price (try).
- Staff and service claims: "our planners", "our electrician", "a lighting planner on the floor" on Thursdays, tea on the counter, "a person in the shop answers within one working day".
- Repair promises: a safety test and a dated label, earthing where the metal needs it, a fused plug (repairs).

## Known limits
- Without JavaScript the menu button cannot open the overlay, and below 900 px the five bar links are hidden. The footer repeats The lamps, Light by room, Lighting plans, Borrow a lamp and Repairs, but Late Thursdays is linked only from the overlay and no link leads to the questions, so on a phone those two are reached only by scrolling. The contact form also shows no thank-you line.
- The rooms track is held for about 2100 px of scrolling on a 1440 px screen and about 1900 px on a 375 px phone, and each room column is the screen height while held, so long texts can run under the photo on short windows.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: the rooms wrap into a grid of columns, each lamp row keeps its own photo, the repair photo is in colour with all steps lit, the bar stays in place and the wheel scrolls natively; only the first screen's load-in plays. With reduced motion on, nothing moves except hover effects.
- The photos below the first screen are lazy-loaded and come from Unsplash at the sizes in the URLs; self-host them before launch.
- Several small texts (13 px) carry the prices and notes.
- There is no online shop or basket: every button goes to an anchor on the page, so a real shop needs its own links.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Glim left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #ececec, `primary` #121212, `surface` #ffffff, `accent-light` #ffd000, `caption` #555555, `muted-foreground` #a3a3a3. DESIGN.md's `muted` is `muted-foreground` here, because shadcn/ui uses `muted` for light backgrounds. Fonts: `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
