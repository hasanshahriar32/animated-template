# AGENTS.md: toy store website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an independent toy shop and its workshops, repairs and gift lists. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Client parts and what they rely on:
  - `components/sections/Nav.tsx`: sets `data-open`, `data-hidden` and `data-compact` on the header and `aria-expanded` on `.nav__menu`; the CSS reads them. Uses `.nav__menu` `.nav__close` `.nav__links`.
  - `components/ui/TinkerRun.tsx`: draws the ribbon from the card positions and sets `data-stops`, `--ball-x` and `--ball-y` on `.tk-run`. Uses `.tk-ribbon` `.tk-session` `.tk-card`.
  - the lens of the swap section rests on the last note's `data-x` and `data-y`; the matching `--lx` and `--ly` are written on `.sw-frame` in `components/sections/Swap.tsx`.
- Selectors the scene scripts use: `.sh-view` `.sh-track` `.sh-list` (shelves), `.sq-deck` `.sq-card` (squad), `.tk-run` `.tk-ribbon` `.tk-ball` `.tk-session` `data-stops` (tinker), `.gf-card` `.gf-burst` (gifts).
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `squiggle` is 8 (footer wordmark).
- The 3 by 3 puzzle is nine `.op-tile` elements, each showing one ninth of the same photo through its `--c` and `--r` custom properties; the ninth (`op-tile--last`) drops in last. The CSS gives tiles one to six and the ninth their own sliding paths by `:nth-of-type`, so keep nine tiles in a 3 by 3 grid in this order. To change the photo, change the `src` on all nine images.
- The ribbon in the tinker section follows the cards, and the ball (a CSS motion path along it) and the lit sessions follow its stops. Keep the order of sessions and one ribbon path in `.tk-run`; it redraws itself when you change the number of cards, but the zigzag rows are set by `nth-child` rules for four cards only, so a fifth card needs its own grid-row rule.
- The notched corners (`.u-notch`) are drawn with a `clip-path: shape()` outline; browsers without `shape()` show a whole rounded card with the tab set inside. The swap lens travel over the three spots is written into the CSS keyframes, so moving a spot or adding a note needs those keyframes changed too.
- Colours and fonts are variables in the tokens file in `styles/`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Plan a visit button and Meet the Test Squad link (`components/sections/Opening.tsx`): now `#contact` and `#squad`; the owner's booking page, or keep them.
- Start a list button (`components/sections/Gifts.tsx`): now `#contact`; the owner's gift-list or wishlist page, or keep it on the contact form.
- Get directions button (`components/sections/Shop.tsx`): now a Google Maps search for Brighton; the Google Maps link of the shop.
- Phone and email links (`components/sections/Contact.tsx`): placeholder `tel:` and `mailto:` values; the shop's own.
- The form in `Contact.tsx` (fields `name`, `email`, `message`) has `action="#"` and sends nothing: point it at the owner's endpoint (Formspree, Netlify Forms) or remove it and keep the phone and email.
- The name Squiggle (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (23, Unsplash: opening 1, shelves 6, squad 5, hospital 2, tinker 4, swap 1, gifts 2, shop 2): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Shop identity: independent toy shop, two floors in the North Laine, Brighton; Squiggle Toys Ltd (opening, shop, footer, metadata).
- The promise and the process: "No toy gets a shelf until a kid has tried to break it", a squad that takes new toys home "every month", toys dropped if they bore, snap or vanish "within a week" (opening, squad).
- Test Squad: Rosa 6, Theo 3, Amara 9, Lily 5, Jonah 10 with roles and quotes; the photos are stock pictures of children. Never use real children's names or photos without permission.
- Shelf categories and example ranges, such as jigsaws from 12 to 1,000 pieces (shelves).
- Repair prices and timing: Re-stuffing £8, New eyes or buttons £5, Torn seams from £6, Wind-up repairs from £10, Wheels and axles £6; Saturday mornings; "most patients go home within a week" (hospital).
- Tinker table: every Saturday at ten, free, no booking, ages five and up, twelve seats, children under eight need a grown-up; four sessions on 12 Oct, 19 Oct, 26 Oct and 2 Nov (tinker, FAQ). The dates carry no year and need updating.
- Swap box rules: clean, working, all or most pieces, credit never expires, no soft toys (swap, FAQ); the three toy stories, including a rubber-headed boy, a tin airliner from Hove and twins with a pink coach.
- Birthday list service: friends buy from the list in the shop or by phone; every present wrapped and tagged; the sticker "Wrapped free in our own paper" (gifts).
- Opening hours: Monday to Friday 9:30 to 18:00, Saturday 9:00 to 18:00, Sunday 10:30 to 16:30 (shop, contact).
- Postage and vouchers: posts anywhere in the UK, payment link sent by phone or email; gift vouchers from £10 that never expire; the toilet upstairs, past the puzzles; the play table upstairs; "try me" tags (FAQ).
- Place and contact: address, postcode, phone and email are placeholders (1 Example Street, 01632 000 000, hello@squiggle.example).
- Footer: "© 2026 Squiggle Toys Ltd · 1 Example Street, Brighton BN1 0ZZ": put in your legal name and address.

## Known limits
- Without JavaScript the Menu button on phones cannot open the overlay (wide screens show the links); the tinker ribbon does not appear because it is drawn after load, and the orange ball sits alone below the last card.
- Without scroll-driven animation support (Firefox today) and with reduced motion on, the page shows its finished layout with ordinary scrolling: the puzzle is solved, the shelves sit in a grid, the testers are dealt, the shutters are open. The nav bar still hides on scroll and hover effects run.
- Counts fixed in CSS by `:nth-of-type` rules: nine puzzle tiles, three swap notes (the second and third fade in) and four shutters over the shopfront.
- The contact form has no handler and shows no thank-you line.
- The workshop dates carry no year and their weekdays fit 2024, not 2026.
- The opening and the shelves hold the screen while you scroll (about 170svh for the puzzle, the width of the row for the shelves); on very short screens the held card and board can feel tight.
- The swap section shows one 1390 px photo twice (page and lens, one download).

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #ffffff, `on-surface` #24201c, `accent-yellow` #fde77d, `secondary` #f7aacb, `tertiary` #a9c34c, `primary` #2d47c6, `accent-orange` #f48a3a, `blush` #fbdde9. Fonts: `font-gabarito`, `font-playpen-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn__text`, `.m-btn-2__text`, `.m-btn-3__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`;
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-badge-3`, `.m-badge-4`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
