# AGENTS.md: golf club website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no section scripts: the phone menu is a native popover and the questions are native `details`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-copies`, `data-8b-box`, `data-8b-enter`, `data-8b-bar` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, line spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '7' }}` on the name "Sandlow" in the opening h1 and on its outline copy = characters in it: `Sandlow` is 7. The outline copy (`data-copy-of="opening-name"`) must match the h1 text; edit both by hand.
- The wind keyframes are written for exactly four winds in the order west, south-west, east, north (bearings 270, 225, 90, 0), with two hidden marker spans (`.wind-mark-1` to `.wind-mark-8`, each with `data-8b-enter`) per wind. Keep four winds, or rewrite the keyframes in `styles/` and the marker pairs together.
- The three clubhouse cards are placed by nth-child rules, the three hours rows span four columns each, and the four land notes and four contact columns sit in grids sized for those counts. The membership rows alternate stripes by nth-child and each carry an empty `.mb-band` span that the membership animation scales.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, outline type, text over photos), `--color-2` #0d3a22 (deep green: club name, buttons, display type, footer ground), `--color-3` #e9f0e6 and `--color-4` #d7e4d2 (the two stripes), `--color-5` #56645b (secondary text), `--color-6` #2c5a33 (photo loading field, button hover), `--color-7` #121a15 (body text). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the copyright notice (the one condition of the MIT license) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email): real value in, attribute out; no value, remove the row. No image: drop `og:image` and set `twitter:card` to `summary` in `app/layout.tsx`.
- Book a tee time button in `components/sections/Nav.tsx` and Book twilight link in `Opening.tsx`: now `#visitors`; the owner's tee sheet or booking system, or keep `#visitors` once the form works.
- Walk the eighteen holes and Become a member links (`Opening.tsx`): now `#course` and `#membership`; keep, or point to a course guide PDF and a membership application page.
- Book a lesson button (`Academy.tsx`): now `#contact`; the pro shop's booking page. Ask about joining button (`Membership.tsx`): now `#contact`; the membership enquiry page.
- The Request a tee time form (`components/sections/Visitors.tsx`, fields `name`, `email`, `date`, `players`, `time`, `message`) has action `#` with method post and sends nothing; there is no script and no thank-you line. Connect Formspree (post `new FormData(form)` from a small client component) or Netlify, or delete it.
- Phone and email links (`Contact.tsx`): placeholder `tel:` and `mailto:` values to the club's real ones.
- The name Sandlow Golf Club (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (11, Unsplash: opening 2, visitors 1, course 1, clubhouse 3, wind 1, academy 1, land 1, fixtures 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and history: "since 1897", first nine holes laid out by fishermen and a schoolmaster (opening, footer, description).
- Place: Sandlow Bay, Northumberland, "Sandlow Halt" station, the A1 and the Bay turning, the lifeboat station.
- Course data: par 71, 6,660 yards from the back tees and 6,120 from the yellow, names, pars and yards of all 18 holes, front nine 35 and 3,224, back nine 36 and 3,436.
- Course claims: no trees, no sprinklers, sheep grazing November to March, greens cut at five millimetres and fed twice a year with seaweed, skylark nesting areas between the 13th and 16th.
- Wind and results: hole by hole advice for four winds, "the prevailing wind, two days in three", a club championship won over par twice in a northerly.
- Visitor green fees: £95 and £120 in summer, £55 and £70 in winter, £65 twilight, £20 junior, tee times from 9:30 and after 2 pm at weekends.
- Membership: five categories with yearly fees of £1,480, £1,050, £690, £520 and £95, no joining fee, no waiting list, three rounds with a member, the county union levy.
- Lessons: head professional Iona Carrick, eleven years at the club, a 300-yard practice ground, prices £48, £110, £150 and £6, ages 8 to 16.
- Clubhouse: sixty seats, three cask ales, four rooms upstairs from £95 a night, opening hours for clubhouse, kitchen and pro shop.
- Competitions: five named events with 2027 dates and fees.
- Rules and hire: dress code, handicap limit of 36, club sets at £30, four buggies at £35, dog rules, the refund or move policy when frost or a gale closes the course.
- Contacts and address: placeholder phones 01632 000 000 and 01632 000 001, office@sandlow.example, "1 Example Road, Sandlow Bay, Northumberland NE66 0AA", office hours Monday to Saturday 8:00 to 17:00.
- The promise for the form's status line, if a thank-you line is added.

## Known limits
- The tee time form sends nothing and shows no status line. Connect a real endpoint before use.
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout: the scorecards sit level beside the photo, all four winds show at full strength and the photos are in place.
- The phone menu is a native popover: it is not closed by tapping a link without the motion script, and its button keeps the Menu label while open.
- The outline copy of the heading in the land section is a thin white stroke over a photo and is hard to read on a bright picture; check it after changing the photo.
- The held stages (the scorecards and the wind panel) need a screen tall enough to show the tables or the panel; on very short windows they may crop.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than the versions above shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` #0d3a22, `surface-stripe` #e9f0e6, `neutral` or `surface-stripe-deep` #d7e4d2, `secondary` or `caption` #56645b, `tertiary` or `field` #2c5a33, `on-surface` #121a15. Fonts: `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Academy.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
