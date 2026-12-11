# AGENTS.md: landscaping website template (Next.js)

One-page website for a landscape gardening firm that designs, builds, plants and looks after gardens. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className. Headings with the rise effect are cut into lines by the kit, so keep them as plain text without inner links or tags.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `data-state` on the header, `.nav__menu`, `.menu__close`, `#menu` (the CSS reads `data-state` and the `hidden` attribute)
  - `components/ui/ContactForm.tsx`: `.ct__form`, `.ct__status`, the `required` fields
  - `components/ui/LoopSection.tsx`: `data-loops` on `#opening` (the CSS pauses the photo loop with it)
  - `lib/motion/scenes.js` (wildlife): `.wl__sentence` `.wl__word` `.wl__pill`; (seasons): `.ss__pin` `.ss__track`
- `style={{ '--len': '4' }}` on the footer wordmark = characters in it: `loam` is 4. Update it when you rename the business.
- The services board holds exactly four beds (`data-8b-fixed="4"`): the CSS gives `.sv__bed--1` to `.sv__bed--4` their places and the scroll keyframes move the seams through five states made for four. Keep four beds, renamed to your services.
- The principle bands and the season panels are fixed at four and the quotes at three (`data-8b-fixed`): the CSS motion picks each band's tilt, each quote's pile position and each season's colour by its position.
- The seasons' colours are the tokens `--color-3`, `--color-5`, `--color-7` and `--color-8`: the `.ss__panel--spring`, `--summer`, `--autumn` and `--winter` rules use them, and so do the scroll keyframes that turn the held section's ground and text colour, so recolour the seasons in the tokens. The sideways travel is measured from the track's width.
- The corner tabs and notches (`.m-plot`, `.m-plot__tab`) are CSS shapes driven by custom properties such as `--plot-trw`; the contact scene animates those two on wide screens.
- Colours and fonts are variables in the tokens (`styles/`): `--color-1` #ffffff (page background, navigation bar, form fields, text on forest and near-black panels), `--color-2` #141713 (body text, filled buttons, fourth principle band, footer panel), `--color-3` #eef48b (lime panels, button hover fill, mobile menu overlay, footer wordmark), `--color-4` #525a50 (captions, labels, lead text), `--color-5` #1f3d2c (forest panels and the ground behind photos), `--color-6` #e5eae2 (sage panels, navigation outline), `--color-7` #d57d4f (autumn panel only), `--color-8` #dce7ed (winter panel only). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Book a site visit buttons (navigation bar, menu overlay, opening, footer): now `#contact`; keep them on the contact form, or point them to the owner's booking calendar.
- How we garden link in the opening: now `#principles`; keep it, or change it if you rename or remove the principles section.
- What aftercare involves link in the wildlife section: now `#seasons`; keep it, or point it to a separate aftercare page.
- Phone and email links in the contact tab and the footer: now a placeholder `tel:` and `mailto:`; the owner's office phone (`+44...` form) and email.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `phone`, `postcode`, `size`, `message`) sends nothing: it only checks name, email and postcode and prints a thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name loam (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (24, Unsplash: opening 1, services 4, wildlife 4, gardens 3, materials 5, seasons 4, voices 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and place: "from a yard in Lewes since 2011"; East Sussex; the yard address, postcode, phone and email are placeholders (footer, contact tab).
- Numbers in the copy: "forty-one gardens" built and looked after, "23 of the 41" with hedgehogs on camera traps, "visited at least four times a year" (gardens, wildlife, opening).
- Practices claimed as policy: no peat, no plastic lawns, no chemical feeds, compost from the firm's own green waste, a water butt on every downpipe (opening, principles, materials). Never invent certifications.
- Three gardens with places, years and sizes: Ringmer 2023 (1,400 m², 11 weeks, 2,300 perennials, 140 m of hedge), Lewes 2024 (64 m², 4 weeks, 900 old bricks), Ditchling 2022 (520 m², 7 weeks) (gardens).
- Prices: builds between £18,000 and £90,000, design from £1,400 for a small garden with the fee taken off the build (FAQ).
- Service area: "within about forty minutes of our yard" (Brighton and Hove, Seaford, Uckfield, the edge of the Weald), the first visit free within twenty miles of Lewes (FAQ).
- Materials and distances: flint within 8 miles, oak within 22 miles, brick within 30 miles, hoggin and gravel within 25 miles, three compost bays at the yard (materials).
- Aftercare schedule: spring three visits, summer two, autumn two, winter one, with the tasks listed per season (seasons); "most new gardens fail in their third year" (seasons lead).
- Timing claims: borders fill out in the second summer, hedges and trees take three to five years, "gone in seven weeks" in a quote (FAQ, voices).
- People: Priya and Tom Hale (Kingston near Lewes), Margaret Ellison (Ditchling, "the same two gardeners still come every month"), Owen Ward (Seaford); the photos are stock images (voices).
- Contact promises: a designer calls "within two working days" (contact lead and the thank-you line); hours Monday to Friday, 8 to 5 (contact tab).
- Footer: "© 2026 loam garden makers Ltd · Registered in England and Wales no. 00000000": the legal name and company number.

## Known limits
- Without JavaScript the Menu button on phones cannot open the overlay (wide screens show the links), and the contact form does nothing.
- The contact form sends nothing, so connect a form service or CRM.
- With the scroll motion on, the services board is held by CSS sticky over a stage 430svh tall (400svh on phones) and the seasons are held for the width of their track, so the page asks for long scrolling; check both on short laptop screens.
- The opening photo and the gardens panels are large images (up to 1600 px and 1440 px wide); replace them with your own, optimised.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll scenes, the heading rises and the photo and sprout loops do not run and the wheel scrolls natively: the services board rests as an even two by two plot, the seasons stack as four coloured panels and the gardens follow one another. The opening load-in still plays in Firefox, not with reduced motion; the bar still hides and returns on scroll and the hover fills still run.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and loam left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #141713, `tertiary` #eef48b, `caption` #525a50, `secondary` #1f3d2c, `neutral` #e5eae2, `accent-terracotta` #d57d4f, `winter-mist` #dce7ed. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
