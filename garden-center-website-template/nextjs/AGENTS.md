# AGENTS.md: garden centre website template (Next.js)

One-page website for a garden centre and plant nursery. Next.js 16 App Router, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no section scripts: the menu is a native popover and the forms are plain HTML. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Counts the CSS fixes are marked `data-8b-fixed`.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration; the kit and scenes are `lib/motion/kit.js` and `lib/motion/scenes.js`). Motion runs only with `prefers-reduced-motion: no-preference` and CSS scroll-driven animation support; with reduced motion the page must read in full.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The four seasons (`components/sections/Seasons.tsx`) are tied together by scroll timelines: keep four seasons, with the ground colours from `--color-5`, `--color-9`, `--color-7` and `--color-8`.
- The eight panes of the opening (`Opening.tsx`) are placed two at a time by rules per position and per class (photo, mint, lime, white). Keep eight panes in that order; to change a pane's content, keep its class.
- The growing steps (`Grown.tsx`) rely on a four column grid and `nth-child` rules for each frame's height; the delivery tiers (`Delivery.tsx`) rely on a grid of three, and the middle tier is the one the green field contracts onto. A different count needs the CSS rewritten.
- Boxes the scroll motion measures carry `data-8b-box` (the header frame, announcement bar and nav row, the hero stage, the workshops panel, the delivery row and chosen tier, the hours card). Keep them on the same elements. The hero photo frame, glass lattice, logo mark and rings are CSS or inline SVG: recolour them through the colour variables.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` page ground and navigation, `--color-2` text, `--color-3` deep glasshouse green, `--color-4` lime, `--color-5` mint, `--color-6` secondary text, `--color-7` white, `--color-8` frost, `--color-9` summer tint. Body text needs 4.5:1 contrast.
- Keep `generator` in the metadata, the copyright notice in LICENSE and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (Open Graph image, form, phone, email, social) and the metadata in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Plan a visit buttons (`Nav.tsx`, `Opening.tsx`), the "See what's on" link in the announcement bar and the "What's in season" button: now `#visit` or `#seasons`; the owner's target, or keep the anchors.
- Book a clinic slot (`Clinic.tsx`), Ask about a workshop (`Workshops.tsx`), Café opening times (`Cafe.tsx`), the three Book buttons (`Delivery.tsx`): now `#visit`; the owner's booking, ticket or menu URL. The clinic section says no booking is needed: change that line if slots are taken.
- Call the shop button and the phone links (`Visit.tsx`, `Footer.tsx`): the owner's number in `tel:` form.
- The Growers' Club form (`Club.tsx`, field `email`) and the Ask a grower form (`Visit.tsx`, fields `name`, `email`, `topic`, `message`) have `action="#"` and `method="post"`: nothing is sent and no thank-you line is shown (the `data-done` and `data-error` texts on the status line are unused). Connect the owner's form service or newsletter provider, or delete the forms.
- The Getting here card has address and phone as text, no map: add a map link if wanted.
- The name Larchmoor Garden Centre (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (22, Unsplash: opening 5, grown 4, seasons 4, clinic 1, workshops 6, cafe 1, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented: range and size ("1,400 plants on the benches", "Eight Houses Under One Glass Roof"); claims ("Peat-free since 2016", "Every department is run by someone who grows what they sell"); opening hours (hero label, Monday to Saturday 9:00 to 18:00, Sunday and bank holidays 10:00 to 16:00, café 10:00 to 16:30, late opening Thursdays); the growing timeline; events and dates (Spring Plant Fair 17 April, Pumpkin weekend, wreath workshops); the plant clinic (Saturdays ten till one, free); the six workshops (titles, dates, prices, places left); café items and prices; delivery (radius, tiers £12, £28, £65, limits); the rating and the three named customers; club perks and the thank-you line; parking, bus, access and dog rules; the address, phone, email and "© 2026 Larchmoor Garden Centre Ltd".

## Known limits
- Scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout.
- The header hiding on scroll, the announcement bar sliding away and the smooth wheel scrolling need JavaScript (the last two also the scroll motion conditions). The menu is a native popover: it opens and its close button works without JavaScript, but tapping a link in it closes it only with JavaScript.
- The hero label ("9 till 6, open every day") and the menu note ("open daily from 9") disagree with the Sunday hours: reconcile them. Several workshop dates are in the past.
- The seasons and workshops sections hold sticky columns, and the growing steps a 190svh pin, only on large screens (900 px wide and 680 px high); on shorter screens they scroll normally.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Larchmoor Garden Centre left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #f2f5f1, `on-surface` #13201b, `primary` #163c35, `accent-lime` #d6f26b, `mint` #dbece4, `on-surface-muted` #4a5852, `white` #ffffff, `frost` #e1e8ea, `summer` #eef7cd. Fonts: `font-national-park`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Cafe.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`, `.m-btn-2__icon`, `.m-btn-3__icon`, `.m-btn__label`, `.m-btn-2__label`, `.m-btn-3__label`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`;
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-badge-3`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
