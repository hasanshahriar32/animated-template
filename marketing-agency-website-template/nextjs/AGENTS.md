# AGENTS.md: marketing agency website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a marketing or communications agency that publishes a yearly research report and runs a live series. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `lib/motion/scenes.js` and `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.signals__dial` `.signals__list` (signals), `.field__head` `.field__stage` `.field__shard` (field), `.voices__pin` `.voices__track` `.voices__card` (voices).
- Selectors the interactive components use: `.nav__menu`, `.nav__close` and `#nav-menu` (`Nav.tsx`); `.report__status` and `.contact__status` with their `data-ok` and `data-error` lines (the two forms).
- `style={{ '--len': '7' }}` = characters in that display line, spaces included: `Halyard` is 7. The footer wordmark is sized from it: change it when you rename.
- There are exactly six signals. The big arrow's six bearings are written into the signals keyframes in `styles/` and the six dial ticks into the signals scene in `lib/motion/scenes.js`, both by position; each item's `--signals-bearing` only turns its small glyph arrow. A new bearing, or a seventh signal, needs the keyframes, the tick list and the tracked items edited to match.
- The arrows, paper shards, dial and tape are CSS (clip-paths and grain masks), not images: recolour them through the colour variables in `styles/`. The big arrows need three parts (shaft, upper, lower) in the markup.
- Photos in field notes and voices are paper-cut by the `m-shard` class; the red duotone is the `m-shard__tint` span, which the voices motion slides into register, so keep it in each portrait.
- The field notes have exactly five photos and the report cover three loose bits: the CSS and the scene measurements are built for those counts.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #f0f0f0 (cool grey page ground, the nav bar after the first scroll, the phone menu overlay), `--color-2` #141211 (text, outlines and rules, the filled button and the inactive dial ticks), `--color-3` #f83a1d (vermilion: the arrow, the sessions sheet, the tape over old measures, the button sweep on hover, the active dial tick, photo tints), `--color-4` #f5c3b2 (pink paper: loose bits and the grain over the sessions sheet and the arrow), `--color-5` #2a1f19 (dark brown paper bits and the ground behind photos), `--color-6` #8c7668 (taupe pieces inside the arrow and the dark bits), `--color-7` #c8343a (the Next live and Free pills and the red live link in the nav), `--color-8` #ffffff (text on the red pills and the live link), `--color-9` #5d5d62 (secondary text), `--color-10` #f7f7f6 (photo caption plates, session strips, the report cover and form fields); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email, phone): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary` in `app/layout.tsx`).
- Live · 21 Oct button in the nav bar (`components/sections/Nav.tsx`): now `#sessions`; the owner's target is the broadcast or event registration page.
- Get the forecast button on the first screen: now `#report`; keep it, or link straight to the report landing page or PDF.
- Watch live button on the first screen: now `#sessions`; the owner's stream or event page.
- Save a seat buttons on the four session strips: now `#contact`; the event booking or ticket page for each session.
- The report form (`components/ui/ReportForm.tsx`, fields `email`, `role`) sends nothing: it checks the email and shows a thank-you line. Post `new FormData(form)` to the owner's service (Formspree, a mailing-list service, a Next.js route handler on a server build) inside `submit()`, or link to a download, or delete the form.
- The contact form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `message`) sends nothing: same way, post to the owner's form service in `submit()`, or delete the form.
- The name Halyard (any letter case); the favicon `app/icon.svg`.
- Photos (9, Unsplash: field 5, voices 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and og tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Research figures: "3,200 conversations · nine markets · 41,000 hours of viewing diaries" (first screen, field notes, voices, FAQ), "nine markets" and "8 of 9", "7 of 9", "6 of 9", "9 of 9" in the six signal statuses (signals).
- The six signals and six shifts with their claims: "thirty" people in a room, "a year after purchase", "ten years on one narrow thing", reply rate predicting purchase "twice as well as audience size" (signals, shifts).
- Report: "Sixty-four pages", seven chapters, the "Free" pill, the PDF "within a minute", "We write once more when the next edition is out" (report, FAQ, form status line).
- Sessions: four dates (Wed 21 Oct, 28 Oct, 4 Nov, 18 Nov 2026 at 18:00, with BST and GMT labels and machine-readable time tags), titles, the "Next live" pill and the nav's "Live · 21 Oct" (sessions, nav, menu overlay).
- Session logistics: "sixty seats" in the Bristol studio, seats "given out in the order requests arrive", the broadcast is free, recordings "within two days, with chapters" (sessions, FAQ).
- Guests named on the page: "three group-chat admins", Jonah Achebe's "repair channel that reviews products a year late", Inès Duarte on one-take answers (sessions strips).
- Team: Mara Ilves, Jonah Achebe, Inès Duarte and Callum Reyes with titles and lines such as "Read 140 group chats this year" and "three hundred creators a year"; the portraits are stock photos of real people and their alt texts name the people (voices).
- Respondent quote, "Respondent, 26, Leeds", and five city captions from Manchester, Leeds, Seoul, London and Lisbon, with the photo descriptions (field notes).
- Studio details: "independent influence and communications studio in Bristol", "Halyard Studio Ltd", the address 1 Example Street, Bristol BS1 0ZZ, the phone +44 117 000 0000 and hello@halyard.example are placeholders; studio hours "Monday to Friday, 9:30-18:00" (contact, footer, meta description).
- Service promises: a reply "within two working days"; a "ninety-minute working session for up to forty people, in person or online" (contact, FAQ).
- Method: "interviewed twice a year", "screen recordings people chose to share", "The method chapter lists every source" (FAQ).
- Role options in the report form: Brand or marketing, Agency, Creator, Research or teaching, Something else (report).

## Known limits
- Without JavaScript the Menu button cannot open the overlay and the nav links are hidden below 960 px; the footer repeats Signals, Live sessions, Report and Contact.
- Both forms only check the fields and print a thank-you line: nothing is sent or stored until you connect a form service.
- Session dates are written as 2026 dates and the nav says "Live · 21 Oct": they need updating by hand, including the time tags, once the dates pass.
- The Voices section holds the screen while the track runs sideways; on a short or very wide window the held stage is tight.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the scroll motion and the smooth wheel are off and the page shows its finished layout: the big arrow level with no dial ticks, the field photos already parted, the portraits as a grid, the report cover assembled. In Firefox the paper pieces still flow along the first-screen arrow; with reduced motion they stop.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Halyard left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #f0f0f0, `primary` or `on-surface` #141211, `tertiary` or `accent-vermilion` #f83a1d, `paper-pink` #f5c3b2, `paper-brown` #2a1f19, `paper-taupe` #8c7668, `accent-live` #c8343a, `on-accent-live` #ffffff, `secondary` or `caption` #5d5d62, `surface-plate` #f7f7f6. Fonts: `font-source-serif-4`, `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Thesis.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`, `.m-btn-2__icon`, `.m-btn-3__icon`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
