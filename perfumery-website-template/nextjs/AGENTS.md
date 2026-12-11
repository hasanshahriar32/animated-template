# AGENTS.md: perfumery website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for an independent perfumery that sells by appointment and by post. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.op-strips` `.op-strip` (opening), `.or-stage` `.or-tile--c` `.or-photo` `.or-tile` (origins), `.cb-title` `.cb-word` `.cb-deck` `.cb-card` (cabinet).
- `components/ui/NavBar.tsx` sets `data-solid` and `data-hidden` on the header and shows the menu through `hidden`; `components/ui/VisitForm.tsx` reads the `data-sent` and `data-error` lines on `.vs-status`.
- `style={{ '--len': '5' }}` on a display word = characters in that line, spaces included: `Noses` is 5.
- The origins grid has six tiles placed by their classes (`or-tile--a` to `or-tile--f`, one layout for desktop and one for phone), and the CSS scene targets each class: `or-tile--c` (the rose, middle column) starts full screen and the other five fly in at their own times. Add or remove tiles only together with their grid placement and scene rules.
- The cabinet deals four cards: each card carries its starting tilt inline (`--cabinet-li-cb-card-rotate-from`), and the CSS spaces the deal for four over a scroll track 330vh tall; a fifth card needs its own tilt, a new spacing and a longer track.
- The six round openings of the sample set are six radial gradients in the photo's mask (desktop and phone), widened by `--blind-set-r` and lined up with the six numbered labels; keep six labels, or add gradients for more.
- The four tasting strips in the opening carry their starting fan angles inline (`--opening-li-op-strip-rotate-from` and its phone twin); a new strip needs its own pair.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #141213 (near-black: page ground, solid nav bar, dark section grounds, text on light sections), `--color-2` #f1eade (warm cream: type on dark sections, ground of the light sections, the tasting strips), `--color-3` #573726 (dark brown: first screen gradient top, sample set ground, portrait arches), `--color-4` #8c5f43 (mid brown: lower end of the first screen gradient), `--color-5` #ffffff (white: cabinet ground, footer card, white buttons, menu button, visit thread line), `--color-6` #675a50 (muted brown-grey: small print, notes labels, FAQ answers, placeholders), `--color-7` #a99d91 (muted warm grey: secondary text on dark sections), `--color-8` #b48a5a (amber: thread lines on cream sections, ring on the shelf count). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a session link in the header (`components/ui/NavBar.tsx`): now `#visit`; the owner's booking page URL, or keep it on the request form. Book a blind session in the first screen, See if a seat is free in the shelf section: same.
- How a blind session works (second screen): now `#questions`; keep it, or point it to a page that explains the tasting.
- Smell all four at home first, under the cabinet: now `#blind-set`; keep it, or point it to the sample set product page.
- Order the Blind Set button: now a `mailto:` link with the subject "The Blind Set"; the owner's shop or checkout link.
- The booking form (`components/ui/VisitForm.tsx`, fields `name`, `email`, `day`, `notes`, `consent`) checks name, email and the consent box and shows a thank-you line; it sends nothing. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form and keep the email and phone.
- The name The Resin Cabinet (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (24, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Perfumer and team: Ines Marlow trained in Grasse, Callum Reid, Sara Okafor, and their biographical lines (noses).
- Shelf size: "41 scents on the shelf", "eleven small houses", "four extraits", "six growers and distillers" (shelf, cabinet, origins).
- Extrait names, numbers, notes and prices: No. 11 Wet Cedar £148, No. 23 Low Smoke £156, No. 37 Salt Iris £172, No. 40 Night Jasmine £164, 50 ml (cabinet).
- Material origins and seasons: six materials with places and months (origins). They are specific to this brand.
- Session terms: "Fifty minutes at the table", "a dozen strips", "A session costs £25, taken off any bottle you buy", Thursday to Saturday 11:00 to 18:00 by appointment (questions, visit).
- Sample set: six vials of 2 ml, £38 credited against the first full bottle (blind set, questions).
- Batch status: Batch 23 week 5 of 8, "bottling planned for late November", Batch 37 filtering, Batch 41 forming (resting).
- Shipping and returns: "Within the UK and the EU", packed "by hand on Mondays", "Unopened bottles within 30 days" (questions).
- Newsletter policy: "No newsletter. We write when a batch is ready." (footer).
- Contact details: address, phone, email and the district name "Leith" (menu, shelf, visit, footer).
- Training and claims: "Trained in Grasse", "turns down most briefs", "None of them sells on commission" (noses).

## Known limits
- Without JavaScript the menu button cannot open the menu, so below 860 px, where the header links are hidden, only the footer links remain; the booking form has no sending code.
- The origins and cabinet sections sit in tall scroll tracks with held stages, so on short screens the photos and cards are cramped.
- The two small notes beside the heading are 13 px cream text over the brown gradient and photos; check their contrast again when you change the photos or colours.
- The scenes move large parts (the ink dome, the origins stage, the dealt deck), which can feel heavy on slow phones.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll scenes do not run and the wheel scrolls natively: origins and cabinet sit as plain grids, the thread lines show fully drawn and the dark second screen slides over the sticky first one.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and The Resin Cabinet left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `surface` or `on-surface-light` #141213, `secondary` or `on-surface` or `surface-light` #f1eade, `brown-deep` #573726, `brown-mid` #8c5f43, `neutral` #ffffff, `caption-light` #675a50, `caption-dark` #a99d91, `tertiary` or `accent-amber` #b48a5a. Fonts: `font-kalnia`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/BlindSet.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__dot`, `.m-btn-2__label`, `.m-btn-2__dot`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
