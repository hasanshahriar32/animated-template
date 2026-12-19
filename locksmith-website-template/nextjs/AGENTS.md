# AGENTS.md: locksmith website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no section scripts: the phone menu is a native `popover` (`#menu`, opened by the `popovertarget` buttons in `Nav.tsx`) and the FAQ is native `details`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-box`, `data-8b-bar` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Counts the CSS depends on: the opening stage and the row of work photos are five columns each, and the contact photo is five columns in the same way (`Opening.tsx`, `Contact.tsx`); keep each column's work photo matched with the photo in the same position of the row. The family list has three people (nth-child rules offset the 2nd and 3rd). Keep `data-8b-items` on every list that has it.
- Per-item values live in inline custom properties: `--services-depth` on each service line, `--rules-depth` on each rules plate, `--opening-depth`, `--opening-zoom` and `--opening-origin` on each opening column, `--contact-div-ct-col-img-translate-from-2` on each contact column, and `data-side` on each rekey case. Copy them with a new item.
- The yellow accent is `--color-3` and the ink is `--color-2` in `styles/tokens.css`; the cut corners come from `--space-3`. Recolour through the variables and keep `--color-2` text readable on `--color-3`. Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row.
- The call button in `Opening.tsx`, the phone number in `Callout.tsx`, the call line in `Nav.tsx` and the phone link in `Contact.tsx`: now `tel:` links to a placeholder number; owner's target: the real `tel:` link and number.
- Book a visit links (`Opening.tsx`, `Promises.tsx`): now `#contact`; your booking page, or keep `#contact`.
- Meet the family and the service links (`Opening.tsx`, `Services.tsx`): now `#family` or `#contact`; keep them or point them to your own pages.
- The email link in `Contact.tsx`: now a `mailto:` to a placeholder address.
- The contact form in `Contact.tsx` (fields `name`, `phone`, `email`, `suburb`, `service`, `message`) is a plain form with `action="#"` and no endpoint, so it sends nothing. Connect your form service (Formspree or similar) by posting `new FormData(form)` from a small client component, or delete the form.
- Instagram, Facebook and Privacy links in `Footer.tsx`: now site home pages and `#contact`; your own profiles and privacy policy.
- The name Bow & Bit Locksmiths (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (16, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and story: "since 1996", Gino Marchetti cutting his first key in Hindmarsh, "thirty years on" (metadata, opening, family).
- People: Gino Marchetti, Lucia, Dom and Kieran Walsh, with roles and bios; the portraits are stock photos and their alt texts name the demo people.
- Prices: rekey from $95 and $35 for each lock after, replace from $180 fitted, "no call-out fee", after-hours costs more.
- Response and hours: "about forty minutes" across metro Adelaide, any hour, workshop "Monday to Saturday, 8 to 5".
- Reviews: "5.0 from 212 reviews" and eight quotes with first names and suburbs.
- Promises: twelve-month guarantee, a South Australian licence for every locksmith, police checks, insurance-rated locks, a text with a photo of who is coming.
- House rules, service area and details: quote before touching, pick before drilling, ID before opening a home, key codes in a safe, metro Adelaide, restricted keys cut only in the workshop, set-price rekeying for landlords.
- Contact: the phone 08 0000 0000, the email and the workshop address are placeholders.
- Form messages and the footer lines ("© 2026 Bow & Bit Locksmiths. Family owned in Adelaide.", "Locksmiths · Adelaide").

## Known limits
- Scroll-driven animations need Chrome or Edge 138, Safari 26.2 or Firefox 159 or later, with reduced motion off and JavaScript on. Elsewhere the page shows its finished layout. The top bar then never turns white, so on wide screens its four white links disappear over the white sections.
- Without JavaScript the bar does not hide on scroll and the revealed elements show at once. A link tapped in the phone menu scrolls the page behind it and leaves the menu open until its close button is pressed (this is how the pure HTML and CSS version behaves too).
- The contact form posts to `#` and shows no message.
- The opening stage is held for about one screen of scrolling and the rules row for one to two screens. The rules stage is one screen tall and clips overflow, so on short laptop screens the bottom of the plates can be cut off while it is held.
- Fonts load from Google Fonts and photos are hotlinked from Unsplash.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` #0f0f0d, `accent` #f4ec74, `neutral` #e6e6e3, `secondary` #6b645c, `tertiary` #b9965d. Fonts: `font-beiruti`, `font-golos-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__plate`, `.m-btn__label`, `.m-btn__icon`, `.m-btn-2__plate`, `.m-btn-2__label`, `.m-btn-2__icon`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`, `.m-surface-6`;
  - badges and tags: `.m-badge` (inside: `.m-badge__ring`, `.m-badge__label`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
