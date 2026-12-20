# AGENTS.md: retreat website template (Next.js)

One-page website for a meditation or retreat house, with dated retreats, a daily timetable, teachers, rooms and an enquiry form. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only where CSS scroll-driven animations are supported and reduced motion is off.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ "--len": N }}` = characters in that display line, spaces included: `Tarn` is 4, `Still.` is 6. Update N when you change the text (opening wordmark, the word "Still.", footer wordmark).
- The wheel in `Practice` is placed by nth-child rules, one angle for each of exactly eight items, and the scene's start offsets use eight measured boxes. Add or remove an item only together with those rules.
- `Rooms` is built for four rooms (`--rooms: 4`, the scene styles the second to fourth photos by nth-of-type). The day colours in `Day` depend on the `data-band` values dawn, morning, noon, afternoon, evening, dusk and night, in that order. The retreat cards can be more or fewer.
- The hall, the waterline and the field behind the day are CSS and the colour variables in `styles/tokens.css` (`--color-1` to `--color-8`): recolour them there. Colours and fonts are variables in that file; body text needs 4.5:1 contrast.
- The nav is a native `popover` header with a `popovertarget` button; the questions are native `details`. Keep them as they are.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata, the license notice, and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row.
- Book a stay button in `Nav`, and the Book a retreat button in `Opening`: now `#contact`; owner's target: the booking page, or keep `#contact`.
- Five Book links in `Retreats` and the Write to the house button in the closing band: now `#enquiry`; owner's target: a booking page for each retreat, or keep `#enquiry` once the form is connected.
- Instagram, Newsletter and Bursaries links in `Footer`: now the Instagram home page, a mailto link with the subject Newsletter, and `#faq`; owner's target: the real profile, sign-up page and bursaries page.
- The form in `components/sections/Contact.tsx` (fields `name`, `email`, `retreat`, `note`) sends nothing and has no script: it posts back to `#enquiry` and the thank-you line stays hidden. Connect it to the owner's service (Formspree or similar, with a client component that posts `new FormData(form)` and shows the line), or delete it.
- The name Tarn (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (19, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and history: "Sitting together since 2009", "a shepherd's farm until 1971", Marian Holt's first long retreat in 1987.
- Place: Hollin Tarn, Hollin Fell, Coniston, Cumbria, "three hundred metres above the nearest road"; the address, phone and email are placeholders.
- Retreats, dates and prices: First Sit, Five Days Quiet, Lake Walks, The Long Quiet, Saturday Practice and the title "Retreats, 2026 to 27".
- Pricing policy: "A third of the places each season go at whatever you can pay".
- Teachers: Marian Holt, Tomás Reyes and Ines Adeyemi with their roles and histories; the portraits are stock photos of real people.
- Daily timetable: eleven times from 05:45 wake bell to 21:00 silence.
- Rooms: The Boathouse, eight Forest Rooms, The Loft, The Barn Room, and what is on the bed.
- House rules and capacity: silence times, one bowl at every meal, phones in a box, "Forty cushions".
- Food and access: vegetarian food, allergies, signal only at the gate, the house line.
- Contact details and times: phone hours, the minibus from Oxenholme at 15:10 on retreat Fridays, "usually the same week" and "within two days".
- Legal line: "a registered charity in England and Wales" (footer); remove it if the owner is not a charity.
- Beliefs: "Nothing here asks you to believe anything", "a skill, not a belief".

## Known limits
- Without scroll-driven animation support (before Chrome and Edge 138, Safari 26.2, Firefox 159), with reduced motion or with JavaScript off, the page shows its finished layout without the scroll motion: the wheel and rooms are static, the retreats wrap in a grid.
- The top bar turns grey only where the scroll motion plays; elsewhere it stays transparent and its white links and menu button are hard to read over light sections.
- The enquiry form sends nothing (see Replace).
- The pinned stages (practice, together, rooms) are one screen tall with overflow hidden; on short or landscape phone screens the eight wheel labels can be cut off and the room names can run into the captions.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Tarn left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #e0e1e0, `primary` or `on-surface` #111212, `secondary` #575b5c, `white` #ffffff, `hairline` #b4b8b9, `note-on-dark` #a0a5a6, `dawn` #c6cdd1, `dusk` #3c4346. Fonts: `font-kalnia`, `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
