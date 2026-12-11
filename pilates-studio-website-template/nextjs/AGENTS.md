# AGENTS.md: Pilates studio website template (Next.js)

One-page website for a small reformer Pilates studio that teaches beginners, runners, new mothers, desk workers and people over sixty. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - classes: `.cl-wrap` `.cl-carriage` `.cl-rail`
  - fifty: `.fi-stage` `.fi-track` `.fi-block` `.fi-rail` `data-from` `data-to`
  - bodies: `.bo-list` `.bo-item` `.bo-frame`
- Selectors the interactive components use: `Nav` (`components/sections/Nav.tsx`): `.nav__sheet` `.nav__menu` `.nav__close`, ids `nav` and `nav-sheet`; `ContactForm` (`components/ui/ContactForm.tsx`): `.co-form` `.co-status`.
- "Hundred" is both the brand and a real Pilates warm-up exercise: the h1 "Every class opens with the Hundred.", its lead paragraph and the first block of the fifty track ("The Hundred") name the exercise. When you rename the studio, change the title and description in `app/layout.tsx`, the wordmarks, the logo's aria-label, the email and the copyright, and keep or rewrite the exercise lines on purpose.
- Each block of the fifty track carries data-from and data-to minutes: the fifty scene reads them to fill the block under the rail's dot, and the largest data-to is the length of the rail. The tick labels (0 to 50 min) are plain text: keep them, the ranges and the "Minutes ... to ..." lines in step (`components/sections/Fifty.tsx`).
- The classes scene sizes its one carriage (`.cl-carriage`) from the first rail and relies on all rails sharing one height (`grid-auto-rows: 1fr`); the first rail carries `.is-on` in the markup as the filled state when the scroll motion is off. Any number of rails works, but the longest text sets the height of all.
- The class glyphs (spokes, four rings, a ring with a disc, four blades) are inline SVG in currentColor, reused on the teacher cards and the fifty track; the frame, sheet and filled cards are CSS. Recolour through `--color-1` to `--color-4` in `styles/tokens.css`, and keep filled timetable chips (`.m-surface-2`) matching the line "Filled slots are Reformer classes".
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f6f4e9 (cream sheet under the page, the fixed bar and the phone menu; text on deep coral; the cream buttons in the opening and on the middle price card), `--color-2` #ef573b (bright coral frame round the sheet; section headings, class, plan, teacher and day names, prices; card outlines, glyphs, hairlines and form underlines), `--color-3` #c3331c (deep coral opening and footer panels, the carriage and every filled card or chip, buttons, links, rule lead-ins, meta lines, form labels, the minute rail's dot and fill), `--color-4` #6b665e (warm grey body text, the six rules paragraph, the address and hours in contact, and typed form text); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a class button in the nav bar and in the phone menu (`Nav.tsx`): now `#contact`; owner's target: your class booking page (Mindbody, Momence, Glofox or similar), or keep `#contact` once the form is connected.
- Book your first class button in the opening (`Opening.tsx`): now `#contact`; owner's target: the booking page for a first class or a one-to-one intro.
- Book a place button in the timetable (`Timetable.tsx`): now `#contact`; owner's target: your live timetable or class booking page.
- Book a first class, Buy ten classes and Go unlimited buttons on the three price cards (`Prices.tsx`): now `#contact`; owner's target: the checkout or booking link of each plan (a first class, a class pass, a monthly membership).
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `class`, `message`) sends nothing: in `onSubmit`, post `new FormData(form)` to the owner's service (Formspree or similar) before showing the thank-you line, or delete the form.
- The name Hundred (any letter case); the favicon `app/icon.svg` (letter and colours).
- Photos (21, Unsplash: opening 1, classes 4, fifty 4, teachers 4, bodies 4, studio 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Location: Leith, Edinburgh (page title, meta description, footer tagline), the street (meta description, studio heading, footer tagline, now Example Street) and "1 Example Street, Leith, Edinburgh EH6 0ZZ" (contact, footer); "Tall windows onto the Shore" (studio). The phone 0131 000 0000 and hello@hundred.example are placeholders.
- Prices: first class £15 and one-to-one intro £45 (opening, prices paragraph), Ten classes £180 ("£18 a class · four months to use them"), Unlimited £165 a month with "a month's notice to stop" (prices); "No joining fee and no contract to sign", grip socks lent free (prices).
- Class formats: Reformer 50 minutes, all levels, up to 8 people; Tower 50 minutes, Level 2, up to 4; Mat 45 minutes, all levels, up to 12; Ring 30 minutes, all levels, up to 10 (classes, the contact form's select).
- The room: eight reformers in two rows, two towers on the back wall, showers, lockers, towels included, buggy space by the door (studio, meta description).
- Teachers: Isla Kerr (founder, eleven years as a physiotherapist), Callum Reid (rebuilt his knee after rugby, the seven o'clock classes and the runners' block), Marisol Ortega (pre- and postnatal training in Madrid, the mothers' mornings), Tom Baird (strength coach, Ring and the Sunday release); "each trained for 450 hours on every piece of apparatus" (teachers), "physio-trained teachers" (meta description), "teachers who came from physiotherapy" (footer). The portraits are stock photos and their alt texts name them.
- Timetable: 24 classes from Monday to Sunday with times and teachers' first names, special classes Mothers (Tue 10:00), Backs (Tue 18:30), Runners (Wed 18:00), Sixty plus (Thu 10:00) and Release (Sun 11:30) (timetable, teachers' bios).
- Booking terms: book up to two weeks ahead, cancel up to twelve hours before and the place goes back on the pass (timetable); "Every class is booked by the place" (classes); a few minutes before the first class for the teacher to ask about your body, "Most people come twice a week", a twenty-minute monthly check-in with Unlimited (prices).
- Hours: Monday to Friday 06:45 to 20:30, Saturday and Sunday 08:15 to 12:45; "the front desk picks up between classes" (contact).
- The class plan: one fifty-minute arc with minute ranges 0 to 5, 5 to 12, 12 to 22, 22 to 32, 32 to 42 and 42 to 50 (fifty), "the next fifty minutes" (opening).
- Health statements the studio must stand behind: "the class we send stiff backs to first" (classes), "a safe way back to strength, with a teacher trained for both" after pregnancy, "bone strength" for over sixties (bodies).
- Service promise: "We will reply within a working day with a time for your first class" (the form's thank-you line).
- Legal: "© 2026 Hundred Pilates Ltd. Registered in Scotland." (footer) and the ® sign after the wordmark (nav, menu, footer): put in your legal name and drop the ® unless your name is a registered trade mark.

## Known limits
- The Menu button (screens up to 900 px) is a React component: it needs JavaScript to open the menu sheet. The footer repeats Classes, Timetable, Prices and Contact, but Teachers (`#teachers`) has no other link on those screens.
- The contact form sends nothing yet: `ContactForm` checks the fields and shows the thank-you line.
- In classes, while the carriage moves between two rails, the rail it is leaving shows its light text partly over the cream sheet for a moment.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the page is static: no opening load-in, entrances, carriage or scroll effects; the first rail stays filled, the class plan is a plain grid without the minute rail, the portraits show at full height, the lanes and price cards rest in line, and scrolling is the browser's own. The hiding bar and hover fills still run.
- The price cards' start offsets are inline custom properties on each card (`--prices-li-pr-plan-translate-from-2` and `--prices-li-pr-plan-translate-from`); a card added without them starts from a default offset.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Hundred left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `on-primary` #f6f4e9, `secondary` #ef573b, `primary` #c3331c, `on-surface` #6b665e. Fonts: `font-golos-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
