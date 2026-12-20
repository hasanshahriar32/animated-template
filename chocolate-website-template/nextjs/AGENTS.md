# AGENTS.md: chocolate website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no client components besides `components/Motion.tsx`: the phone menu is a native popover and the questions are native `details`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion` and `data-8b-part`: the CSS and the scene scripts read them.
- `app/layout.tsx` (the motion switch on `<html>`) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration), and every `data-8b-*` attribute (`data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-bar`, `data-8b-bar-after`, `data-8b-off`, `data-8b-fixed`).
- The motion kit edits the DOM: `is-in` classes, spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not render those elements from state that changes their text or className.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Merle Cacao` is 11, `Made in Leith` is 13 (the opening title in `Opening.tsx`, the footer line in `Footer.tsx`). Change N with the text.
- The origins scene reads six items and six deck cards, and the seasons scene reads four panels: the counts are written into the scene CSS (`origins-mark-1` to `origins-mark-12`, the nth-of-type rules). Keep the two origins lists in step and change the CSS if you add or remove items.
- The scroll marks (spans with `data-8b-motion="mark"` and `data-8b-enter` in the nav, origins items and rooms rows) and `data-8b-bar` on the header (hide on scroll).
- The two-bar mark in the wordmark, the spark on the opening rule, the orange field in the rooms rows and the dim veil in the seasons panels are drawn with CSS: recolour them through `--color-1` to `--color-7`, where `--color-3` is the one hot colour.
- Colours and fonts are variables in `styles/` (tokens): `--color-1` #0b0a0a (page ground, text on orange), `--color-2` #f2efec (main text), `--color-3` #ff4e00 (the hot colour: buttons, prices, badge, rooms field, visit section), `--color-4` #a59d97 (secondary text), `--color-5` #181514 (raised cards, notice bar), `--color-6` #2c2826 (hairlines), `--color-7` #4c4542 (dimmed farm names). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the licence header and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row.
- Order a box and Book a tasting buttons in the opening: now `#seasons` and `#classes`; the owner's shop and booking pages. How a bar is made: now `#rooms`; keep it or link a page about the process.
- Reserve links in the seasons section (four boxes): now `#visit`; the order page of each box. Book a seat and Book a place in the classes section: now `#visit`; the booking page of each class. Write to us in the questions section: now `#visit`, or a `mailto:` link.
- The contact form in `components/sections/Visit.tsx` (fields `name`, `email`, `message`) and the newsletter form in `components/sections/Footer.tsx` (field `newsletter`) use a `mailto:` action with a placeholder address and store nothing. Point `action` at a form service (Formspree, Netlify forms) or a backend endpoint, or keep `mailto:` with the owner's address, or delete the form.
- The name Merle Cacao (any letter case), the favicon `app/icon.svg`, the title, description and Open Graph tags in `app/layout.tsx`.
- Photos (43, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and company: "We opened Merle in 2016", "Ltd, registered in Scotland" (journal, footer).
- Sourcing claims: six named farms with percentages (65 to 74%), "paid for before the harvest at three times the market price", sugar from one estate in Malawi, a Maya growers' co-operative (opening, origins).
- Process figures: eleven-kilo roasting batches, seventy-two hours of grinding, six weeks of rest, Easter shells four millimetres thick, a drum "older than the shop" (opening, rooms, journal).
- Boxes: four seasonal boxes with names, fillings, counts of 12 or 16 bonbons, months, and "Boxes over £40 travel free across the UK" (seasons, navigation).
- Counter menu: six items, drinks from £4.20 to £4.90, a flight at £8.50, milk options, hours "Tuesday to Sunday, 10:00 to 17:30" (counter).
- Classes: Tasting flight £24, Bonbon workshop £85, times, places and what each includes (classes).
- Reviews: five customers with towns and purchases; the portraits are stock photos (letters).
- Staff: Tomas Reid, head chocolatier, and his portrait. Articles: two titles with categories and dates (journal).
- Delivery and policies: UK delivery in two working days, summer posting days, shelf life, nut and vegan statements, company gifts, wholesale (questions).
- Location and contact: the placeholder address, shop hours, phone and email (visit, form actions).
- Notes: "Bars wrapped in recycled card", "Four short emails a year", a coffee roastery next door.

## Known limits
- Scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Elsewhere, with reduced motion or without JavaScript, the page shows its finished layout without the scroll motion.
- Without JavaScript the bar does not hide on scroll and wheel scrolling is not smoothed; the phone menu still opens, but a tapped link leaves it open (tap Menu again or press Escape).
- The forms open the visitor's mail program and send nothing. Connect a form service before launch.
- The held screens have minimum heights (540 px opening, 600 px seasons panels, 640 px on phones, 700 px letters): on a shorter window the lower edge stays below the fold while held.
- The dimmed farm names and faint heading words are decorative and low in contrast until they reach the reading line.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Merle Cacao left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #0b0a0a, `on-surface` #f2efec, `primary` #ff4e00, `caption` #a59d97, `raised` #181514, `hairline` #2c2826, `dim` #4c4542. Fonts: `font-kalnia`, `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Classes.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__tile`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
