# AGENTS.md: wedding planner website template (Next.js)

One-page website for a wedding planning studio that plans garden weddings, as a Next.js 16 App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Scroll motion is CSS scroll-driven animations plus a small motion kit, no animation libraries. Run `npm run build` after every change: it type-checks and must pass. The original is the pure HTML and CSS version of this template; this project looks and behaves the same.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavMenu.tsx` (menu, hide on scroll): `.nav__menu` `.menu__close` `.menu__links`, classes `is-open`, `is-hidden`, `is-off-top`
  - `components/ui/ContactForm.tsx`: `.contact__form` `.contact__status`
  - scenes in `lib/motion/scenes.js`: `.seasons__viewport`, `.handover__stage` `.handover__item`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Spring`, `Summer`, `Autumn`, `Winter` and `Aubade` are 6 each.
- The logo in the top bar is a round chip (`.nav__logo`, black at the top of the page, orange once scrolled) holding a small SVG plus mark, not the name; the name appears as text only in the menu and the footer. Replace the chip with your own logo or a text link.
- The four seasons become a horizontal track of 100vw fields while the motion runs; the track moves 75% of its width over 300vw of scroll, so it is built for exactly four fields. Keep four, or change the track keyframes (`styles/scenes/seasons.css`) and the room height in the seasons scene together.
- Each quote card gets its stack offset from the inline `--quote-step` (0 to 3) and its colour from a class (`quote--orange`, `quote--black`, `quote--grey`, `quote--white`); keep steps in order when you add or remove cards.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #efefef (page ground, packages, weddings, quotes and contact grounds, spring field), `--color-2` #1c1c1c (text, buttons, rules, the black day and journal sections, winter field), `--color-3` #8c8c8c (handover and footer grounds, summer field), `--color-4` #f0925c (opening field, autumn field, logo chip, hover fills, question markers), `--color-5` #ffffff (text on black and grey, planners and questions grounds, footer wordmark), `--color-6` #5c5c5c (secondary text on light grounds), `--color-7` #a3a3a3 (secondary text on black and in the menu). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form, social): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Check your date (nav) and Tell us your date (opening): now `#contact`; owner's target: your booking or enquiry page.
- Ask about full planning, partial planning and the day (`components/sections/Planning.tsx`): now `#contact`; owner's target: the same form or a page for each package.
- Read the note links under the three journal posts (`Journal.tsx`): now relative addresses that do not exist here; owner's target: your blog post addresses, or remove the links and the section.
- Instagram and Pinterest links in `Footer.tsx`: now the home pages; owner's target: your studio's profiles.
- The form (`components/ui/ContactForm.tsx`, fields `names`, `email`, `date`, `place`, `guests`, `source`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree, Netlify Forms) in the submit handler, or delete the form.
- The name Aubade (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (23, Unsplash: opening 1, seasons 4, day 8, weddings 4, planners 2, journal 3, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Studio size and capacity: "Two planners, eighteen weddings a year", never two on one weekend, ninety minutes from Bath (opening, questions).
- Package names, prices and timing: Full planning from £7,400, Partial planning from £4,200, The day itself from £1,900, with inclusion lists (planning, questions).
- Process promises: written run sheet and rain plan, a free first call of half an hour, a reply within two working days, a written quote after the first call.
- The timed wedding day: times from 05:40 to 22:30 (day).
- Planner profiles: Nell Ashby and Theo Marsh; the portraits are stock photos (planners).
- Weddings shown: Hattie & Sol, Priya & Tom, Ines & Rowan, Mei & Callum, with venues, months and stories (weddings).
- Couples' quotes (words).
- Seasons and flowers: flower lists, timing per season, the claim that growers cut flowers the evening before (seasons, day).
- The ten tasks the studio takes on and the four that stay with the couple (handover).
- Journal posts: three invented titles, dates in 2026 and sentences.
- Address and hours: "The Glasshouse Rooms, 1 Example Street, Bath BA1 0ZZ" and "Visits by appointment, Tuesday to Friday" (menu, contact, footer).
- Footer: "© 2026 Aubade Weddings Ltd. Planned in Bath.": put in your legal name.

## Known limits
- Without JavaScript the menu cannot open and the enquiry form shows no thank-you line.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll scenes and the smooth wheel are off and every section shows its finished layout. The opening load-in and the menu wipe still play in Firefox; the bar still hides on scroll down.
- The CSS animates fixed counts: eight hours with eight photos in the day, four wedding pairs and four quote cards. A ninth hour, a fifth pair or a fifth card stays still unless the scene CSS gets a matching rule.
- The journal links point to pages that do not exist.
- The opening has no scroll motion, only the load-in; its four `.opening__flood` spans are the same orange as the ground and show nothing.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `neutral` #efefef, `primary` or `on-surface` #1c1c1c, `mid-grey` #8c8c8c, `accent-orange` #f0925c, `white` #ffffff, `caption` #5c5c5c, `caption-night` #a3a3a3. Fonts: `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn`, `.m-icon-btn-2`;
  - text links: `.m-link` (inside: `.m-link__label`, `.m-link__arrow`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
