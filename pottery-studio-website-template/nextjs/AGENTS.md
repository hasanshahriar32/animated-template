# AGENTS.md: pottery studio website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a pottery studio that makes tableware to order, teaches classes and sells a few pieces. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The pure HTML and CSS version of the template has a GSAP build too; this project has no GSAP, only the small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, word and letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - opening: `.op-screen` `.op-photo` `.op-title` `.op-band` `.page-grid` `.op-photo__drift` `.op-statement` `.op-about` `.op-title--copy`
  - commissions: `.cm-stick` `.cm-room` `.cm-card` `.m-surface__photo`
  - process: `.pr-pin` `.pr-track` `.pr-step` `.pr-step__photo`
  - glazes: `.gl-row`
  - makers: `.mk-person` `.mk-photo` `.mk-text`
  - contact: `.ct-title` `.ct-word` `.page-grid`
- The interactive parts and what they rely on: the menu in `components/sections/Nav.tsx` (`#menu`, `.nav__menu`, `.menu__close`, the `is-hidden` class on the bar), `components/ui/OpeningScreen.tsx` (`.op-screen`, `is-paused`) and `components/ui/ContactForm.tsx` (`.ct-form`, `.ct-status`).
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Cobalt` is 6, `Iron red` is 8, `Celadon` is 7, `Tenmoku` is 7, `fettle` is 6.
- The page grid has five vertical lines that mark four columns, and two scenes read them by position: the opening cuts its photo into four strips at the three inner lines, and the contact heading's words scatter to the start of the first four lines, kept inside the fifth. Keep all five lines in this order if you change the layout.
- The opening scene clones the photo block and the h1 into four strips at run time, so keep the photo, the h1 and the band inside the first screen's wrappers as they are.
- The glaze colours live on each glaze row as `--gl-ground` and `--gl-ink`; the glazes scene reads them into the section, so recolour a glaze there. The CSS times exactly four glaze rows: a fifth row needs its own timeline and colour step.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f1f2f2 (page ground, nav bar, about screen), `--color-2` #0f0f10 (text, black buttons, hairlines, footer and menu ground), `--color-3` #ffffff (venue cards, shop photo frames, button labels), `--color-4` #656869 (captions), `--color-5` #1d42cf (plus marks, button hover fill, form status line, the cobalt glaze), `--color-6` #b9361a (second plus mark colour, the iron red glaze), `--color-7` #a9c4b7 (the celadon glaze), `--color-8` #2a1c15 (the tenmoku glaze, the commissions ground behind its photos). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a class button in the first screen (`Opening.tsx`): now `#classes`; the owner's class booking page or calendar, or keep it on the classes list.
- Book links on the four class rows (`Classes.tsx`): now `#contact`; a booking link for each class, or keep them on the contact form.
- Start a commission button (`Commissions.tsx`): now `#contact`; the owner's commission enquiry form or email.
- Join the waiting list button (`Membership.tsx`): now `#contact`; the owner's waiting list form or email.
- Reserve links under the six shop pieces (`Shop.tsx`): now a mailto: link naming the piece; the owner's shop or payment link for each piece, or keep the email reservation.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `topic`, `message`) sends nothing: it checks the fields and shows a line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form and keep the email and phone.
- Instagram and Newsletter links in the footer (`Footer.tsx`): now the Instagram homepage and a mailto: link; the owner's profile and newsletter sign-up page.
- The name Fettle (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (30, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Studio and place: a "former cutlery works in Sheffield", the placeholder address "1 Example Street, Sheffield S1 0ZZ" and the opening hours (opening, contact, footer).
- Class list, days, durations and prices: £48, £285, £165, £95, groups "of six", "a wheel each" (classes).
- Membership: £95 a month, no fixed term, 12.5 kg of clay, wheel time Tuesday to Sunday "booked online", a kiln that fires every Friday (membership).
- Commission terms: "samples in four weeks, a full order in twelve", "about 40 pieces of one shape", glaze recipe kept on file (commissions, FAQ).
- Client venues: Marrow, Lowfield Coffee and Hallam House with their districts (commissions): replace with real clients or remove.
- Firing details: bisque to 1000 C, glaze firing to 1240 C overnight, "about three weeks" (process).
- Glaze claims: four named glazes, "food safe, tested in the dishwasher", "tested in commercial dishwashers and microwaves" (glazes, FAQ).
- Team: Ruth Ainsley, Dev Mistry, Hana Kowalska, their roles and lines such as "ten years making", "a chemist by training", "more than two thousand people" (makers).
- Shop pieces: six names, prices, sizes and glazes; shipping "anywhere in the UK" (shop).
- Collection and vouchers: pieces ready "three to four weeks after your class", gift vouchers "valid for a year" (FAQ).
- Reply time: "We reply within two working days" (the form status line in `ContactForm.tsx`).

## Known limits
- Without JavaScript the menu button cannot open the menu; the nav links stay reachable in the bar on wide screens. The contact form has no sending code.
- The process section is held on screen (CSS sticky) and moves sideways by the width of the six-step track minus one screen, about 1,200 px of scrolling at 1440 px and about 1,350 px on a 375 px phone, which some visitors find tiring.
- The shop's pale bisque overlay and the glaze colour blend need CSS scroll-driven animations; without them (Firefox today, reduced motion) the shop photos show in colour from the start and each glaze row keeps its own colour band.
- The Make and Learn links in the about screen and the glaze names are set very large; keep them short. The glaze names and the footer wordmark shrink to fit by `--len`, Make and Learn do not.
- The commission cards, glaze rows and shop pieces are fixed at three, four and six: the CSS gives the second and third rooms, each glaze row and each shop photo its own timeline by `:nth-of-type`, so an extra item would stay still.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll animations and the smooth wheel are off: the opening and about screens sit in normal flow, the process steps form a grid, the makers stand in their columns and the contact heading is one line. In Firefox the opening still loads in and its photo drifts.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Fettle left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f1f2f2, `primary` or `on-surface` #0f0f10, `surface` #ffffff, `secondary` #656869, `tertiary` #1d42cf, `glaze-iron-red` #b9361a, `glaze-celadon` #a9c4b7, `glaze-tenmoku` #2a1c15. Fonts: `font-tiktok-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Membership.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__fill`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link` (inside: `.m-link__plus`, `.m-link__label`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface` (inside: `.m-surface__photo`, `.m-surface__row`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
