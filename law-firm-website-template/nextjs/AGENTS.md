# AGENTS.md: law firm website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original is a pure HTML and CSS version of the same page; edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, word spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts: `components/sections/Nav.tsx` (`.nav__toggle`, `.nav__close`, `#nav-menu`, class `is-hidden`), `components/ui/ContactForm.tsx` (`.contact__status`, `data-sent`), `components/ui/OpeningSection.tsx` (class `is-offscreen` on `#opening`).
- Selectors the scene scripts use: `.practice__panels` `.area` `.practice__index` `.area__figure` `.area__piece` `data-figure` (practice), `.people__hold` `.people__track` `.person` (people), `.mode__bar` (fees), `.contact__fan` `.contact__photo` (contact).
- The red figures in the practice panels are CSS spans (`.area__piece`), not images: each panel's `data-figure` sets their resting shapes, and the scene animates only as many pieces as its table holds for that figure (2, 4, 2, 3). Keep the `data-figure` values and piece counts, and recolour them through `--color-4`.
- Each city photo on the ring sits by its inline style `--city-i`: ten values from -4.5 to 4.5, 19 degrees apart, with Edinburgh and Dublin at -0.5 and 0.5 resting at the top. If you add or remove a city, renumber `--city-i` so the values stay centred on 0.
- The h1 is three `.opening__line` spans with one `.opening__word` each: the CSS steps the second and third lines to the right and the scroll animation moves each on its own by its `:nth-child` position, so keep three short lines.
- The fee bars are a diagram, not data: their reach is set in CSS per `data-reach` (exact 9%, cap 52% with the `.mode__stop` line at the same 52%, estimate 94% fading out). Keep the stop's left value equal to the cap bar's width.
- Colours and fonts are variables in `styles/` (tokens): `--color-1` #ffffff, `--color-2` #262626, `--color-3` #d5d5d5, `--color-4` #d3271d (the one accent), `--color-5` #5c5c5c, `--color-6` #dcdcdc, `--color-7` #f1f1f1; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social): real value in, attribute out; no value, remove the row.
- Book a first call buttons (nav bar, phone menu, questions section): now `#contact`; the owner's booking calendar URL (Calendly, Cal.com), or keep `#contact` once the form is connected.
- Talk to the corporate, disputes, employment and property team links in the four practice panels (`components/sections/Practice.tsx`): now `#contact`; a page per practice area or the lead partner's contact.
- Privacy notice, Cookies, Complaints, Terms of engagement and Modern slavery statement links in `components/sections/Footer.tsx`: now `#footer` (nothing); the URLs of the owner's own policy pages, or remove the ones not published.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `company`, `matter`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the form.
- The name Fellgate (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (26, Unsplash: opening 1, practice areas 4, offices 10, partners 6, pro bono 1, contact 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Size and places: "seventy lawyers" in Edinburgh, London and Dublin; team sizes 22, 18, 14 and 16 lawyers.
- History: "Three litigators founded the firm in 2009" and the promises "set down in 2009".
- Service promises: answers "in plain English, in writing, within one working day", "advice you can act on the same day", work starting "within the same week", urgent matters the same day.
- The five promises written into every engagement letter and the guarantee "If we break one, the next month of work on your matter is on us".
- Practice terms: Series A to C rounds, deal ranges £2m to £150m and £500k to £60m, forums, employers of 20 to 2,000 people.
- People: six partners with practice, city and direct line, four named as lead partners; the portraits are stock photos of real people.
- Matters: six invented client matters from 2023 to 2026 with places, sums and outcomes, and "Clients described with their permission". Publish only matters your clients allow.
- Network: partner firms in Lisbon, Madrid, Paris, Amsterdam, Copenhagen, Stockholm, Milan and "five more countries", "twelve more countries", one engagement letter and one invoice.
- Offices: three addresses and phones (placeholders), office photos captioned as the Edinburgh, London and Dublin rooms.
- Pro bono: "One working day in ten", eviction cases with the law centres of Glasgow and Dublin, "forty small trusts", a free first-contract clinic "every second Thursday".
- Fees: fixed, capped and hourly terms, "Capped fees stay capped", a free first call of thirty minutes with a partner. No prices are on the page.
- Scope: acts for founders, directors and senior executives, "We do not handle family or criminal matters", Scots, English and Irish law.
- Legal status and regulators: "a limited liability partnership registered in Scotland", the Law Society of Scotland, the Solicitors Regulation Authority, the Law Society of Ireland, "© 2026 Fellgate LLP."
- Contact lines: a New matters phone and email, an out-of-hours mobile, "A partner will call you within one working day".

## Known limits
- Without JavaScript, below 1000 px the menu button cannot open the overlay and the section links are hidden.
- The form sends nothing: it checks the fields and shows the thank-you line. Connect Formspree or your own endpoint.
- With the scroll motion on, the ink-effect statements (opening, pro bono, contact) start in pale grey (#dcdcdc on white, about 1.4:1) and reach full ink as they scroll towards the middle of the screen; without it they are dark from the start.
- On phones a stuck practice panel is taller than the screen: it is lifted so its terms stay in view, and the top of its photo passes under the index row.
- The ten city photos on the ring carry no visible labels; only their alt texts and the paragraph inside the arc name the cities.
- Without scroll-driven animation support (Firefox today) or with reduced motion, the scroll animations do not run: the practice panels follow one another as plain screens, the partners sit in a grid, and the wheel scrolls natively.
- The practice panels and the promises are fixed at four and five (`data-8b-fixed`).

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #262626, `panel` #d5d5d5, `tertiary` #d3271d, `secondary` #5c5c5c, `hairline` #dcdcdc, `neutral` #f1f1f1. Fonts: `font-host-grotesk`, `font-source-serif-4`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Faq.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
