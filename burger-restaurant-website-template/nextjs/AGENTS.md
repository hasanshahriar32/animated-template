# AGENTS.md: burger restaurant website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a burger bar or casual diner with a loud, friendly look. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts and the selectors they and the scene scripts use:
  - `components/sections/Nav.tsx`: `.nav__more` `.nav__close` `#nav-sheet` (the phone menu sheet, shown by state), `is-tucked` on `#nav` (hide on scroll)
  - `components/ui/IdleImage.tsx`: `.op-photo--b` `.op-photo__img` (the opening photo, `data-idle` off screen)
  - `components/ui/BookForm.tsx`: `.vs-form__status` `data-error` `data-sent`
  - scenes in `lib/motion/scenes.js`: `.sm-stage` `.sm-photo` (smash), `.ru-wrap` `.ru-list` (rules)
- The scalloped stickers, the check strip in the footer and the check reveal are CSS shapes, gradients and masks, not images: recolour them through the colour variables.
- The menu board is a two-column CSS grid of six cells with alternate rows reversed by :nth-child rules. Each cell carries its slide-in start in an inline style, so add or remove burgers in pairs and copy the style of the row they join.
- The griddle photo is set to 400% height inside a clipped frame and squeezed by CSS with a factor `lib/motion/scenes.js` measures, so keep the photo's wrapper and the image structure when you swap the picture.
- The rules section builds its black band from a copy of the list (made on load by the scene script), so keep each rule as one list item with a text paragraph and a note paragraph.
- The room holds exactly three stories (`data-8b-fixed="3"`): on wide screens the held photo column is a CSS grid of three rows, so another count needs that rule changed.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #d7f36b (navigation bar, lime menu cells, pickles, rules and booking grounds, headings on dark bands, two of the six quote cards, footer check strip), `--color-2` #131510 (text, thin rules, griddle and nights bands, footer, the black band over the house rules), `--color-3` #12801f (filled buttons, round icon buttons, plus icons on the questions), `--color-4` #0b3a17 (the opening's text panel, every second menu cell, the quotes band, hard shadows under buttons, cards and stickers), `--color-5` #ffffff (menu, room and questions grounds, sticker faces, four quote cards and the booking form, text on dark bands), `--color-6` #e2382a (only the small diamond above the text on each sticker). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, map, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a booth (6+) link in the top bar and the Book a booth button in the phone menu (`components/sections/Nav.tsx`): now `#book`; the owner's booking page (OpenTable, SevenRooms, Resy) if there is one, or keep `#book` once the form is connected.
- Map pin button in the top bar: now `#visit`; keep it, or point it at the Google Maps listing.
- Phone buttons and links (top bar, questions, visit section, footer): now a `tel:` link to the demo number; the bar's own number as `tel:+44...`.
- Open in maps link in the visit section: now a Google Maps search for Glasgow; the bar's own Google Maps link.
- See the menu button in the opening: now `#menu`; keep it, or link a PDF or online ordering page.
- The booking form (`components/ui/BookForm.tsx`, fields `name`, `phone`, `date`, `time`, `party`, `note`) sends nothing: `submit()` checks the fields, shows the thank-you line and resets them. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms) or booking system in `submit()` before it shows the line, or delete the form.
- The name Dilly's (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (14, Unsplash: opening 1, menu 6, smash 1, pickles 1, room 3, nights 1, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Place and contact: 1 Example Street, Merchant City, Glasgow G1, the phone 0141 000 0000 and hello@dillys.example are placeholders (visit, FAQ, nav, room, quotes, footer, title and description).
- Seating: "Forty seats", twelve counter stools, booths for six (room, rules).
- Hours: Mon to Thu 12:00 to 22:00, Fri and Sat 12:00 to 00:00, Sun 12:00 to 21:00; "Open till midnight on Fridays and Saturdays", the street window open till one on Fridays, "Open every day from noon" (visit, room, nights, footer).
- Prices: all six burgers (£7.50 to £11), six sides and drinks (£3.50 to £6), the jar price £6 (menu, pickles).
- Offers: Two Little Smashes for £12 from five on Wednesdays, kids eat free with a grown-up burger on Sundays from noon till six, Monday Pickle Club tasting and vote (nights).
- Sourcing claims: beef from one Ayrshire farm, potato buns baked in Partick, seventy grams of chuck and brisket, pickles cured upstairs at seven (opening, smash, pickles).
- Staff: Ruth fills the jars every morning (pickles).
- Booking policy: bookings for six or more, booths seat six, the form is for six to twelve people, confirmation by text within the hour (FAQ, rules, visit).
- Diet and allergens: a vegetarian Green Room, vegan bun and cheese on request, gluten-free buns with shared griddle and fryer, allergen card at the counter (menu, FAQ).
- Other policies: dogs welcome in the back booths with a water bowl, no delivery, collection from the street window in ten minutes (FAQ).
- Reviews: six quotes with first names and Glasgow areas (Ailsa, Tom, Priya, Callum, Mairi, Jonah), invented for the demo (talk).
- Social profiles: the Instagram and TikTok links (footer) point to example handles.
- Footer: "© 2026 Dilly's Burger Bar, 1 Example Street, Glasgow. Open every day from noon." and the tagline naming Example Street: the legal name and street.

## Known limits
- The booking form sends nothing: connect a form service or a booking system before publishing.
- On screens under 900 px wide or 640 px tall the griddle scene, and under 900 px wide the room scene, switch to lighter versions without the held stage.
- The stylesheet still carries rules for a lime hero with a band and a sticker that no markup uses; they can be deleted.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion, the scroll motion and the smooth wheel are off and each section shows its finished layout: the griddle is not held, the room shows each photo beside its story, the house rules are a plain list without the black band, and the opening photo does not drift. The opening's load-in still plays in Firefox, not with reduced motion.
- The nav hide-on-scroll and the hover transitions keep running with reduced motion.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Dilly's left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `lime` #d7f36b, `on-surface` or `ink` #131510, `primary` or `green` #12801f, `secondary` or `forest` #0b3a17, `surface` #ffffff, `tertiary` or `sticker-red` #e2382a. Fonts: `font-bricolage-grotesque`, `font-besley`, `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge` (inside: `.m-badge__back`, `.m-badge__edge`, `.m-badge__label`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
