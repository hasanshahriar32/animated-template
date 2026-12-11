# AGENTS.md: cheese shop website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a cheese shop with its own maturing cellar: counter list, tastings, a monthly club and a visit form. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter` (also `data-8b-fixed`): the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavShell.tsx`: `.nav__menu-btn` `.nav__close` `.nav__overlay`, and the classes `is-scrolled` and `is-hidden` on the header
  - `components/ui/VisitForm.tsx`: `.visit__form` `.visit__status` `data-sent` `data-invalid`
  - cellar scene: `.cellar__photo` `.cellar__step`
  - farms scene: `.farms__stage` `.farms__track` `.farms__photo`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Cow` is 3, `Ewe` is 3, `Goat` is 4, `Affina.` is 7. Change N when you change a word.
- The counter panels get their height from inline `--h` (the stepped skyline on wide screens) and their width on phones from inline `--w`; give a new cheese a pair of its own.
- The cellar holds exactly five steps and five photos in the frame, one per step in the same order (`data-8b-fixed="5"`): its quarter turns and photo fades are CSS keyframes for five, so another count leaves the frame out of step with the list.
- The milk bands and the club parcels are fixed at three (`data-8b-fixed`): the CSS motion picks each band's sweep and each parcel's timing by its `:nth-of-type` position.
- The visit photo is the same image three times (two hidden from screen readers), shown as three columns; change the photo in all three.
- Colours and fonts are variables in the tokens file in `styles/`: black `#0e0e0e`, light grey `#f3f3f3`, greys `#5c5c5c`, `#d3d3d3`, `#a5a5a5`, `#2e2e2e`, white; body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- "Visit the shop" on the first screen and "Order for collection" in the counter: now `#visit`; the owner's order page or phone number, or keep `#visit` once the form is connected.
- "This week's wheels" and "How the cellar works" on the first screen: now `#counter` and `#cellar`; keep.
- "Book a seat" links in the tastings: now `mailto:` links with the tasting and date in the subject; the owner's ticket or booking page for each tasting.
- "Join with Pair", "Join with Board" and "Join with Cellar" in the club: now `mailto:` links with the plan in the subject; the owner's subscription checkout for each plan.
- The visit form (`components/ui/VisitForm.tsx`, fields `name`, `email`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree, Netlify Forms or similar) in `submit()`, or delete the form.
- Phone and email links in the menu (`components/ui/NavShell.tsx`), the visit section and the footer: `tel:` and `mailto:` placeholders; the real number and address.
- The name Affina (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (28, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Cheese prices: £38.40, £34.00, £42.00 and £44.00 per kilo, £4.20 each for a crottin.
- Cheese details: milk, raw or pasteurised, ageing times (3 weeks to 24 months) and cheese names such as Fossdyke Cloth Cheddar, Hartside Blue, Comté.
- Cellar facts: 11 °C all year, 92 per cent humidity, wheels turned every Thursday by hand, forty steps below the shop.
- Farms: seven named farms with places in Yorkshire, Durham, Somerset and the Jura, and the claim that every farm is visited at least once a year.
- Tastings: dates 5 Nov, 3 Dec, 7 Jan and 4 Feb, themes, 14 seats each, prices £34 to £38, bread, pickles and a matched glass included (the dates are also in `datetime` attributes).
- Club: Pair £24, Board £39, Cellar £62 a month, first Friday of every month, pause or cancel any month, free delivery in York and £6.50 by courier elsewhere in mainland UK.
- Posting: Tuesday to Thursday by next-day courier, none on Fridays, two weeks' notice for big wheels, vegetarian rennet on about half the counter.
- Quantities and keeping: 100 g a person for a board, 150 g as a main, two to three weeks for hard cheese, about a week for soft.
- Hours: Tuesday to Friday 9.30-18.00, Saturday 9.00-17.30, Sunday 10.00-16.00, closed Monday; cellar open for a look on Saturdays.
- Address and contact: "1 Example Street, York YO1 0ZZ", 01904 000 000 and hello@affina.example are placeholders (menu, visit, footer, title and meta description).
- Company: "Affina Cheese Ltd" in the footer; "seven makers in Yorkshire, Somerset and the Jura" on the first screen and "seven makers" in the meta description.
- Replies: "We'll reply within a day, usually before the shop opens" (visit form).

## Known limits
- The visit form sends nothing yet: the thank-you line comes from `VisitForm`, not from a server.
- The tasting and club buttons open a mail program, not a checkout, until you replace the links.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll scenes do not run and the wheel scrolls natively: the first screen keeps its small black block, the cellar frame stays square on the first of its five photos, the farms are a plain grid and the club parcels sit in their row. The opening load-in and the two slow loops still play in Firefox, not with reduced motion.
- The nav hide-on-scroll and hover transitions keep running with reduced motion.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Affina left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f3f3f3, `primary` #0e0e0e, `secondary` #5c5c5c, `hairline` #d3d3d3, `surface` #ffffff, `caption-on-dark` #a5a5a5, `rule-on-dark` #2e2e2e. Fonts: `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__line`);
  - text links: `.m-link`, `.m-link-2` (inside: `.m-link__icon`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
