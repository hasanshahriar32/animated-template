# AGENTS.md: coffee roaster website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a small coffee roastery with a counter that sells beans, drinks and refills. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template is a single `index.html`; edit one of the two versions, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.beans__row` (beans), `.refills__tin` `.refills__lid` (refills), `.people__photo` (people). The menu in `components/ui/NavHeader.tsx` uses `.nav__menu-btn`, `.nav__menu-label`, `.nav__rail`, `.nav__list`.
- The bean rows and photos are matched by position in the CSS (`:nth-of-type` rules for five of each): a sixth coffee gets no scroll timeline, and its photo would sit open over the others from the start. The roast-day ticket likewise has four cells for four steps, and the drinks board's fan-out has start offsets for seven rows.
- Each heading is a lockup of three spans (small line, big line, small line) that the lockup effect animates line by line; keep three.
- The round stamps are inline SVG with a word in a span; recolour them through the colour variables, and keep the word short so it stays inside the ring (the ring text is stretched to one circle by `textLength="490"`).
- The bag count in the top bar is plain text; it is not connected to any cart.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #fce9da (cream ground, plus text and rules on the indigo and rust sections), `--color-2` #41339a (indigo ink), `--color-3` #a2481b (rust: kickers, outlined buttons, refill figures, the roast-days and cupping grounds). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, map, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- This week's beans button in the first screen: now `#beans`; the owner's target: keep it, or link the online shop.
- Add to bag buttons on the five coffees (`components/sections/Beans.tsx`): now `#visit`; the bag icon in the top bar (`components/ui/NavHeader.tsx`) shows 0 and links to `#beans`; the owner's target: a checkout or shop link per coffee.
- Get a tin button (`components/sections/Refills.tsx`): now `#visit`; the owner's target: the tin product page.
- Book a seat links on the four cupping dates (`components/sections/Cupping.tsx`): now `mailto:` with a subject per date; the owner's target: a booking page per date, or their own email.
- Get directions and Wholesale enquiries in `components/sections/Visit.tsx`: now a Google Maps search for Sheffield and a `mailto:` with the subject Wholesale.
- Phone links (top bar, visit section): now `tel:` the placeholder number. Instagram and Facebook links in `components/sections/Footer.tsx`: now the home pages of the two sites.
- The name Little Drum Coffee Roasters (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (12, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Roast day and times: Thursday from 7 am, the Tuesday weighing, Friday bagging (opening, roast days, nav note)
- Batch numbers, weights, times and cup notes on the tickets (opening, roast days)
- Shelf life claims: three weeks on the shelf, best from a few days to five weeks (opening, FAQ)
- The five coffees: names, origins, processes, notes and prices from £8.00 to £10.50 (beans)
- Farm names, places, start years, cooperative size and altitude (farms)
- Drinks and prices on the board, oat milk at no extra cost, seats (counter)
- Refill terms: tin price £6, 10% off, bags saved last year 4,120 (refills)
- Cupping dates, themes and the Free offer (cupping)
- Owner names, roles, the founding year 2019 and the garage story (people)
- Postage and delivery terms, wholesale claims (FAQ)
- Address, opening hours, phone and email (visit, nav, footer)

## Known limits
- Add to bag buttons and the bag count do not work as a shop: they link to the visit section until a checkout is connected.
- The beans and roast-days scenes sync photos and stamps to scroll position; on short laptop screens the sticky ticket and the round bean frame take most of the height.
- The slatted owners' photo is built by the script once, at load: four slats on screens 700 px wide or more, three below (not rebuilt on resize).
- The drink rows' fan-out starts from fixed offsets set for one-line rows; a drink name that wraps makes the rows start a little out of their stack.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll motion, stamps, rules, heading lockups and smooth wheel are off and each section shows its finished layout.
- The `max-width` of several text blocks is in `ch`, so their wrap point follows the font metrics at the first layout; a screenshot comparison against the pure HTML and CSS version can differ by a few words per line for that reason.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Little Drum Coffee Roasters left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `on-primary` or `on-secondary` #fce9da, `primary` or `on-surface` #41339a, `secondary` #a2481b. Fonts: `font-brygada-1918`, `font-radio-canada-big`, `font-instrument-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Beans.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
