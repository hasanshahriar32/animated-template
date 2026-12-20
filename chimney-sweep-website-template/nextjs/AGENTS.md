# AGENTS.md: chimney sweep website template (Next.js)

One-page website for a chimney sweeping company, for homeowners who book a sweep, an inspection or a repair. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There is no section script to port: the menu is a native `popover`, the questions are `details`, and all motion comes from CSS scroll-driven animations plus `lib/motion/runtime.js`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off`, `data-8b-enter` and `data-8b-box`: the CSS and the motion runtime read them.
- The motion switch in `app/layout.tsx` (sets the live flag on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with no reduced-motion preference, scripting enabled, and support for `animation-timeline: view()` and `sibling-index()`.
- The motion runtime edits the DOM: `is-in` classes on revealed elements, line and letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className. The long review keeps `data-8b-split="lines"`.
- The visit stage is built for exactly four steps: its CSS sets `--visit-last` to 5 and the track height to 100vh plus 5 times 85vh (`styles/sections/visit.css`). Add or remove a step and change both.
- The services band reads the list height from `data-8b-box="services-list"` and the opening's soot panel reads the narrow photo from `data-8b-box="opening-narrow@section"`; keep those attributes on their elements.
- The soot panel, the report stub, the round stamp and the arrow mark are CSS and inline SVG, not images: recolour them through the colour variables in `styles/tokens.css`. Check marks are paths with `pathLength="1"` that the report animation draws.
- Each rooftop column is a div in the three-column grid and the rooftop animation moves the first three by position; keep three columns.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #0c1311 (soot: first screen, nav bar, services and rooftops panels, visit stage, report card, footer, and text on light grounds), `--color-2` #ffffff (page ground, text on soot, question rows, form fields), `--color-3` #ddf46a (the one accent: headline accent words, buttons, step badges, report prices, check marks, stamp, services band, footer phone and titles), `--color-4` #59625e (secondary text on white and pale panels), `--color-5` #a4aea9 (secondary text on soot), `--color-6` #edf0ee (pale panel behind the report, questions and form), `--color-7` #18211e (ground behind every photo frame), `--color-8` #2c3632 (hairlines and outlines on soot), `--color-9` #d6dcd9 (hairlines, field borders and chip outlines on light grounds). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it. Keep the copyright notice in LICENSE.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a sweep buttons (`components/sections/Nav.tsx`, `Opening.tsx`, `Report.tsx`, and the footer list in `Footer.tsx`): now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- See prices button at the end of the services panel (`Services.tsx`): now `#report`; keep it, or a full price list page.
- Read what customers say link (`Crew.tsx`): now `#reviews`; keep it, or the review profile page.
- Send request button and form in `components/sections/Contact.tsx` (fields `name`, `phone`, `email`, `town`, `job`, `fuel`, `notes`): the form posts to `#` and nothing receives it. Set the form `action` to the owner's endpoint (Formspree, Netlify or similar), or delete the form.
- Privacy and Terms links in `Footer.tsx`: now `#privacy` and `#terms`, which match no element; the owner's policy and terms pages.
- The name Updraft Chimney Co. (any letter case), the favicon `app/icon.svg`, the title and description in `app/layout.tsx`.
- Photos (19, Unsplash: opening 3, services 6, visit 1, crew 1, reviews 1, rooftops 6, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and crew: "six certified sweeps working the Hudson Valley since 2009" (opening), "Six sweeps and one rule" (crew), "Six jobs, one crew" (services).
- Numbers: about 2,300 chimneys a year and a 4.9 rating from 410 reviews (opening), report number "No. 4127" (report stub).
- Prices: sweep $189, camera inspection level 2 $95, stove or insert service $149, return visit $0 (report).
- Guarantee: a free return and fix if the fire smokes into the room within 60 days, no call-out fee (report).
- Credentials and cover: CSIA certification, NFPA 211 inspections, insured to $2M, "Licensed and insured in New York State" (opening chips, crew, footer).
- Visit details: about an hour for one flue, thirty to forty-five minutes more for a stove or insert, a two-hour arrival window with a text when the crew leaves the previous job, the fire out for a full day before (visit, faq, crew).
- Service promises: no upselling at the door, extras quoted in writing with photos, a written report with photos and the next sweep date before leaving, every sweep rides along for a full season before working alone.
- Fuels and appliances served: wood, pellet, oil and gas (opening, faq, contact form).
- Reviews: the four quotes with names and towns (Marisol Keane, Owen Pratt, Hannah and Luis Ortega, Dev Raman) and their stories (reviews).
- Places: Kingston NY as the base, the four counties Ulster, Dutchess, Columbia and Greene, the ten towns of the footer list, and the rooftop captions (contact, footer, rooftops).
- Contact: the phone (845) 000-0000, hello@updraft.example, the address 1 Example Street, Kingston, NY 00000, hours Monday to Friday 7:30 to 17:30 and Saturday 8:00 to 13:00 (contact, footer, menu overlay).
- Booking terms: "September and October fill fast", a text with a two-hour window within one working day (contact).
- Fire advice: yearly sweep or every two cords of wood, level 2 inspection on a sale, after a chimney fire or when the appliance changes, and the 911 note (signs, faq, footer).
- "© 2026 Updraft Chimney Co." (footer).

## Known limits
- The request form does nothing: the browser asks for the name and phone, then Send request posts to the page itself and shows no thank-you line. Connect a form service before use.
- Without JavaScript the nav does not hide on scroll, the wheel scrolling is the browser's own and the long review is not split into lines. The questions and links still work and the menu button still opens the phone menu, but tapping a link there no longer closes it until the close button is pressed.
- Older browsers, reduced motion and switched-off JavaScript show the finished layout without the scroll motion, entrance effects, the opening's load-in and haze loops and the smooth wheel.
- The visit stage is pinned at the height of the screen with cards up to 560px tall, so on short landscape screens the card text sits close to the edges of its frame.
- The Privacy and Terms links point to `#privacy` and `#terms`, which exist nowhere on the page.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Updraft Chimney Co. left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `soot` or `on-surface` #0c1311, `surface` #ffffff, `primary` #ddf46a, `on-surface-muted` #59625e, `on-soot-muted` #a4aea9, `surface-pale` #edf0ee, `soot-raised` #18211e, `soot-line` #2c3632, `outline` #d6dcd9. Fonts: `font-national-park`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
