# AGENTS.md: auction website template (Next.js)

One-page website for an auction house or valuer, with a sale calendar, lots, how to bid, free valuations, a specialist team and a contact form. A Next.js project (App Router, TypeScript, static export to `out/`), converted from the pure HTML and CSS version of the template. The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. The menu is a native popover and the questions are native `details`, so there are no client components besides `components/Motion.tsx`.

## Files
- `app/layout.tsx` (title, meta description, Open Graph, icon), `app/page.tsx` (sections in order).
- `components/sections/<Name>.tsx`: the markup of each section, with the text.
- `styles/` and `app/globals.css`: the original CSS, in its original order, inside the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `lib/motion/kit.js`, `runtime.js`, `scenes.js`: the motion kit and the scene measurements.
- Upload the contents of `out/` after `npm run build`; keep LICENSE and CREDITS.md in the project.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part`, and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`, `data-8b-copies`): the CSS and the motion kit read them. Motion runs only inside `@media (prefers-reduced-motion: no-preference)` and where `animation-timeline: view()` is supported.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Pellbridge` is 10, `Lot` is 3, `one!` is 4, `Sale calendar` is 13, `Going once` is 10, `Going twice` is 11, `Sold!` is 5, `Sold this season` is 16, `Letters to` is 10, `the rooms` is 9, `Write to the rooms` is 18. Keep N equal to the number of characters when you change a word. The fitted headings of lot one, sales, results and letters use the same variable on each line.
- The map lens and its pins depend on each other: the four pins carry their position in `--x` and `--y`, and the lens keyframes in the valuation scene repeat the same percentages. Move or add a pin in both places, and keep one note per pin. The motion kit copies the map image through `data-8b-copies`, so keep that attribute on the map photo.
- The lots run is built for the lots as a list (`data-8b-items`) followed by the closing card; the scroll length is measured from the track by `data-8b-box`, so adding or removing lots needs no other change. The hammer section is built for exactly three calls and its scroll timeline is laid out for that count.
- The ink bars, rubber stamps, coupons and the paper texture are CSS, not images: recolour them through the four colour variables in `styles/tokens.css` (paper, ink, stamp red, fresh paper). `--color-1` #cdc6be (page ground, bar, menu overlay), `--color-2` #1d1d1b (ink), `--color-3` #a5350f (stamp red), `--color-4` #e4e0dc (fresh paper). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- The motion kit rewrites some elements after load (`is-in`, split letters, `--i`): never render those elements from state that changes their text or `className`.
- Keep the copyright notice (the one condition of the MIT license) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, map, phone, form, social): real value in, attribute out; no value, remove the row.
- Register to bid buttons in `Nav` and `Hammer`: now #hammer in the nav, #contact in the section; owner's target: the bidder registration or live auction platform page.
- Read the catalogue button in `Sales` and Read the full catalogue after the last lot in `Lots`: now #lots and #sales; owner's target: the online catalogue.
- Leave a bid links under each of the eight lots and the Leave a commission bid link on the second screen: now #hammer; owner's target: the commission bid form or the lot page.
- Book a free valuation link in `Opening` and Book a visit button in `Valuation`: now #valuation and #contact; owner's target: a valuation request form or booking page.
- Write to buttons under the six specialists in `Departments`: now a mailto link to the department address; owner's target: each specialist's real address, or one enquiries form.
- Find us on the map link in `Contact`: now an OpenStreetMap search for the city only.
- Terms of sale and Privacy links in `Footer`: now #faq and #contact.
- The form in `components/sections/Contact.tsx` (fields `name`, `email`, `department`, `message`) is a plain HTML form that posts to #contact and sends nothing. To send mail, connect a form service (Formspree, Netlify) or turn the form into a client component with an `onSubmit` handler.
- The name Pellbridge Rooms (any letter case), the favicon in `app/icon.svg`, `<title>`, meta description and Open Graph tags in `app/layout.tsx`.
- Photos (24, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and family: "Every Thursday since 1911" and Hal Pellbridge as "fourth of the family at the rostrum".
- Sale programme: Thursday 22 October from ten, 412 lots from eleven Norfolk houses, and the five further sales with dates and lot counts.
- Lots and estimates: Lot 112, Lot 208, lot one with its estimate, the eight lots with numbers and estimates, "And 404 more".
- Fees: commission 18% plus VAT with a £10 fee per lot, buyer's premium 24% VAT included, 3% plus VAT on live stream bidding, storage £3 a lot a day, delivery within thirty miles.
- Payment and collection terms: five working days, paid in twenty-one days, collection until Tuesday at four, porters every Monday across Norfolk and north Suffolk.
- Viewing and valuation hours: Tuesday and Wednesday ten till six, free valuations every Tuesday from nine till one.
- Office hours and sale day: Monday to Friday 9 to 5, doors at 8 on Thursday, bids before ten on the day.
- Results and prices: £18,400, £6,200 and £2,350, the map sold in April for £2,900, "eleven telephone bidders", "forty-one pocket watches".
- Staff: Tom Ashby, Ruth Okafor, Hal Pellbridge, Imogen Vey, Sunil Marr and Clara Dunne, with their lines and next sale dates. The photos are stock photos, not these people.
- Reader letters: the four names and towns and "Fifty years of buying here". They are invented and must be replaced with real letters or removed.
- Location and contact: the Corn Hall in Norwich, "1 Example Street, Norwich NR1 0ZZ", phone 01632 000 000 and the pellbridge.example addresses are placeholders.
- Company and promises: "Pellbridge Rooms Ltd", "a specialist will write back within two working days", live stream bidding.

## Known limits
- In browsers older than Chrome and Edge 138, Safari 26.2 or Firefox 159, with reduced motion set, or with JavaScript off, the page shows its finished layout without the scroll motion: the lots become a plain grid and the lens, rostrum mark and pinned stage do not appear. CSS hover and the plus sign on the questions still work.
- Without JavaScript the menu button still opens the overlay, but its links no longer close it, so use Close. The form has no handler: pressing send posts to #contact and shows no thank-you line.
- The wheel is smoothed by a script on screens with a mouse, with motion allowed; it steps aside when the menu is open. Touch and keyboard scrolling use the browser's own scroll.
- The first screen is a dense newspaper layout. On phones the two teaser lots drop into two small columns under the lead and the dateline loses its first phrase, so check your own text lengths at 375 px.
- The black and white clippings and the grey lots rely on CSS filters, so photos with strong colour will look different from the demo.

## Check
`npm run build` passes; 375 and 1440 px, reduced motion on, an older browser (the finished static layout), console clean; `data-8b-placeholder` and Pellbridge Rooms left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #cdc6be, `primary` or `on-surface` #1d1d1b, `tertiary` or `stamp-red` #a5350f, `neutral` #e4e0dc. Fonts: `font-roboto-serif`, `font-source-serif-4`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Hammer.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`;
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
