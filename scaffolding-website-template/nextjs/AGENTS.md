# AGENTS.md: scaffolding website template (Next.js)

One-page website for a scaffolding contractor who works for builders, roofers, housing associations and homeowners. Next.js (App Router, TypeScript, static export) built from the Baylift pure HTML and CSS version, which is the reference: the page must look and behave the same. The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`; there are no JavaScript animation libraries. The menu is a native `popover`, so there is no section script to maintain. Run `npm run build` after every change.

## Files
- `app/layout.tsx` (title, description, og tags, generator, fonts), `app/page.tsx`, `app/icon.svg` (favicon).
- `components/sections/*.tsx`: Navigation, Opening, Services, Process, Projects, Inspections, Crew, Street, Clients, Reviews, Contact, Footer. Server components.
- `styles/` and `app/globals.css`: the template CSS inside `@layer template`. Put any new CSS in `@layer template.sections { ... }`.
- `lib/motion/kit.js`, `scenes.js`, `runtime.js`: the motion kit and scene scripts, started by `components/Motion.tsx`.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. The kit adds `is-in`, splits `data-8b-split` text and sets `--i`; never render those elements from state that changes their text or class.
- Motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the kit checks the same. With reduced motion the page must read in full.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `BAYLIFT` is 7. The footer wordmark is split into letters by the kit and sized from `--len`; when you rename the brand, change the word, the `--len` value and the wordmark in the first tile and the menu.
- The process tower and the reviews stack are built for five stages and three cards: the ranges in `scene:erect` and the nth-of-type rules in `scene:stack` are computed for those counts, so adding or removing items needs the CSS changed too.
- Each service tile carries inline custom properties (`--services-li-sv-bay-translate-from` and its variants) for its start offset in `scene:level`; the six values differ on purpose, and the grid is six columns wide on desktop.
- The status card faces, the tower fill, the yellow rule and the wrap tiles over the featured photo are CSS, not images: recolour them through the `--color` variables. The wrap tiles come from one tile with `data-8b-copies="41"`; the grid size (6 by 6, 6 by 7 at 900px and below, 4 by 4 when the frame is narrower than 520px) comes from a media query and a container query on the photo frame.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f1f3f5 (page ground, process tiles, crew fact rows, review cards, form fields), `--color-2` #ffffff (white tiles and cards, text on black panels), `--color-3` #0b0b0c (text, black panels, menu overlay, dark buttons), `--color-4` #ffef14 (the only saturated colour: action tile, second screen, contact panel, button fills, rules), `--color-5` #5f6267 (grey heading halves and secondary text on light grounds), `--color-6` #17181a (dark tiles inside black panels, lines under menu and footer links), `--color-7` #a3a6ab (grey heading halves and secondary text on black), `--color-8` #d6dade (hairlines, field borders, client tile borders, checklist rules). Body text needs 4.5:1 contrast.
- Keep the copyright notice in `LICENSE` (the one condition of the MIT license) and `generator` in `app/layout.tsx`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` attributes (phone, email, form, social; og image and favicon in `app/layout.tsx` and `app/icon.svg`): real value in, attribute out; no value, remove the row (no image: drop the og image, set the twitter card to `summary`).
- Get a quote button in the top bar (`Navigation.tsx`): now `#contact`; owner's target: your online quote page, or keep `#contact` once the form is connected.
- Book a site survey button on the first screen (`Opening.tsx`) and Book the survey button in the process section (`Process.tsx`): now `#contact`; owner's target: your survey booking page, or keep `#contact`.
- Privacy and Terms of hire links in `Footer.tsx`: now `#footer` (they only scroll to the footer); owner's target: your privacy policy and terms of hire pages.
- Instagram and LinkedIn links in `Footer.tsx`: now the home pages https://www.instagram.com/ and https://www.linkedin.com/; owner's target: your own company profiles.
- The form in `Contact.tsx` (fields `name`, `phone`, `email`, `postcode`, `job`, `message`) sends nothing and posts to `#`. Connect it to a form service (for example a Formspree `action` or a Next.js route handler on a server host) or delete it.
- The name Baylift Scaffolding (any letter case); the favicon letter and colours in `app/icon.svg`.
- Photos (10, Unsplash: opening 2, projects 3, crew 1, street 1, reviews 3): new `src`, `width` and `height` to the ratio, `alt`, and `CREDITS.md`.
- Title, description and og tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Founding and experience: "Twenty-two years of tube, fittings and system scaffold" (opening).
- Location and coverage: West Yorkshire (title, description, opening, clients), the yard in Stourton, Leeds and the address "1 Example Road, Stourton, Leeds LS10 0ZZ" (opening, contact, footer); the phone 0113 000 0000 and survey@baylift.example are placeholders.
- Standards and credentials: TG20 compliance sheets, an engineer's design for tall or loaded work, carded crews, "employed by us, not an agency" (opening, process, crew).
- Inspection promises: a handover certificate on day one, an inspection every seven days and after storms or alterations, load class 3 on the tag (process, inspections).
- Service promises: the call back within a working day, a survey within the week, a written quote with a drawing and a free visit (contact); one contact from survey to strike (opening).
- Jobs and figures: Georgian terrace in Leeds city centre (four townhouses, five lifts, fourteen weeks, two alterations), chapel re-roof in Horsforth (eleven weeks), apartments in Holbeck (twelve storeys, thirty-one weeks) (projects).
- Clients: the twelve names such as Harcastle Build, Aire Valley Homes and Kirkstall Restoration are invented and must be replaced with real, agreed clients (clients, projects, reviews).
- Reviews: Dean Whitaker (Harcastle Build), Priya Lund (Aire Valley Homes) and Hannah Booth (Headingley) with quotes about programme, residents and a chimney rebuild; the portraits are stock photos of real people (reviews).
- Hours: Mon to Fri 7:00 to 17:00 and Sat 7:00 to 12:00 (contact), yard open Mon to Fri 7:00 to 17:00 (menu).
- Pavement work: council licences, lamps at the kerb, hoarding, fans, gantries and printed wraps (street).
- Company details: "Baylift Scaffolding Ltd, Registered in England and Wales" (footer); a real company number, insurance and trade body memberships go here if you show them.
- Crew claims: new apprentices every year, rescue kit, radios and a trained first-aider on every gang, one chargehand per job, a Monday toolbox talk and Friday loading (crew).

## Known limits
- Without scroll-driven animation support (older browsers), with reduced motion or with JavaScript off, the page shows the finished layout without the scroll motion: the client names do not run as bands, the wordmark is not split into letters and the walkway photo stays an inset card. The review cards still stick as you scroll, and the top bar still hides on scroll down unless JavaScript is off; without JavaScript the menu opens and closes with its buttons but stays open after a link is clicked.
- The form sends nothing: it has no sending code, posts to `#` and shows no thank-you line. Connect it to your form service or mail handler, and add a thank-you line yourself.
- The process section is held for about 1.9 screens (1.5 at 900px and below) and the review cards stick at the top of the screen; on very short windows the stage tower and the cards are cramped, so test your own copy at a small height.
- Smooth wheel scrolling runs only with a mouse or trackpad and motion allowed, and the page loads its three fonts from Google Fonts, so first paint shows fallback fonts until they arrive.

## Check
`npm run build` passes; 375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Baylift Scaffolding left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f1f3f5, `surface` #ffffff, `primary` or `on-surface` #0b0b0c, `tertiary` or `accent-yellow` #ffef14, `secondary` #5f6267, `night-tile` #17181a, `caption-dark` #a3a6ab, `hairline` #d6dade. Fonts: `font-stack-sans-headline`, `font-stack-sans-text`, `font-stack-sans-notch`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Navigation.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn__icon`, `.m-btn-2__icon`, `.m-btn-3__icon`, `.m-btn-2__label`);
  - icon buttons: `.m-iconbtn`, `.m-iconbtn-2` (inside: `.m-iconbtn__bars`, `.m-iconbtn-2__bars`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
