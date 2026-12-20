# AGENTS.md: equestrian website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a riding school and livery yard. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-box`, `data-8b-bar` and `data-8b-bar-after`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '6' }}` = characters in that display line, spaces included: `Marram` is 6 (footer wordmark). The three headline lines of the opening are separate spans: keep the three-line split.
- Three groups depend on counts: the grounds photos and tiles are paired by position (four of each), the dot in the method is keyed to five rings beside five steps, and the livery table has seven body rows, each with its own anchor name. A different count needs those CSS rules changed too. The herd track is measured by the script, so it takes any number of cards.
- The livery band, the method rings and the opening plate are CSS and SVG, not images. The ray bursts are inline SVG lines coloured by the variables in `styles/tokens.css`.
- The menu is a native `popover` on the header with a `popovertarget` button, and the FAQ is `details`: no state code is needed.
- Colours and fonts are variables in `styles/tokens.css`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the copyright notice in LICENSE and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row.
- Book a lesson buttons (opening, footer), Plan a first ride (statement), Book an assessment ride (method), the three ride titles (rides), Enquire about a clinic (clinics), Ask about a space (livery): now `#contact`; the owner's booking or enquiry pages, or keep `#contact` once the form is connected. Arena hire in the footer: now `#clinics`.
- Instagram link in the footer: now the Instagram home page; the owner's profile.
- The form in `components/sections/Contact.tsx` (fields `name`, `email`, `phone`, `topic`, `message`) has `action="#"` and `method="post"`: it sends nothing and shows no thank-you line, only the browser's check of the required fields runs. Point `action` to the owner's form service, or delete the form.
- The name Marram (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (16, Unsplash: opening 1, grounds 4, method 1, herd 6, rides 3, clinics 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented: the founding story (1987, forty-two horses, ten instructors, the indoor school); ride prices (The Pine Ride £55, The Marsh Wall £70, The Strand £95) with durations; livery (twelve liveries, three packages, £265, £170 and £85 a week); clinic dates, prices and the instructor Hannah Reeve; hire rates; the six horses with breeds, heights, ages and traits; place names and measures (Thornham, Holme Point, four miles of beach, arena sizes); rules (groups of four or fewer, weight limit of 15 stone, weather policy); booking terms (two weeks ahead, children from five, pony club mornings); hours, address, phone and email; company details and registration number; page title and meta description.

## Known limits
- Browsers without scroll-driven animations (older than Chrome and Edge 138, Safari 26.2 or Firefox 159) and reduced motion show the finished layout without scroll motion; smooth wheel scrolling is off.
- The herd band is pinned for as much scroll as its track is wider than the screen, nearly two screens on a phone; check it at 375 px with your own names and photos.
- The ray bursts are thin lines at about half opacity; keep real information out of them.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean; `data-8b-placeholder` left only where a real value is still missing.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface-dark` #1c1c17, `primary` or `on-surface` #26251c, `surface` #efede7, `neutral` #dad6c8, `secondary` #6b634a, `tertiary` #2a3220, `accent-orange` #f34e30, `on-dark` #f3f3f1, `sage` #a5b08f, `caption-dark` #a19f93. Fonts: `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn__disc`, `.m-btn-2__label`, `.m-btn-3__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__lines`);
  - text links: `.m-link`, `.m-link-2` (inside: `.m-link-2__label`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
