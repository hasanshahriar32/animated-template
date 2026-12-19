# AGENTS.md: juice bar website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The phone menu is a native `popover` and the questions are `details`: no client components.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off`, `data-8b-box` and `data-8b-copies`: the CSS and the motion kit read them (`section:<id>` styles, `scene:<id>` animation).
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with scroll-driven animation support and no reduced motion; the kit checks the same.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The splash, the drops and the photo shapes are CSS masks made from inline SVG paths, coloured by `--color-3`. Recolour the juice through the CSS variables, not the paths.
- The growers photos are cut into strips by the script: each img carries `data-8b-copies="5"`. Keep one img per `.g-photo` and the attribute on it.
- The board scene reads `data-8b-box` on `.b-wrap`, `.b-track`, each `.b-row` and each `.b-name`; the number of rows is free, but keep those attributes and the `.b-lens`, `.b-track` elements.
- The case crate is a four-column grid of twelve slots, and the seasons section height and keyframes are written for exactly four panels: change those counts together with their CSS. The pulp items each have their own scroll timeline, so their number is free; keep `.p-pour` inside `.p-body`.
- Colours and fonts are variables in the tokens CSS: `--color-1` #ffffff (ground), `--color-2` #0e0e0e (text, round buttons, ink case), `--color-3` #f25430 (the juice, menu sheet, hover fills), `--color-4` #8f8f8f (resting grey of the huge capitals), `--color-5` #666666 (small secondary text), `--color-6` #e4e4e4 (hairlines). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, map, email, form): real value in, attribute out; no value, remove it.
- Order for pickup (`Opening`) and Start a case (`Case`): now `#visit`; the owner's online ordering or subscription page, or keep the visit form.
- Ring ahead link (`Board`), phone links (`Visit`, `Footer`): a `tel:` link to the demo number; the shop phone.
- Get directions (`Visit`): a Google Maps search for the city; the map URL of the shop.
- The form in `components/sections/Visit.tsx` (fields `name`, `email`, `topic`, `message`) is a mailto form and sends nothing itself. Point `action` at a form service (Formspree, Netlify Forms or your own endpoint), or delete it.
- The name brix (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (15, Unsplash: opening 1, growers 3, press 3, pulp 3, seasons 4, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Daily routine: pressed at "07:00", nine juices bottled "by half past nine" and sold the same day, fruit arriving at "half past five", leftovers at "four" going to a community fridge (Opening, Press, Questions).
- The nine juices with names, ingredients and prices (£5.20 to £6.00), and the rail "No. 02, 350 ml, £5.60" (Opening, Board, Seasons).
- Growers: Sette Pini (Lentini, Sicily), Whitekirk Roots (East Lothian), Ericht Bank (Blairgowrie), their start years and harvest months (Growers).
- Process claims: "No concentrate, no heat, no water added", "Four people, one hydraulic press", "two tonnes", glass bottles, "ginger goes in whole" (Press).
- Waste partners and numbers: "about forty kilos" of pulp, the bakery, the community growing space, "50p off" for a returned bottle (Pulp).
- Weekly case: six bottles £30, twelve bottles £56, deliveries "Mon and Thu by 9", delivery area, pausing, bottle collection (Case, Questions).
- Customer quotes with first names and districts (Regulars).
- Seasons, their date ranges and the juice for each (Seasons).
- FAQ answers: keeps "three days", not pasteurised, "30p off" for your own bottle, no single-bottle delivery, "EH1 to EH17", the allergen note (Questions).
- Opening hours: Monday to Friday 07:30 to 16:00, weekends 09:00 to 15:00 (Visit, Footer).
- Address and contacts: "1 Example Street, Edinburgh EH6 0ZZ", 0131 000 0000, hello@brix.example, "Leith Walk" in the metadata, intro and footer (layout, Visit, Footer).
- Footer: "© 2026 brix juice ltd", put in your legal name.

## Known limits
- The scroll motion needs Chrome and Edge 138, Safari 26.2 or Firefox 159 or later, JavaScript on and reduced motion off. Otherwise the page shows its finished layout.
- The form is a mailto form: it opens the visitor's email program and needs a form service before it sends anything.
- The resting grey of the huge capitals is about 3.2:1 on white, enough for large type only; keep small text in the darker greys.
- The seasons stage is held for a long scroll and is sized for tall screens; on a short landscape screen the photos shrink and the panels are tight.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0e0e0e, `tertiary` or `accent-juice` #f25430, `neutral` or `resting-grey` #8f8f8f, `secondary` or `caption` #666666, `hairline` #e4e4e4. Fonts: `font-kalnia`, `font-matangi`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-3`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-3__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
