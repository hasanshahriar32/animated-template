# AGENTS.md: streetwear brand website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a streetwear or print-on-fabric label that sells limited drops and credits its artists. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The nav (`components/sections/Nav.tsx`) is a client component: `.nav-sheet`, `.nav-menu`, `.nav-close` and the `data-open`, `data-scrolled` and `data-hidden` attributes it sets drive the CSS.
- Selectors the scene scripts use:
  - process strip: `.pr-track` `.pr-step` `.pr-photo`
  - crew wall: `.cw-wall` `.cw-item`
  - hoodie tour: `.hv-head` `.hv-stage` `.hv-zoom` `.hv-item` `.hv-marks`, `data-x` `data-y`
  - drop marker: `.ds-list` `.ds-mark` `.ds-row`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Say hi` is 6.
- The process strip has four steps (the CSS colours each step number by position) and the hoodie tour has four details: the CSS zoom keyframes stop at four positions, the script pairs each list item and each marker ring by position, each pin sits by its ring through left and top, and each item has `data-x` and `data-y` (percent of the photo) as its zoom target, so move items, rings and pins together with the photo.
- The crew wall positions each portrait with inline custom properties (`--cw-x`, `--cw-y`, `--cw-w`, `--cw-r`). Each marker stroke that draws itself carries `--scrawl-len`, its path length: set it again if you redraw the stroke.
- Stickers, tape, the marker underlines, the hoodie rings and the highlighter are CSS and SVG, not images: recolour them through the variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #e6e6e2 (paper page ground, translucent nav bar once scrolled), `--color-2` #121212 (text, buttons, outlines, rules), `--color-3` #2b48e0 (cobalt: phone menu sheet, questions splash, step four number, focus outlines), `--color-4` #f8cc2e (yellow: button hover, next drop row, active hoodie item, step two number), `--color-5` #f25c1f (orange: marker underlines, hoodie pins and rings, fund splash, step three number), `--color-6` #ffffff (taped strips, text on dark buttons and on cobalt, question cards), `--color-7` #d2d2cc (hoodie photo frame, paper note in the fund section), `--color-8` #4a4a46 (secondary text). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Shop link in the nav, the phone menu and the footer: now `#heavy`; the owner's shop URL, or keep it.
- Join the crew button in the nav and the phone menu: now `#crew`; the owner's sign-up, newsletter or community page.
- See the drops button on the first screen: now `#drops`; the shop or drop page, or keep it.
- Meet the crew button on the first screen: now `#crew`; keep it, or a page about the artists.
- Search and Bag (0) icons in the nav: now `#heavy`; the shop and cart URLs. The bag count (0) is static text.
- Send a doodle button in the crew wall: now `#contact`; a submission form or a mailto to the address that takes artwork.
- Nominate a club link in the fund section: now a mailto; the nomination form or the right address.
- Remind me links in the five drop rows: now `#contact`; a drop reminder or newsletter page.
- Email link in the questions heading: now a mailto to the main hello address; the support address or help page.
- Instagram, TikTok and YouTube links in the footer: now the networks' home pages; the owner's profile URLs.
- The name SCRAWL (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (14, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Brand story: prints start as doodles sent in by the crew, "thousands of people sketch for us", "no robots, only pens", every tag carries the artist's name (process, crew, title and description).
- Release rhythm: new ink every other Friday at 6 pm CET, online and in the studio shop at the same minute; "sold-out drops never come back" (drops, faq; the metadata says every Friday, so make them agree).
- Drop calendar: five dates, names, moods and piece counts, 09 Oct to 04 Dec (drops).
- Artist credits and the prints they drew (crew); the portraits are stock photos of real people.
- Doodle rules and pay: a daylight photo by email before the last Sunday of the month; a picked artist gets a fee, ten percent of the print's sales, a box of pieces and a name on the tag (faq).
- Product claims: boxy hoodie of brushed fleece, double-layer hood, flat cotton cords, dropped shoulder, kangaroo pocket, "a hundred washes" (heavy).
- Charity fund: five cents of every dollar to youth art clubs near stockists, workshops in nine cities (fund).
- Shipping and returns: worldwide in recycled mailers, free returns within 30 days unworn and unwashed (faq).
- Sizing advice: boxy and a touch long, usual size or one down (faq).
- Studio: address, opening hours Thursday to Sunday 11:00 to 19:00, phone and three email addresses (contact; the placeholders are not real).
- Process claims: a monthly open call, a crew vote, the loudest ten going to the studio wall, prints pulled by hand one colour at a time (process).
- Social profiles and the static bag count and search icon (nav, footer).

## Known limits
- Without JavaScript the phone menu button cannot open the sheet, and on phones the nav links are hidden; the footer repeats the main links.
- The nav bag shows a fixed (0) and the search icon only jumps to the hoodie section: there is no shop behind either.
- The contact section has no form: doodles go to an email address, so connect a form if you want uploads on the page.
- The process strip holds the screen for about one and a half screen heights of scroll and the hoodie tour for three; on a landscape phone the sideways strip alone takes about seven.
- Without scroll-driven animation support (Firefox today) and with reduced motion on, the page shows its finished layout: the four steps as a grid under the headline, the crew collage in place, the hoodie photo whole with all four rings drawn and no item lit, the next drop row in yellow. Firefox still plays the intro load-in; the nav bar still hides on scroll down and the hover effects stay.
- The hoodie tour is fixed at four details (`data-8b-fixed`): its CSS zoom keyframes have four stops, so a fifth detail gets no zoom unless the keyframes get one. The process strip colours its four step numbers by position; a fifth step gets a plain black number.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and SCRAWL left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #e6e6e2, `primary` or `on-surface` #121212, `tertiary` #2b48e0, `accent-yellow` #f8cc2e, `accent-orange` #f25c1f, `surface` #ffffff, `frame-grey` #d2d2cc, `secondary` #4a4a46. Fonts: `font-playpen-sans`, `font-host-grotesk`, `font-playwrite-us-modern`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Crew.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`, `.m-btn-2__icon`);
  - text links: `.m-link` (inside: `.m-link__line`);
  - form fields: `.m-field` (inside: `.m-field__input`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
