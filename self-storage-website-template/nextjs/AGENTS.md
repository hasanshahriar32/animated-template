# AGENTS.md: self storage website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template is a separate project; edit this one.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `lib/motion/scenes.js` and `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - opening: `.op__screen--1` `.op__mline`
  - promises: `.pr__track` `.pr__panel` `.pr__ghost`
  - units: `.un__faces` `.un__face`
  - move-in: `.mv__wall` `.mv__sheet`
  - extras: `.ex__drum` `.ex__item`
- The contact form (`components/ui/ContactForm.tsx`) keeps the field names `name`, `contact`, `size`, `date` and the `.ct__status` line with its `data-done` and `data-missing` texts.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `We keep what you` is 16, `are not using yet` is 17, `so the rooms you` is 16, `the bike, the cot,` is 18, `the boxed letters,` is 18, `the sofa for your` is 17, `new flat, kept dry` is 18, `and lit till you` is 16, `want it all back.` is 17, `Room` is 4, `Reach` is 5, `Return` is 6, `Elbowroom` is 9.
- The giant ghost words in the promise panels repeat the three promise names, and each carries `--len` (Room 4, Reach 5, Return 6): update it when you rename a promise. The footer wordmark (`--len` 9) and the giant lettering in the contact section (`--len` 7, one span per letter) work the same way.
- The unit block turns exactly four faces, 90 degrees apart, and the move-in wall deals exactly four sheets (each with its own `--move-in-tilt`). The manifesto in the opening has ten lines in separate spans, and the opening scene reads their count to set its length. The extras drum reads its item count and takes another number of items; the neighbours grid places its five items by the classes `nb__item--a` to `nb__item--e`, so a sixth item needs its own grid position.
- The posters, light bars, ovals and halftone dots are CSS and SVG, not images: recolour them through the colour variables in the tokens (`--color-6` is the signal yellow).
- Colours and fonts are variables in the tokens: `--color-1` #ebebeb (page ground), `--color-2` #121212 (text, outlines, the dark extras panel), `--color-3` #f8f8f7 (paper, nav pill, form fields), `--color-4` #565656 (secondary text), `--color-5` #848484 (the giant pale promise words), `--color-6` #ffd21a (the only saturated colour: main button, price highlights, the specification band, link hovers), `--color-7` #c6c6c6 (hairlines on the dark panel). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image` in `app/layout.tsx`, set `twitter:card` to `summary`).
- Book a unit button on the first screen: now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- See the sizes button on the first screen and the Find the size that fits link in the room section: now `#units`; keep, or point to a full price list.
- Privacy and terms link in the footer: now `/privacy`, a page this project does not contain; the owner's privacy policy and storage terms page.
- Phone links in the questions section and the contact section: now `tel:+441610000000`; the owner's number, in the link and in the visible text.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `contact`, `size`, `date`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Elbowroom Storage (any letter case); the favicon `app/icon.svg`.
- Photos (18, Unsplash: promises 2, clear-room 1, units 4, conditions 1, move-in 4, neighbours 5, extras 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Size: 612 units, floors 0 to 3, 2.4 m high, a climate floor (opening, promises, units, conditions, neighbours, description).
- Prices: from £8, £15, £27 and £46 a week by size, VAT included, a 4-week month, first month half price online (units); van and two movers from £49 inside the M60; racking from £35; cover £1 a week (move-in, extras, faq).
- Terms: no contract, no deposit, no admin fee, fourteen days' notice, charged to the day access is handed back, a unit held free for a week, "your next month is free" if a promise is broken (opening, promises, faq, contact).
- Opening hours: open 24/7 by app, desk and staff 7:00 to 21:00, a guard at night, Christmas Day by app only (opening, conditions, faq, footer).
- Building: temperature 16 to 20 °C, humidity under 55% read every ten minutes, cameras with recordings kept thirty days, alarmed doors opened by phone (conditions).
- Insurance: contents cover up to £2,000 in the price, up to £50,000 from £1 a week (conditions, extras, faq).
- Location: Salford, M5, a few minutes from the M602, free parking by the loading doors, the address Example Wharf, Unit 4 (opening, contact, footer, nav).
- Customer claims: "most people stay eight months", "clear about nine square metres at home on average", "kerb to unit in four minutes", "four minutes to book" (opening, promises, clear-room, move-in).
- Door stories: units 118, 207, 033, 311 and 420 with what is kept, "shared with permission" (neighbours).
- Services: five box sizes, bubble wrap and covers, parcel signing, student summer storage, trader stock rooms with invoices, disc padlocks (extras).
- Rules: what cannot be stored, access sharing in the app with a logged visit, card or direct debit monthly in advance with VAT invoices (faq).
- Company: "Elbowroom Storage Ltd", registered in England, no. 00000000, and the Privacy and terms page (footer).
- Promises: unit changes the same week at no cost, a free padlock, "we call you within the hour" after a reservation (promises, move-in, contact thank-you line).

## Known limits
- Scroll-driven animation is used when the browser supports it (Chrome, Edge, Safari; Firefox does not yet) and the visitor has not asked for reduced motion. Otherwise the page is static: the opening still has its load-in, but the posters, tracks, blocks and drum are plain layouts and the nav captions stay.
- With reduced motion requested the load-in, the light-bar glints, the tilting brand oval and all scroll scenes are off, and the page is the same static layout; hover transitions still run.
- On wide screens with a mouse, a small script smooths the wheel; on touch screens and in static mode the browser scrolls natively. The pinned scenes add scroll length: about 1.6 screens for the move-in wall, 2.2 for the extras drum, 2.6 for the units block, and the promises track as much as its width needs.
- The reservation form sends nothing. The Privacy and terms link goes to `/privacy`, which does not exist here.
- The giant pale words in the promise panels are decorative and low in contrast by design. The handwritten notes use a third font (Playpen Sans) at 19 px, 17 px in the promise panels on phones.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Elbowroom Storage left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #ebebeb, `primary` or `on-surface` #121212, `surface` #f8f8f7, `caption` #565656, `ghost` #848484, `secondary` #ffd21a, `hairline` #c6c6c6. Fonts: `font-instrument-sans`, `font-tiktok-sans`, `font-playpen-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__echo`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
