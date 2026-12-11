# AGENTS.md: electric scooter website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for an electric moped or scooter maker, with models, colours, ownership plans, home servicing and test rides. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and other `data-8b-*` attribute: the CSS and the motion kit read them. Items ordered by `--i` follow their group; `data-8b-fixed` marks a group whose count the CSS fixes (see Known limits).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter or line spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/sections/Nav.tsx` (client component): `#nav` `#menu` `.nav__menu` `.menu__close`; it sets `is-scrolled` and `is-hidden` on the header
  - `components/ui/BatterySection.tsx`: `.bt-note`, sets `--bt-nh` on the section
  - `components/ui/ContactForm.tsx`: `#contact` `.cn-form` `.cn-status` `data-ok` `data-error`, sets `--cn-nh` on the section
  - `lib/motion/scenes.js`: `.dt-mosaic` `.dt-tile` `.dt-tile--text` (details), `.rv-wall` `.rv-card` (reviews)
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Lido` is 4, `Harbour` is 7, `Mustard` is 7, `Postbox` is 7, `Hush.` is 5. The footer wordmark and each paint name are sized from it, so update it when you rename.
- The counts the CSS motion fixes are marked with `data-8b-fixed`: three model cards and three frame photos, four paint fields, three service steps, six details tiles, two plan cards and six reviews. The model notch steps by card height and the paint track slides by quarters, so another count needs those scenes rewritten.
- The notched panels are CSS clip-path shapes driven by custom properties (`--n` and `--nd`): change the sizes there, not with extra wrappers.
- Each model photo appears twice in the lineup, in its card and in the frame; change both.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #e7e8ea (page background, form field fill and the nav bar once scrolled), `--color-2` #121315 (text, the opening's black field, round and pill buttons, the monthly plan card, the menu overlay and the footer), `--color-3` #cdd0d4 (hairlines, form field borders, the FAQ rules, and the greyed model cards and service step numbers before they light up), `--color-4` #ffffff (cards and surfaces, light buttons, text on dark panels and captions on photos), `--color-5` #d23624 (the accent: the logo mark, button hover fill, the charging figure, list dots, the footer wordmark's full stop and the Postbox red paint field), `--color-6` #4d5158 (secondary text on light grounds), `--color-8` #a2a7ae (secondary text on dark grounds), `--color-9` #23746c (Lido green), `--color-10` #22477f (Harbour blue), `--color-11` #e2ac2a (Mustard, whose text switches to the near-black); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Test ride button in the top bar, Book a test ride on the first screen, Order in the paint section, Order yours and Start riding monthly in the ownership section, Test ride in the menu and the footer: now `#contact`; owner's target: your booking or order page, or keep `#contact` once the form is connected.
- Order button in the top bar: now `#ownership`; owner's target: your shop or checkout page.
- How the battery works button on the first screen: now `#battery`; owner's target: keep, or a page about the battery.
- Phone links in the top bar, menu, questions, contact section and footer: now `tel:+442000000000`; owner's target: your showroom phone number.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `email`, `model`, `day`) sends nothing: it only checks name and email and shows a line. To receive bookings, post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the form.
- The name Hush (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (29, Unsplash: models 3, battery 1, paint 4, details 5, city 8, service 1, reviews 6, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Product claims: a hub motor, a top speed of 45 km/h, a nine kilo battery that lifts out, three hours for a full charge and thirty minutes for the school run, brakes that recharge the battery (opening, battery, faq).
- Models and prices: H1 Classic from £3,190, H2 Panther from £3,490, H3 Courier from £3,890, ranges of 80 and 160 km, two seats, one seat and a 40 litre box (lineup, faq).
- Four paint names and descriptions: Lido green, Harbour blue, Mustard, Postbox red, and "mixed in Hackney" (paint).
- Ownership terms: £3,190 or 36 months at 0%, a two-year warranty, five years on the battery cells, a free first service, £79 a month with insurance, servicing and theft cover, a spare battery, model swaps and a month's notice (ownership, faq).
- Where it is made: "made in London", a saddle "stitched in Walthamstow", paint "mixed in Hackney" (layout metadata, details, paint).
- Licence and legal: a one-day CBT, riding straight away with a car licence issued before 2001, the age of sixteen, a tracker and immobiliser (city, faq).
- Servicing: a visit to the door at £59 after the free first service, 45 minutes, a battery health report by email, slots booked online with a text the day before (service, faq).
- Test rides: an hour for free from the Hackney showroom or delivered inside zone 2, and a reply within a working day (faq, contact).
- Reviews: six quotes with first names, models and districts, and "Twelve thousand riders across London" (reviews).
- Showroom: "Hush showroom, 1 Example Street, London E8 0AA", Tuesday to Sunday 10:00 to 19:00, phone 020 0000 0000 and ride@hush.example are placeholders (nav menu, contact, footer).
- Company line "Hush Electric Ltd, registered in England and Wales." and "Prices include VAT. Range figures are measured in town riding." (footer).
- Details captions: folding mirrors, a sprung saddle, a spare-wheel bracket that doubles as a rack, a round dial, an LED lamp (details).

## Known limits
- Without JavaScript the menu button cannot open the overlay; above 900 px the top bar keeps four links, on phones only the footer links remain.
- The test-ride form only checks name and email and shows a message; it sends nothing until you connect a form service or remove it.
- The model, paint and service sections hold the screen for two, three and about 1.6 screens of scrolling, phones included; on short screens this can feel long.
- The notched panels use the CSS `shape()` function in clip-path, which older browsers do not support: the black field behind the opening then shows as a plain rectangle.
- Without CSS scroll-driven animation support (Firefox today), with reduced motion on or without JavaScript, nothing moves on scroll or on load and the wheel scrolls natively: nothing holds the screen, the paint fields stack and the model frame shows only the first model's photo, so the other two models appear only as card thumbnails. The top bar still hides on scroll and buttons still fill on hover.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Hush left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #e7e8ea, `primary` or `on-surface` #121315, `hairline` #cdd0d4, `surface` or `on-primary` #ffffff, `tertiary` #d23624, `secondary` #4d5158, `caption-dark` #a2a7ae, `paint-green` #23746c, `paint-blue` #22477f, `paint-mustard` #e2ac2a. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Ownership.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__icon`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn`, `.m-icon-btn-2` (inside: `.m-icon-btn__icon`, `.m-icon-btn-2__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-chip`, `.m-chip-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
