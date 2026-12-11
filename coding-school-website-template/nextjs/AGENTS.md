# AGENTS.md: coding school website template (Next.js)

One-page website for a part-time coding school that retrains adults for tech jobs. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the code uses:
  - `components/ui/NavBar.tsx`: the `is-solid` and `is-hidden` classes on `#nav`, `#menu`, `.nav__menu`, `.menu__close`
  - `components/ui/ContactForm.tsx`: `.contact__form`, `.contact__done`
  - `lib/motion/scenes.js`: `.course__stage` `.course__track` `.mod__planes` `.mod` (course), `.plan` (fees)
- The pixel glyph in the nav, the careers heading, the graduates heading, the FAQ heading and the footer is five empty `i` elements styled in CSS, and the week strip is 24 empty list items in a 24-column grid that the course scene fills one by one: keep all five and all 24.
- The opening and the contact backdrop are `.plane` elements whose heap position comes from custom properties (`--tx`, `--ty`, `--r`, `--s`) scaled by the heap-to-order value `--k`: `--k` is fixed at 1 in the opening, and the contact scene animates it from 0 to 1 through the registered property `--contact-k`. Each module panel has two `.mod__plane` spans with their own CSS rotation. Recolour all of them in the plane rules or the colour variables, not with images.
- The track in the curriculum section is as wide as its five panels; the motion kit measures it, so adding or removing a module changes the scroll distance on its own, but the week strip stays at 24 squares.
- Counts the CSS fixes: the mentors scene swaps portraits 2 to 4 as mentor cards 2 to 4 arrive (`:nth-of-type`), the capstone stacking reads the classes `.proj--1` to `.proj--3`, and the contact scene raises the first four detail rows. Keep four mentors, three capstones and four detail rows, or add matching rules. Each fee card's starting tilt is its `--fees-article-m-surface-rotate-from` style value.
- The brand word appears in the nav and the footer as lowercase text in a styled span and in the menu overlay's top line; rename all three, the logo aria-labels and the legal line.
- Colours and fonts are variables in `styles/tokens.css`: ground #f5f5f7, text #1e2130, secondary text #5e606b, red accent #c93418 (buttons, focus outline, taster panel), orange #f29a1f, coral #ec6a52, plum #4a3a5f (graduates, footer, menu), deep plum #2a2137 (course section), slate #8a90a3, ice #dde8ea, white, hairline #dcdde3. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a free taster button in the first screen: now `#taster`; the owner's booking page or form for taster evenings, or keep it on the dates section.
- See the course round link in the first screen: now `#course`; keep it, or point it to a syllabus PDF or a course page.
- Book buttons next to the four taster dates: now `#contact`; a booking link for each date (Eventbrite, Cal.com, a form), or keep them on the form.
- Apply and Check eligibility buttons on the three fee plans: now `#contact`; the application form or funding checker, or keep them on the form.
- Apply now button in the top bar and in the menu (`components/ui/NavBar.tsx`): now `#contact`; the application page if there is one.
- The contact form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `phone`, `topic`, `message`) sends nothing: it validates and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` before `setDone(true)`, or delete the form.
- The name Refactor (any letter case); the favicon `app/icon.svg`, title and description.
- Photos (16, Unsplash: opening 1, curriculum 5, schedule 3, mentors 4, capstones 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Course length and structure: 24 weeks, five modules with week ranges (course heading, module badges, week strip labels, schedule lead, meta description)
- Weekly timetable: days, times and what each session is (schedule section, FAQ, contact hours)
- Fees: £7,200 full fee, £6,480 upfront, £300 a month for 24 months, the £720 saving, the refund window and the pause rule (pricing, FAQ)
- Next cohort start date: Tuesday 12 January 2027 (pricing lead)
- Taster evening dates, times, places and who teaches them (taster)
- Mentor names, former jobs, current employers and stories (mentors, taster dates)
- Graduate names, former jobs, current roles and quotes (careers, graduates)
- Employer names in the band at the foot of the opening, also named in the mentor and graduate lines (opening, mentors, graduates)
- Capstone clients, their results and numbers: 140 volunteers, 200 households, sold-out concerts (capstones)
- Funding claims: regional skills funding or employer payment, a twenty-minute eligibility call (pricing)
- Class size of twelve, loan laptops, recorded sessions, lunch and the quiet room for children (schedule, pricing, FAQ)
- Support claims: a year of careers help, catch-up Saturdays, one free pause, the two working day call-back (pricing, FAQ, contact)
- Age and background claims: the oldest graduate, the average age of the room (FAQ)
- Address, phone, email and opening hours (contact, footer, FAQ)

## Known limits
- Without JavaScript the Menu button cannot open the overlay and the contact form does not show its thank-you line; the footer links stay reachable and the FAQ opens natively.
- Without CSS scroll-driven animation support (Firefox today), without JavaScript or with reduced motion, the scroll motion and the smooth wheel are off and every section shows its finished layout: the course track becomes a strip you scroll sideways by hand, the mentors window shows only the first portrait for all four mentors, the taster panel is a plain red block and the capstone cards stick without shrinking. Firefox still plays the first screen's panel lift on load.
- The course section holds the screen for 1.15 times the track overflow: about 4,240 px of scroll at 1440 px wide (nearly five screens), about 1,550 px on a 390 px phone; more modules lengthen it. The mentors portrait window, the stacked capstone cards and the growing taster panel are CSS sticky and need enough screen height.
- The employer band in the opening is one row of five names on desktop and wraps to two rows on phones, inside a band 20 to 22% of the panel high; check both widths when you change the names or their number.
- The contact form does not send anything until you connect an endpoint, and the taster dates are fixed text, not a calendar.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Refactor left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f5f5f7, `on-surface` #1e2130, `caption` #5e606b, `primary` #c93418, `tertiary` #f29a1f, `accent-coral` #ec6a52, `secondary` #4a3a5f, `deep-plum` #2a2137, `slate` #8a90a3, `ice` #dde8ea, `surface` #ffffff, `hairline` #dcdde3. Fonts: `font-matangi`, `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Fees.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
