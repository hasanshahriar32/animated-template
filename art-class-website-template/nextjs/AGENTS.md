# AGENTS.md: art class website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an evening drawing and calligraphy school. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. There are no client components: the phone menu is a native `popover` and the questions are native `details`.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-box`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts the motion code once, after hydration). The motion kit edits the DOM (`is-in` classes, letter and word spans, `--i` on item groups): do not move such elements into components whose state changes their text or className.
- The three highlighted phrases in the method paragraph carry `style={{ '--md-at': N }}`, the number of the first word of the phrase counted in words. If you change the words before a phrase, update N.
- The courses scene is written for five courses (`--cr-count: 5` and one `nth-of-type` rule each), the wall scene for three rows, and the kit layout places six items on a three-column grid by `nth-of-type` rules. Add or remove items only together with those rules. The contact bands are nine spans with their own angle (`--ct-a`) and colour (`--ct-c`).
- The first screen's photo window is set by `--op-lx`, `--op-wx`, `--op-tx` and `--op-hx` on `#opening` (phones set their own). Move the photo slot only by changing them.
- The paper grid, highlighter, red pen rings and ink bands are CSS and SVG, not images: recolour them through the colour variables in the tokens file in `styles/`. The red ring draws itself with a dash length set in the motion CSS, so keep the ring's path or update the dash numbers.
- Colours: cream paper #fbf5ec, ink #1f1d1a, highlighter #f3ec74, red pen #b8321e, pencil #635d55, blue, green and amber only for the contact ink bands, white mount #fffdf8. Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the license header and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social): real value in, attribute out; no value, remove the row.
- Book a taster buttons (`components/sections/Nav.tsx`, `Opening.tsx`) and the Reserve a place links in each course (`Courses.tsx`): now `#contact`; the owner's booking or enrolment page, or keep `#contact`.
- The Book a free taster button on the contact card (`Contact.tsx`): now a mailto link with the subject "Taster evening"; the owner's booking page, or the mailto with their own address. Phone and email links there are placeholders.
- The name Ductus (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (20, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Courses and fees: Drawing from Observation 10 weeks, Tuesdays 18:30 to 20:30, £240; Broad-Nib Italic 8 weeks, £210; Pointed-Pen Copperplate 8 weeks, £225; Brush & Ink 6 weeks, £180; Line & Wash 6 weeks, £190.
- Location: Glasgow, "Merchant City", a studio address, phone, email (all placeholders).
- Class size and format: eight to a table, two tables at most, "no talent test".
- Evening timetable, term dates ("next term starts 12 January"), the June show, the free taster "every second Monday at 18:30".
- Tutors: Isla Brennan, Hamish Ure, Lena Vogt (stock portraits whose alt texts name them).
- Students and quotes: Morag Lindsay, Euan Kerr, Priya Nair with their courses.
- Kit contents and the policies in the questions (catch-up evening, left-oblique nibs, gift places valid for a year).
- Office hours (Mon to Fri, 12:00 to 18:00) and the footer copyright.

## Known limits
- Scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout.
- The handwritten notes use a joined script font at 13 to 15 px and the red notes are decorative: check contrast before using them for anything the reader must act on.
- The first screen stays pinned for one screen of scroll while the dark statement screen slides over it; the course print stays pinned for about three screens on wide screens, which can feel tight on short phones in landscape.
- The page has no booking form: connect your own booking tool before launch.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; an older browser shows the static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #fbf5ec, `primary` or `on-surface` #1f1d1a, `highlighter` #f3ec74, `tertiary` or `red-pen` #b8321e, `secondary` or `pencil` #635d55, `band-blue` #3049b4, `band-green` #2d8c58, `band-amber` #d89b2b, `mount` #fffdf8. Fonts: `font-kalnia`, `font-miranda-sans`, `font-playwrite-us-trad`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__line`);
  - text links: `.m-link`, `.m-link-2`;
  - panels and cards: `.m-surface` (inside: `.m-surface__photo`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
