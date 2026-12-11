# AGENTS.md: movie theater website template (Next.js)

One-page website for an independent cinema, film club or small screening venue that wants a weekly programme, a bar and a membership. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-off`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - `scene:programme`: `.programme__days` `.programme__day` `.programme__still` `.programme__pane`
  - `scene:picks`: `.picks__notes` `.picks__note`
  - `scene:seasons`: `.seasons__pin` `.seasons__track` `.m-window__pane`
- The interactive parts are React: the nav (`components/sections/Nav.tsx`: phone menu with `#site-menu`, `.nav__menu`, `.nav__close`, hide on scroll through `is-hidden`) and the visit form (`components/ui/VisitForm.tsx`: `.visit__status`). Keep their ids and classes.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Halide` is 6.
- The programme scene pairs the six day tiles with the six stills by position; add or remove a day and a still together.
- The booth gate is written for four frames (`data-8b-fixed="4"`): the keyframes of `styles/scenes/booth.css` step the strip, the sprocket columns and the shutter in three moves. A fifth frame needs new keyframes.
- The footer wordmark gets its size from `--len` 6, the number of characters in Halide: update it when the name changes.
- The perforation strips, sprocket columns, tilted windows and the gate frame are CSS: recolour them through the variables in `styles/tokens.css` (the strips and the gate use `--color-1`, `--color-2` and `--color-5`).
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #121214 (page ground, text on white, mint and lavender tiles, label on the lavender buttons, the phone menu ground and the shutter flash over the booth frames), `--color-2` #ffffff (nav bar, white tiles and question tiles, text on the dark ground, the visit section once it has brightened, the lit programme day), `--color-3` #b8a4f7 (main buttons, lavender tiles, focus outline, hover tint on programme rows, the open-question marker), `--color-4` #8cf2e6 (mint tiles: the doors tile on the first screen, the first programmer, the questions heading tile and one season panel), `--color-5` #222226 (the film gate frame in the booth, the perforation strips in the rooms section and the footer, the background behind photos while they load), `--color-6` #a9a9b3 (secondary text on the dark ground), `--color-7` #55555e (secondary text on white, mint and lavender tiles); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, map, phone, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book tickets buttons in the nav (`components/sections/Nav.tsx`) and the phone menu, and the Book a seat button on the first screen: now `#programme`; owner's target: the ticketing page or booking widget.
- Every film time link in the six-day programme (`components/sections/Programme.tsx`): now `#visit`; owner's target: the booking page for that screening (one link per showing).
- Join Halide button in the membership ticket: now `#visit`; owner's target: the membership sign-up page.
- Open the map link in the visit section: now an OpenStreetMap search for Leith Edinburgh; owner's target: a map link to the venue.
- Newsletter link in the footer, and the Send me the monthly programme checkbox in the form: now `#visit` (the link); the checkbox is sent with the form, which sends nothing yet; owner's target: the mailing-list sign-up page, and a form service for the checkbox.
- The form (`components/ui/VisitForm.tsx`, fields `name`, `email`, `message`, `newsletter`) sends nothing: it checks the fields, shows the thank-you line and clears itself. Post `new FormData(form)` to the owner's service (Formspree or similar) in `onSubmit` first, or delete the form.
- The name Halide (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (22, Unsplash: opening 1, programme 6, booth 4, rooms 2, picks 2, bar 2, seasons 4, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Cinema profile: a two-screen independent cinema in Leith, Edinburgh, "an independent cinema since 1938", 35mm prints, a programme chosen by hand (title, description, booth, footer).
- Screening data: tonight's film, its director, year, running time and rating ("Ines Halloran, 2025", 98 min, 12A, French with subtitles), doors 19:00, film at 19:30, "no adverts first" (opening).
- The weekly programme: six days of films with times, screens and notes (35mm, Q&A, captioned, relaxed, under-tens, Late Double), all invented titles (programme, picks).
- Prices: ticket £11, members £6, a friend £4 on Tuesdays, membership £9 a month or £96 a year, £6 a month for students and over-65s, children £3 and grown-ups £4 at Small Screenings (opening, membership, seasons).
- Equipment and building: two projectors built in 1979 and serviced every spring, five reels a feature, a 1938 hall restored in 2019 with a nine-metre screen, 140 seats and 48 seats, a balcony, sofas (booth, rooms).
- People: Mara Lindqvist (programmer since 2016, a former projectionist), Teo Okafor (since 2021), pianist Ruth Ferrier; about forty films watched a month to choose nine (picks, seasons).
- Bar menu and prices: Leith pale ale £5.80, natural wine £7.50, espresso tonic £4.20, toastie £6.50, popcorn £3.00; opens at 17:00, from 10:30 at weekends (bar).
- Regular nights: Sunday Reels Sundays at 15:00, Late Doubles Fridays from 22:15, Silent + Piano on the first Wednesday at 19:30, Small Screenings Saturdays at 11:00 (seasons).
- Membership terms: a free ticket every month, booking a week early, a vote on one film each season, ten per cent off at the bar (membership).
- Policies: one short film before the feature and quiet seating for latecomers, drinks from the bar only, refunds up to two hours before and swaps until doors open for members, screen hire on weekday mornings and Mondays (faq).
- Access: step-free access, wheelchair spaces and a hearing loop in both screens, captioned Wednesday evenings, relaxed Wednesday afternoons (faq, programme).
- Address, opening hours (Tuesday to Friday 17:00 to 23:30, weekends 10:30 to 23:30, closed Mondays), the walk from the Shore and the tram, the phone +44 131 000 0000 and hello@halide.example, which are placeholders (visit, footer, faq).
- Company line "Halide Picturehouse Ltd" and the "© 2026" copyright (footer).

## Known limits
- The six questions are native details elements and open without JavaScript. Without JavaScript the phone menu button cannot open the overlay, and the form sends nothing either way until a form service is connected.
- The booth gate holds the page for about two screens of scroll and the seasons track for about two and a half at 1440 by 900 (a little over one on a phone).
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll motion and the smooth wheel are off: the programme screen keeps its first still with no day lit, the gate shows its four captioned frames in a column, the notes sit in their grid, the ticket rests torn, the seasons form a grid of panels (one column below 1100 px) and the visit section is white. The opening load-in still plays in Firefox and stops with reduced motion; the nav hide-on-scroll and the hover effects keep running.
- The CSS turns every photo greyscale (`filter: grayscale(1)`), so colour photos also show in black and white; remove the filter to show colour. The booth captions sit on white plates, so they stay readable over any photo.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Halide left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `surface` or `on-light` #121214, `neutral` or `surface-light` or `on-surface` #ffffff, `tertiary` or `accent-lavender` #b8a4f7, `accent-mint` #8cf2e6, `surface-frame` #222226, `secondary` or `caption-dark` #a9a9b3, `caption-light` #55555e. Fonts: `font-tiktok-sans`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
