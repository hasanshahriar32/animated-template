# AGENTS.md: pizzeria website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a neighbourhood pizzeria with a slice window, regular nights and table bookings. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit, no animation libraries. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration). Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - menu and bar (`components/sections/Nav.tsx`): `.nav__menu` `.nav__overlay` `.nav__close` and `data-ground="light"` on the sections the bar passes over
  - opening (`components/ui/OpeningSection.tsx`): `.opening__first`
  - contact (`components/ui/ContactForm.tsx`): fields named `name` and `reach`, `data-error`, `data-sent`
  - scene scripts in `lib/motion/scenes.js`: `.rule__line` `.rule__word` (rule), `.pies__list` `.pie` (pies)
- `style={{ '--len': '13' }}` = characters in that display line, spaces included: `Pizza for the` is 13, `Whole block` is 11, `One more slice` is 14, `Monella` is 7.
- The street number 14 in Find me is a big drawn element circled by an SVG ellipse that shrinks onto it as you scroll; change the number inside the same wrapper, and keep the ellipse proportions in mind for long numbers. The ellipse keeps pathLength="1".
- Words wrapped in the `m-lift` class (underlined words that pop up) carry the personality of the copy; wrap one to three words per sentence the same way.
- The dough section is written for five steps and five photos: the held height (`--dough-count: 5`) and the wipes and name colours for items 2 to 5 are CSS rules in `styles/`. With a different count, change `--dough-count` and the `:nth-of-type` rules together, or extra items stay at rest. The pie fan takes its tilts from a list of six in `lib/motion/scenes.js`, reused in turn.
- The rings are counted in CSS too: six in the opening, twelve in the house rule, six round the send button and five in the footer move; extra rings stay still.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ff3b21 (page background and the red grounds, the send button, one pie card), `--color-2` #f6f2e8 (cream grounds, large heading text on red, the light button), `--color-3` #b81f0c (text and raised words on cream, the ellipse round 14), `--color-4` #1c0b07 (text and rules on red, button ink), `--color-5` #86a6d6, `--color-6` #f1c232 and `--color-7` #0e6b46 (the three other pie cards). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, phone, email, map, form): real value in, attribute out; no value, remove it.
- See my pies button in the first screen: now `#pies`; the owner's target: keep it, or the online menu.
- Book a table buttons in the first screen and the menu: now `#contact`; the owner's target: the booking page (OpenTable, Resy, SevenRooms) or keep it on the request form.
- Meet my people button in the second screen: now `#people`; keep it.
- Call to order button under the pies: now a `tel:` link; the owner's phone, or the delivery or ordering page.
- Or grab a slice at the window link under the pies: now `#slices`; keep it.
- Get directions button in Find me: now a Google Maps search for the street; the owner's Google Maps link.
- The form (`components/ui/ContactForm.tsx`, fields `reason`, `name`, `reach`, `date`, `guests`, `note`) sends nothing: it checks the name and a phone or email and shows a line. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms) or booking system inside `submit()`, or delete the form and keep the phone.
- Instagram links in the header and the footer: now the Instagram homepage; the owner's profile.
- The name Monella (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (21, Unsplash: opening 2, dough 5, rule 1, pies 4, slices 1, people 4, nights 3, corner 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and history: "Since 1994 on the same corner", "thirty years", "my first night on Example Street" (opening, dough, footer).
- Pie names, tags and prices: £11, £13, £12 and £12 (pies).
- Slice window prices and hours: five slices at £3.50 to £4, "opens at eleven", "From 11 am until the trays run out" (slices, corner).
- Opening hours: Monday closed, Tuesday to Thursday noon to 10 pm, Friday and Saturday noon to 11.30 pm, Sunday noon to 9 pm (corner, footer).
- Dough process claims: "Forty-eight hours in the cold", "seven in the morning", "Ninety seconds in the wood oven", "Plum tomatoes" (dough).
- House rule: "After ten at night the last slice on the table is on the house." (rule): a promise the owner must be willing to keep.
- Regulars: Sal, Nina, Theo and Kofi with their quotes and details (people): replace or remove, never present as real customers.
- Weekly nights: Dough school (kids six to twelve, Tuesday 4.30 pm), The long table (Thursday 7 pm), Quiz and a pie (Sunday 6 pm) (nights).
- Group and food policies: groups "up to twenty-four ... any night but Thursday", a gluten-free base, dogs welcome, delivery "within a mile" "from five o'clock", dough balls £2 each (FAQ).
- Address and neighbouring street: the street name and number 14 (also drawn big in Find me) and Lime Row (menu, corner, footer).
- Reply promise: "We answer the same day" (contact).

## Known limits
- Without JavaScript the menu button cannot open the menu, the request form has no sending code, and the logo and Instagram button stay cream over the cream bands; the pies and footer links stay reachable.
- The dough and the house rule sections are held for a long scroll, which feels slow on a short screen. In browsers without CSS scroll-driven animations (Firefox today), with reduced motion or without JavaScript, nothing is held, the scroll motion and the smooth wheel are off, and the dough frame shows only the last of its five photos beside the five steps; Firefox still plays the opening load-in and its loops.
- The rule line is set very large; long replacement text needs a matching `--len` or it will overflow on phones.
- The photo in the house rule section and the many decorative rings carry no information; the rings have no alt text and are hidden from screen readers.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Monella left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `surface` #ff3b21, `neutral` or `surface-cream` or `on-primary-display` #f6f2e8, `secondary` or `on-surface-cream` #b81f0c, `on-surface` or `ink` #1c0b07, `accent-blue` #86a6d6, `tertiary` or `accent-yellow` #f1c232, `accent-green` #0e6b46. Fonts: `font-bricolage-grotesque`, `font-montagu-slab`, `font-pliant`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Corner.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - badges and tags: `.m-pill`, `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
