# AGENTS.md: art gallery website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for an art gallery or kunsthalle with night hours. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.rm-plan` `.rm-lamp` `.rm-room` (rooms), `.sc-stage` `.sc-cell` `data-area` `.sc-title` (screening), `.ps-card` (pass).
- `.nav-bar` `.nav-menu` `.nav-overlay` `.nav-close` in `components/ui/NavBar.tsx`, and `.ct-form` `.ct-status` `data-sent` in `components/ui/ContactForm.tsx`: the styles use them.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Art after dark` is 14, `Ines Varga` is 10, `Tomas Reyl` is 10, `Oumar Diallo` is 12, `Lev Aranda` is 10, `Ruben Hale` is 10, `Before you come` is 15. The footer wordmark ("Noct" + "urna"), the two rails and the five artist names are sized by it: if you rename the brand, a rail phrase or an artist, change N.
- The relay row has exactly eight cities, the rooms plan four rooms and the pass row three cards; the grid columns and the motion timings are built for those counts. The programme has six rows and six arch photos, one per row (the motion CSS times photos two to six by position), and the screening grid has eight credit cells.
- The arch shapes, stars, discs, the glow and the dot are CSS and SVG, not images: recolour them through the colour variables in `styles/tokens.css`. The two-weight headings use a variable font (weight 200 to 900); the artists motion animates the weight itself.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground of the light sections, text on the dark screens and footer), `--color-2` #101014 (text and hairlines on light sections, the dark night screens, the footer, filled buttons), `--color-3` #c6ddf7 (the light-blue journal section, the dawn disc behind the form, the Get a pass button, the Patron card), `--color-4` #f0654a (coral accent: glow, dot, room lamp, relay line, button hover fills, the Night Pass card), `--color-5` #5a5b64 (secondary text on light sections), `--color-6` #a9abb6 (small secondary text on the dark screens, the menu overlay and the footer). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a pass button in the opening (`components/sections/Opening.tsx`): now `#pass`; the owner's ticket or membership shop, or keep `#pass`. See the season link: now `#programme`; keep it or the full programme page.
- Details link in the first programme row and the Book a seat button in the screening: now `#screening` and `#pass`; the event page and the ticket page of the screening. Book links in the other five programme rows: now `#pass`; the ticket page of each event.
- Plan a visit button in the rooms: now `#contact`; the visitor information page, or keep it.
- Buy a ticket, Join and Become a patron buttons on the three pass cards: now `#contact`; the ticket shop, membership signup and patron signup pages.
- Ask for the note and Ask for it links in the journal: now `#contact`; the article pages, or keep `#contact` if notes are sent on request.
- Instagram link in the footer: now https://www.instagram.com/; the owner's profile. Newsletter link: now a `mailto:` link with the subject Newsletter; the newsletter signup page.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Nocturna (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (19, Unsplash: programme 6, rooms 4, artists 5, screening 1, journal 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Opening hours: Thursday to Sunday, 21:00 to 02:00, last entry 01:30, garden bar closing ten minutes earlier (opening, menu overlay, FAQ, contact, footer).
- Free entry before 22:00, children only before 22:00 with an adult, 16 and over after that (opening, FAQ).
- The building: a former printing house, four rooms, a projection hall and a walled garden; step-free access with a lift to the first floor (rooms, FAQ).
- Programme: six events with dates, times, titles, formats and rooms, from 16 October to 11 December 2026.
- Resident artists: five names with disciplines and the events they run.
- The screening: film title, director, year, 92 minutes, doors 23:30, film at 00:00, the synopsis, ninety seats, reservations until Thursday noon.
- The relay: eight partner cities and time zones, the last Friday of each month, the next date and the 11:00 Rotterdam start time.
- Prices: €14 a visit, €12 a month, €40 a month, €9 at the door, what each pass includes.
- Photography rules: no flash, no photographs in the Red Room during its installation.
- Journal notes: three titles, an 8 minute read and a curator.
- Address, email, phone and the Instagram profile (contact, menu overlay, footer).
- "© 2026 Nocturna Kunsthalle" and "A kunsthalle with night hours" (footer).

## Known limits
- Without JavaScript the Menu button cannot open the overlay, and the overlay is the only place the "Residents" and "Midnight screening" links exist on phones. The bar links are hidden under 900 px.
- The contact form does not send anything: it only shows the thank-you line. Connect Formspree, Netlify Forms or your own endpoint, or replace it with a link.
- The rooms and screening sections stick in place for the length of their scroll; on short screens or in landscape on phones the room captions and the credits grid are tight.
- The relay city text passes through a mid-grey for a moment while the night fills its cell.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the scroll motion and the smooth wheel are off and the page shows its finished layout: no sticky stages, all four rooms lit, the film still inside its middle cell, the relay cells light, the pass cards in their row. In Firefox the opening glow and stars still move; with reduced motion they stay still.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Nocturna left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `on-primary` or `neutral` #ffffff, `primary` #101014, `accent-dawn` #c6ddf7, `tertiary` #f0654a, `secondary` #5a5b64, `caption-night` #a9abb6. Fonts: `font-pliant`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Pass.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn-2__icon`);
  - icon buttons: `.m-iconbtn`, `.m-iconbtn-2`;
  - text links: `.m-link`, `.m-link-2` (inside: `.m-link__icon`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
