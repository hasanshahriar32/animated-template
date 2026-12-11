# AGENTS.md: car detailing website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a car detailing studio that offers paint correction, ceramic coating and interior care. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). No animation library: the scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template is a separate download; edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `lib/motion/scenes.js` and `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - `opening-assembly`: `.opening__frame` `.opening__img`
  - `treatments-focus`: `.treat__name`
  - `measure-scan`: `.measure__rows`
  - `process-week`: `.process__days` `.process__day` `.process__shot`
  - `reviews-stair`: `.reviews__stage` `.reviews__track` `.reviews__card`
  - `footer-mark`: `.footer__mark`
- The interactive parts and what they read:
  - `components/sections/Nav.tsx`: phone menu (`.nav__toggle`, `.nav__overlay`, `.nav__close`), tint and hide on scroll (`data-scrolled`, `data-hidden`).
  - `components/ui/OpeningSection.tsx`: sets `data-loop` on `#opening` while the wordmark box is on screen; the CSS pauses the sheen with it.
  - `components/ui/ContactForm.tsx`: `.contact__status`, `data-sent`, `data-error`.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Vernis` is 6, `Paint correction` is 16, `Ceramic coating` is 15, `Interior care` is 13. Change N when you change a name.
- The sheen on the opening wordmark is a copy of the word: the text in `.opening__shine-text` (`components/sections/Opening.tsx`) must match `.opening__word`, so change the wordmark in both places.
- The measure bars are drawn from each row's `--measure-v` and the 240 µm scale (value / 240) in `styles/sections/measure.css` and `styles/scenes/measure-scan.css`. Keep the `<data value>`, `--measure-v` and the visible figure of a row in step.
- The process grid has five columns, and the reviews and treatments are lists the scenes read item by item; the process layout is drawn for exactly five days.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #0f0f0f (page ground, text on buttons and pale review cards), `--color-2` #ededed (text, button fill, footer wordmark, sheen, bars, focus outlines), `--color-3` #a9aea8 (opening wordmark, paragraphs under headings, spec labels, muted footer lines), `--color-4` #2f382f (deep green ground of the paint readings and studio sections, start of the reviews ground), `--color-5` #545e54 (sage ground of aftercare, button hover wipe, form underlines, question rules, the flagged row), `--color-6` #d4cccc (the six review cards), `--color-7` #1d1f1d (tag ground, photo placeholders, bar tracks, hairlines), `--color-8` #59523f (the ground the reviews reach at the end of their track). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, form, email) and the Open Graph image and favicon in `app/layout.tsx` and `app/icon.svg`: real value in, attribute out; no value, remove it.
- Book buttons and links in the nav, the phone menu, the footer and the Book a slot, Book an inspection and Book a maintenance wash links: now `#contact`; the owner's target is an online booking page, or keep `#contact` once the form is connected.
- The See the work link on the first screen: now `#work`; keep it or point it to a gallery or Instagram.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `email`, `car`, `treatment`, `when`, `notes`) sends nothing: it checks a name plus a phone or an email and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` before it resets the form, or delete the form.
- Phone and email links in the contact details, the footer and the phone menu: `tel:` and `mailto:` placeholders; the owner's real number and address.
- The name Vernis (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (16, Unsplash: opening 1, treatments 3, work 5, studio 1, process 5, aftercare 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices and times: Paint correction 2 to 3 days from £680, Ceramic coating 1 to 2 days from £890, Interior care 1 day from £240 (treatments); maintenance wash £95 every six to eight weeks (aftercare).
- Warranty and terms: a five-year coating warranty with a free yearly check, a price that does not move once the car is in, inspection free and about forty minutes (opening, treatments, faq, contact).
- Studio: one car at a time, daylight lamps on three sides, coatings cured at 20 °C, a filtered-air bay with a heated floor, the Ancoats, Manchester location (studio, contact, footer, title and description).
- Collection: a covered trailer within thirty miles of Manchester, free with any five-day treatment (faq, studio).
- Hours: Monday to Friday 8:00 to 18:00, Saturday by appointment; the reply within one working day (contact, footer).
- Paint readings: twelve panels from 98 to 214 µm, the factory range 95 to 130 µm, and the resprayed rear left door (measure).
- The five-day week: Monday inspect, Tuesday wash, Wednesday correct, Thursday coat, Friday hand over; a photo and the readings at the end of each day (process).
- Recent cars: 1973 911 T, 2023 coupé, 1966 convertible, 1952 roadster, 1979 911 SC, with micron figures and mileages (work).
- Owner reviews: six named people with their cars and their statements (reviews).
- Company: "Vernis Detail Studio Ltd" and the registration line (footer); the phone 0161 000 0000 and studio@vernis.example are placeholders.
- Policies: avoid brush car washes, touchless jet wash is fine in a pinch, a scratch through to colour is not erased, the yearly check (faq, aftercare).
- Photos are stock images of real cars; their alt texts name models and years that must match the studio's own work.

## Known limits
- Without JavaScript the Menu button on phones does nothing and the nav links are hidden below 900px width; the footer repeats Treatments, Process and Book only.
- The form does not send anything yet.
- Without scroll-driven animation support (Firefox today) the scroll scenes, the caption and photo effects and the smooth wheel are off and each section shows its finished layout: the opening photo whole, every bar at its value, the week as five columns, the reviews as an even row that scrolls sideways with snap; the opening load-in and the wordmark sheen still play. With reduced motion those stop too.
- The reviews and process stages are held with CSS sticky inside tall tracks (320vh and 250vh), so on short landscape windows the cards and columns can be tight.
- The readings scene is timed for twelve rows with the flagged panel eighth (`data-8b-fixed="12"`): with more or fewer rows, or the flag moved, the bars and the flag ground no longer meet the scan line. The five cars in `Work.tsx` (`data-8b-fixed="5"`) carry their drift offsets inline on each card, and the zoom inside the frame is set on the third card by `:nth-of-type`; an added car without them settles down from above like the first.
- Nav hide on scroll, the sheen loop and hover transitions are separate from the scenes: hide on scroll and hover effects keep running with reduced motion.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Vernis left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #0f0f0f, `primary` or `on-surface` #ededed, `neutral` #a9aea8, `tertiary` #2f382f, `secondary` #545e54, `card-pale` #d4cccc, `night` #1d1f1d, `olive-brown` #59523f. Fonts: `font-tiktok-sans`, `font-google-sans`, `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - text links: `.m-link` (inside: `.m-link__label`);
  - form fields: `.m-field` (inside: `.m-field__input`);
  - badges and tags: `.m-tag`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
