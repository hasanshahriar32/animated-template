# AGENTS.md: farm website template (Next.js)

One-page website for a pick-your-own fruit farm that also sells jam and holds evening events. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no client components of its own: the menu is a native `popover`, the questions are native `details`, and the only script is `lib/motion/runtime.js`, started by `components/Motion.tsx`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-copies`, `data-8b-box`, `data-8b-bar` and `data-8b-enter`: the CSS and the motion script read them. Items ordered by `--i` follow their group; counts the CSS fixes are marked with `data-8b-fixed`.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion script edits the DOM: `is-in` classes on revealed elements, letter spans in split text, copies of the opening photo and the caption names, measured `--*` variables. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '10' }}` on the opening heading and the footer mark = characters in the farm name, spaces included: `Pippin Row` is 10. Update it when you change the name, or the word will overflow or look small.
- The strawberry strips in the grown section sit in a four-column grid (two on phones) and the motion reads the position of each item by its order: keep four items, or change the column counts in `styles/` together with the markup. Keep `data-8b-copies` on the caption name and on the photo at the top of the opening (`6`).
- The seven snapshots are placed by nth-child rules in the CSS and each has its own `--snapshots-depth` inline; the four evening tickets get their stacking order from nth-child rules. Add or remove items together with those rules.
- The ticket shapes, the stamp and the dots in the logo are CSS, not images: recolour them through the colour variables in `styles/`.
- Colours and fonts are variables in the tokens file (`styles/`): `--color-1` #f5f2e8 (page ground, text on the dark green screens, field fill), `--color-2` #1e3a28 (body text, the dark opening screen, the evening tickets, ticket borders), `--color-3` #a6cba6 (ticket fill, menu and footer ground), `--color-4` #4c875a (wordmark, section headings, hairlines), `--color-5` #f3a266 (the action fill on buttons, focus outline on dark grounds), `--color-6` #b8293a (ripeness: crop name in focus, status notes, kitchen prices). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep the copyright notice in LICENSE, the `generator` entry in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, form, email, phone, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`). The Open Graph settings are in `app/layout.tsx`.
- Book a picking slot button in the opening, and the Book a late slot, Book a morning, Ask for a seat and Plan a visit links in the evening tickets: now `#visit`; the owner's booking or enquiry URLs, or keep them on the form.
- The form in `components/sections/Visit.tsx` (fields `day`, `time`, `pickers`, `name`, `email`) has `action="#"` and no script, as in the pure HTML and CSS version: the browser checks the required fields, then the page reloads and nothing is sent. Connect your form service or booking system, or delete it. The `data-done` and `data-error` lines are not used by any script.
- Open in maps link in the find-the-gate section: now a Google Maps search for Lynsted, Kent; the owner's map link.
- Instagram and Facebook links in the footer: now the home pages; the owner's profiles.
- The name Pippin Row (any letter case), the favicon `app/icon.svg`, the title and description in `app/layout.tsx`.
- Photos (32, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Size and crops: "twelve acres", "six crops".
- Seasons and places for strawberries, raspberries, cherries, plums, apples ("eleven varieties") and pumpkins.
- Prices per kilo (£6.80, £11.50, £9.40, £4.20, £2.80, pumpkins £2.50 to £9 each) and the farm kitchen prices (jam £5.50, apple juice £4, cherry pie £14 or £3.50 a slice, plum and almond tart £12, punnets £5).
- Opening hours: "Gate open today, 9am to 6pm" in the navigation, weekday, Friday evening and weekend hours, the closed season.
- Events and dates: late picking, little pickers' mornings, the orchard supper, pumpkin weekends.
- Booking rules ("Weekend mornings fill up by Thursday", school groups) and visitor rules (dogs, card or cash, paths for wheelchairs and buggies, toilets, closing the low field in rain).
- Place and directions: Lynsted, Kent, "ten minutes off the M2 at junction 5", the station walk, the address "1 Example Lane, Lynsted, Kent ME9 0ZZ".
- Contact: email, phone, the handle "@yourfarm" and profile links.
- Farm details: bees, the blueberry trial row, the jam shelf by the gate, the coffee van, the honesty shelf.
- Footer: "© 2026 Pippin Row Farm, Lynsted" and "Grown and picked in Kent": your legal name and place.

## Known limits
- Scroll-driven motion needs a current browser (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers and reduced motion show the finished layout without it.
- The held parts add scrolling: the opening photo about 2.2 screens, the strawberry strips 2.8 screens, the kitchen row as long as its overflow, and the evening tickets stick one under another until the list ends.
- The dimming of the evening photos is driven by values the motion script measures from the position of each ticket. `components/Motion.tsx` creates a ticket's dimming animation again whenever those values change (Chrome would otherwise keep the first, early range): keep that if you change the tickets.
- The deep green headings are about 3.8:1 on the off-white ground: large type only; keep small text in the dark green.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean; `data-8b-placeholder` and Pippin Row left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `paper` #f5f2e8, `primary` or `on-surface` or `ink-green` #1e3a28, `neutral` or `sage` #a6cba6, `secondary` or `leaf-green` #4c875a, `action-peach` #f3a266, `tertiary` or `ripe-red` #b8293a. Fonts: `font-kalnia`, `font-national-park`, `font-playwrite-us-modern`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
