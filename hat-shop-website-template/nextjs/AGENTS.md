# AGENTS.md: hat shop website template (Next.js)

One-page website for a hat maker or millinery workshop that fits each hat to the customer. Next.js (App Router, TypeScript, static export) version of the Buruko template; it looks and behaves like the pure HTML and CSS version. The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/runtime.js`, started by `components/Motion.tsx` after hydration. The phone menu is a native `popover` and the questions are native `details`, so the page has no client components of its own. Build with `npm run build`; the static site is written to `out/`.

## Files
- `components/sections/*.tsx`: the markup, one server component per section (`Nav`, `Opening`, `Shapes`, `Process`, `Txapela`, `Occasions`, `Materials`, `Restore`, `Atelier`, `Voices`, `Faq`, `Contact`, `Footer`).
- `styles/` and `app/globals.css`: the original CSS in its original order, inside the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `app/layout.tsx`: `<head>` data, title, meta description, og tags, fonts. `app/page.tsx`: the section order. `app/icon.svg`: the favicon.
- `lib/motion/runtime.js`: the motion kit and scene scripts. Do not edit it for copy or colour changes.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part`, and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`, `data-8b-box`): the CSS and the kit read them. Items ordered by `--i` follow their group; the motion kit sets `--i` and the `is-in` class itself, so do not render those from state.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `txapela` is 7.
- The giant word in the txapela heading carries `--len:7`, its number of characters, and its font size is computed from it: change the word and update the number. The kit splits the word into letters (`data-8b-split="chars"`) and the txapela scene moves those letters, so keep the attribute.
- The six process steps carry `--pr-i:0` to `--pr-i:5`: the tab position and width follow that index and a sixth of the stack width. The process scene animates the first five folders by position, so keep six steps in order.
- The shapes row is built for its six cards: the shapes scene reads measured widths (the `data-8b-box` values `shapes-m1`, `shapes-m2` and `shapes-card`) and each card needs its inner lift wrapper. The opening panel's start clip is measured from the middle column and the panel (`data-8b-box` `opening-mid` and `opening-panel`), and each of the five columns has inline `--opening-div-op-col-translate-to` values for its drift: keep those attributes and variables when you change the photos.
- The photo cards are clipped with `clip-path: shape()` in `.m-card` and `.m-card-2`, and the folders in process use the same technique, so recolour them through the colour variables in `styles/tokens.css` instead of adding borders.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, navigation bar, text on ink and cobalt grounds, form field borders), `--color-2` #131316 (ink: all type, txapela ground, row rules, every second process folder, button hover fill), `--color-3` #d3d4df (pale grey: first screen panel, photo placeholders, every other process folder, hover bar behind a question), `--color-4` #2b46d6 (the one action colour: the round button and the booking panel), `--color-5` #5d5e69 (secondary text), `--color-6` #f1df62 (highlighter stroke under the three customer signatures). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the copyright notice and the generator meta tag. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary` in `app/layout.tsx`).
- Book a fitting button in the navigation (`components/sections/Nav.tsx`): now #contact; owner's target: your booking page, or keep #contact once the form is connected.
- Try one on round button in the first screen (`Opening.tsx`): now #contact; owner's target: your booking page, or keep #contact.
- Order a txapela link (`Txapela.tsx`): now #contact; owner's target: your shop or order page for the txapela, or keep #contact.
- Ask about an occasion piece button (`Occasions.tsx`): now #contact; owner's target: your enquiry page for weddings and events, or keep #contact.
- Send the request button of the booking form (`Contact.tsx`): the form posts to # and sends nothing; owner's target: the address of your form service in the form's `action`, or your own handler (a static export has no server, so use a form service or a client component with `fetch`).
- The form in `#contact` (fields `name`, `contact`, `day`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"`. Or delete it.
- The name Buruko (any letter case); the favicon letter and colours in `app/icon.svg`.
- Photos (29, Unsplash: opening 8, shapes 6, process 6, materials 3, txapela 1, occasions 2, restore 1, atelier 2): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and og tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Founding and place: "since 1998" (footer), Calle Somera in Bilbao's Casco Viejo, the place names Zubizuri, Getxo, Arenal, Lasarte and the Arriaga (title, meta description, headings, txapela, occasions, voices).
- Prices: house shapes from €290, €420, €380, €240, €460 and €260 (`Shapes.tsx`); txapela from €85; repairs €30, €65, €40 and €25 (`Restore.tsx`); Saturday class €190 a place (`Atelier.tsx`); €50 deposit (`Faq.tsx`).
- Lead times: 4, 5, 6, 3, 7 and 2 weeks per shape; two to seven weeks and about two months for occasion pieces (`Faq.tsx`); eight weeks, a month, five weeks and six weeks per occasion (`Occasions.tsx`); repairs ready in ten days.
- Making steps and durations: 10 minutes, one visit, 1 day, 2 days, 3 days, one fitting, and a forty-minute fitting (`Process.tsx`, `Contact.tsx`, opening note "forty minutes, one paper card").
- Materials and origins: rabbit and beaver felt, toquilla straw woven in Ecuador, sennit braided in Italy, merino from Navarre, beech blocks, a measuring crown made in Paris more than a century ago.
- Txapela: widths 27, 29 and 31 cm, colours black, navy, bottle green and red.
- Workshop: three benches, forty-one beech blocks, two steamers, a window onto the street, drop-in to try shapes.
- Saturday class: four places, one Saturday, 10:00 to 17:00, materials and lunch at the bar opposite included.
- Hours: Tuesday to Saturday, 10:00 to 14:00 and 17:00 to 20:00 (`Contact.tsx`); the form's day select lists the same five days.
- Customers: Mikel A., Ane L. and Laura P., their quotes, the felt from 1962 re-blocked and a wedding hat cut from a dress swatch (`Voices.tsx`).
- Booking terms: the fitting costs nothing, the first hat needs one visit in person, later hats can be made from the card by phone or email.
- Shipping: in a hat box and insured, across Spain and the rest of the EU, delivery within Spain included.
- Contact: Calle Ejemplo 1, 48000 Bilbao, +34 944 000 000 and taller@buruko.example are placeholders.
- "© 2026 Buruko" and the founding line (`Footer.tsx`).

## Known limits
- The booking form does nothing: it posts to # and shows no thank-you line. Connect a form service.
- Browsers without scroll-driven animations, visitors with reduced motion and pages with JavaScript off show the finished layout without the scroll motion: shapes become a grid, panels sit open, quotes sit in place. The folders in the process section still stack, because that is CSS sticky.
- Hide on scroll for the navigation and closing the phone drawer after a link tap are done by `lib/motion/runtime.js`; without JavaScript the bar stays visible and the drawer stays open after a link tap until the menu button is pressed again.
- On phones the five portrait columns on the first screen are wider than the screen, so the outer columns are cropped by design. In the shapes row each card is 70 vw wide on phones, so only one card and a part of the next show at a time.
- The photos are linked from Unsplash at small widths (260 to 1600 px). Replace them with your own files and set each image's width and height to the new file's size.

## Check
`npm run build`, then 375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Buruko left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #ffffff, `tertiary` #131316, `surface` #d3d4df, `primary` #2b46d6, `caption` #5d5e69, `secondary` #f1df62. Fonts: `font-funnel-display`, `font-miranda-sans`, `font-playwrite-us-modern`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn-3__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
