# AGENTS.md: classic car website template (Next.js)

One-page website for a classic car restoration workshop, for owners of vintage and collector cars. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no client components: the menu is a native `popover`, the FAQ uses `details`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off`, `data-8b-enter` and `data-8b-box`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '6' }}` and `'--len': '10'` on the wordmark = characters in each display line, spaces included: `We are` is 6, `Brightwork` is 10. If you rename the business, set the new count.
- The scroll motion reads lists by position: the stages section computes every step's timing from the number of steps, the marques section from the number of rows, and the build book sheet is a five-column grid built for twelve photos with the lead photo spanning two columns and two rows. Adding or removing items changes the timing, so check the scroll after you do.
- Each marques row sets its own offset in `--mq-shift` (a share of the screen width); keep one value per row. The build book and contact motion use measurements from `data-8b-box` elements: keep them on the stage, sheet, lead photo and the two heading lines.
- The paint strip in the first screen is two stacked photos clipped by CSS, not a drawn effect: the top photo is the glossy car, the one beneath is the rusted one. Replace both with photos of the same framing.
- Colours and fonts are variables in the tokens part of `styles/`: page ground and light bands, dark sections, red accent (the only saturated colour), greys for captions and borders. Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the licence header and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row.
- Book an assessment buttons (opening, footer): now `#contact`; the owner's booking page, or keep `#contact` once the form is connected.
- The form in `components/sections/Contact.tsx` (fields `name`, `email`, `phone`, `car`, `path`, `message`) sends nothing: it posts to `#` and reloads the page, with no thank-you line. Point `action` at the owner's form handler, or make it a client component that posts `new FormData(form)` to Formspree or similar. Or delete it.
- Telephone and email links in the contact details: placeholder values, in both the link and the visible text.
- The name Brightwork (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (37, Unsplash: opening 2, stages 4, restorations 9, paths 3, bench 4, buildbook 12, handover 2, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Business: "Brightwork Restoration Ltd", Ludlow, Shropshire (title, description, opening, footer, copyright); "since 1994", "former tannery", guild membership (footer).
- Scope: British and European classics built between 1948 and 1979, eleven people, six bays.
- Durations: two to four, four to eight, and twelve to twenty months (paths, faq).
- Finished cars: Jaguar E-Type 1963, Alfa Romeo Giulia Super 1967, Porsche 356 Speedster 1958, with their hours and stories (restorations).
- Staff names and details; the portraits are stock photos of real people (bench).
- Build book: "around 2,400 photographs", invoices, paint codes (buildbook); shakedown miles and the customer quote with its name (handover).
- Marques and years (marques).
- Terms: free assessment of about an hour, held stage quotes, photographs at each stage, visits, collection by trailer (faq, contact).
- Address, hours, phone and email (contact); the form reply "We will call you within two working days".

## Known limits
- The contact form sends nothing and shows no thank-you line.
- The scroll motion plays only in browsers with scroll-driven animations. Older browsers, reduced motion and switched-off JavaScript show the finished layout, with the stages as four plain screens. There the bar never gets its pale ground, so its dark wordmark and links are hard to read over dark sections.
- Without JavaScript the bar does not hide on scroll and the smooth wheel scrolling is off. The phone menu still opens, but stays open after a link tap.
- The outlined display words are thin lines; check their contrast on your own colours.
- The two pinned sections, stages and the build book, are one screen tall, so on short phones in landscape the text can crowd the photo.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #f1f2f1, `ink` or `on-surface` #1b1a18, `primary` #d3201b, `on-surface-muted` #5e5c58, `on-ink-muted` #aaa79f, `ink-raised` #2c2a27, `hairline` #d4d5d3. Fonts: `font-roboto-serif`, `font-stack-sans-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Footer.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
