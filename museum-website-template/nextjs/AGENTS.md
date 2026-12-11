# AGENTS.md: museum website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a museum with free halls, a main exhibition, collection tours, learning sessions and membership. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the code uses:
  - `components/sections/Nav.tsx` (client component): `.nav__bar` (gets `is-solid` and `is-hidden` on scroll), `.nav__overlay` (`is-open`), `.nav__menu-btn`, `.nav__close`
  - `components/ui/StatusForm.tsx`: `.ct-status` with `data-sent` and `data-missing`
  - `components/ui/PausableSection.tsx`: the opening section gets `data-paused` while off screen, which the CSS reads
  - `lib/motion/scenes.js` (halls): `.hl-stage` `.hl-track` `.hl-hall` `.hl-plate`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Flight` is 6, `Insects` is 7, `Deep time` is 9, `Tide line` is 9, `Plants` is 6, `Mammals` is 7, `The Colour` is 10, `of Flight` is 9, `Learn` is 5, `Lates` is 5, `Wrenfield` is 9. Update it when you rename a hall, the exhibition or the museum.
- The opening shows one plate twice, as the ink layer and again inside the amber colour layer that covers it; both use the same photo address. If you change the plate, change both, and keep the alt text only on the first.
- The exhibition plate is one photo shown four times (three colour-filtered copies and the true image); the filters are SVG matrices at the top of `components/sections/Exhibition.tsx`. Use the same photo address in all four.
- The yellow strokes are empty spans coloured by `--color-4`, and the two glyphs in the field section are text characters (+ and ≈) in `--color-3`; recolour them through the palette variables.
- The learn cards, the contact columns and the two field glyphs carry their scattered start positions as style variables on each element; a card or column you add copies a neighbour's variables or starts from the CSS default.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #5995a8 (teal ground of the halls, sessions and contact, the solid nav bar), `--color-2` #ffffff (large uppercase words and text on deep teal), `--color-3` #0d1f2b (body text, nav, menu overlay, ground of exhibition, Lates, FAQ and footer), `--color-4` #eab12f (yellow accent), `--color-5` #f6d97c (pale yellow ground of the field section and lens discs), `--color-6` #c97f1c (amber ground of membership and of the opening), `--color-7` #e9f2f4 (pale ice ground of drawers and visit, cards, labels). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, map, form, phone, email): real value in, attribute out; no value, remove the row. The Open Graph image and the icon are in `app/layout.tsx` and `app/icon.svg`.
- Plan your visit button (`Opening.tsx`) and the Book a free ticket icon (`Nav.tsx`): now `#visit`; owner's target: a ticketing page or keep it on the visit section.
- Book the exhibition, Book a drawer tour, the Tickets links of the Lates, the session links, and the Join and Adopt buttons: now `#visit` or `#contact`; owner's target: the booking, ticket or donation page for each.
- Instagram and YouTube icons in `Nav.tsx` and the Instagram link in `Footer.tsx`: now the home pages; owner's target: the museum's own profile and channel.
- The Open the map button in `Visit.tsx`: now the OpenStreetMap home page; owner's target: the map link of the building.
- The two forms in `Contact.tsx` (fields `name`, `email`, `message`, and `newsletter`) send nothing: `components/ui/StatusForm.tsx` only validates and shows a status line. To connect them, post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the forms. Each form's two status texts are props in `Contact.tsx`.
- The Volunteer link in `Footer.tsx`: now `#contact`; owner's target: a volunteering page or email.
- The name Wrenfield Museum of Natural History (any letter case), the favicon, the title and description.
- Photos (20, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "Since 1868", "4.2 million specimens", "41,000 drawers", lending to "thirty countries", "38 scientists", three per cent on show.
- Hall contents and places: Flight, Insects, Deep time, Tide line, Plants, Mammals, with counts, floors and wings.
- The exhibition: "The Colour of Flight", the plate count, lenders, dates 14 November 2026 to 26 April 2027, Hall of Prints, £9.
- Tours and prices: drawer tours £8, Saturdays at 11:00 and 14:00; Lates £12, first Friday of the month; members free.
- Late dates and titles: 6 November, 4 December, 8 January, 5 February.
- Sessions: Tiny Naturalists, Specimen Detectives, Young Curators with ages, days and times, and free school visits.
- Membership prices and perks: Friend £40 or £60 for two, Fellow £90, Patron £250, Adopt a specimen £30, ten per cent in the shop.
- Opening times, last entry, closures, admission, bus numbers, station walk, access and quiet mornings.
- FAQ promises: free entry, step-free halls, wheelchairs, photography, the identification desk, the café, how to donate a specimen.
- Research projects and places: River Wend, Kingsbridge Bay, Hartmoor, with years and the 1931 and 1912 surveys.
- Contact: phone, group extension, email, address, "reply within two working days", the newsletter promise.
- Registered charity number ("registered charity 0000000" in the footer): put in the real one, or remove the line.
- The specimen label and plates ("Purple jackdaw", "Plate 14") and the bird, animal and plant pictures are stock illustrations; replace them with the museum's own collection items.

## Known limits
- Without JavaScript the phone menu button cannot open the overlay, and both forms reload the page instead of showing the status line.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll scenes and the smooth wheel are off and every section shows its finished layout. The opening load-in still plays in Firefox.
- On phones the hall panels keep a contained plate size, which leaves empty space between each plate and its text.
- Both forms only validate and show a status line; they need a real endpoint before launch.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and the demo name left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `secondary` or `surface` #5995a8, `on-night` or `white` #ffffff, `primary` or `on-surface` or `surface-night` #0d1f2b, `tertiary` or `accent-yellow` #eab12f, `accent-pale` #f6d97c, `accent-amber` #c97f1c, `neutral` or `surface-ice` #e9f2f4. Fonts: `font-gabarito`, `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__icon`, `.m-btn-2__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface` (inside: `.m-surface__row`, `.m-surface__rule`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
