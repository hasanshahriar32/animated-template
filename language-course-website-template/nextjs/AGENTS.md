# AGENTS.md: language course website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a language school or course provider that teaches adults in small evening groups. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the interactive parts use:
  - `components/ui/NavigationBar.tsx`: `.nav__bar` `.nav__menu-btn` `.menu__close` `.menu__link`, the `#menu` overlay
  - `components/ui/LevelChat.tsx`: `.le__q` `.le__reply` `.le__answer` `.le__wait`, `aria-pressed`, `data-score`, `data-from`, `data-to`
  - `components/ui/ContactForm.tsx`: `.co__form` `.co__thanks`
- Selectors the scene scripts use: `.op__head` `.op__bubble` `.op__statement` (opening), `.vo__board` `.vo__pad` `.vo__note` (voices), `.tr__stage` `.tr__track` `.tr__trip` `.tr__stamp` (trips).
- `style={{ '--len': '10' }}` on the first-screen wordmark = characters in it: `Small Talk` is 10. Update it when you rename the brand, or the wordmark overflows or leaves a gap.
- The torn edges are SVG paths in `components/sections/Svg.tsx` (tear-1 to tear-4, lid, base, note), used as rims and clip paths; recolour the page through the variables in the tokens file and keep the ids, since stickers and the quote notes reference them.
- Counts the CSS and scripts depend on: eight greeting bubbles in the opening (their places are nth-child rules), six cards in the syllabus (each card's starting scatter is an inline style; a new card without one starts from the default place), four teachers in a 4 column grid, exactly four student notes (the CSS times each note and rotates it by nth-child), and exactly three questions in the level finder (the answer ranges add up to a score of 0 to 6). The trips track measures its width, so cards can be added or removed.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #1d2440 (navy ground of the opening, syllabus, languages, voices, level and contact sections, and the dark text on pink and cream), `--color-2` #f9fcf4 (body text on navy, the fees ground, sticker rims, quote notes, cream buttons and the second kind of bubble), `--color-3` #ff9bb4 (the accent: wordmark, heading accent words, bubbles, badge, trips ground, teacher name bars, club dates, the small-print note, button sweep and focus ring), `--color-4` #2b2b2b (charcoal ground of the teachers and after-class sections), `--color-5` #a7b0d6 (lead paragraphs, captions, teacher bios and club texts on navy or charcoal), `--color-6` #6f7ba9 (hairlines between rows, form field borders, menu and footer link dividers, the peeled corner's shade), `--color-7` #151b33 (deep navy of the full-screen menu, the contact form panel, field fills and the footer). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- Free trial button in the nav, Book a free trial in the first screen and in fees, Book that trial in the level finder: now `#contact`; owner's target: the trial booking page, or keep `#contact` once the form is connected.
- See the courses button in the first screen and the Pick your language link under the syllabus: now `#languages`; owner's target: keep, or point to the full course catalogue.
- Book my free lesson button in the contact form: submits in the page and nothing is sent; owner's target: a form service (Formspree, Netlify Forms) or the booking system.
- Phone and email links in the menu, contact and footer: now `tel:` and `mailto:` placeholders; owner's target: the real phone number and address.
- Privacy link in the footer: now `#contact`; owner's target: the privacy policy page.
- The form in the level section is the level finder, not a contact form: it has no fields and sends nothing. `components/ui/LevelChat.tsx` adds the `data-score` of the pressed reply in each question and shows the answer whose `data-from` to `data-to` range holds the sum. Keep it, change the questions and groups (the arrays at the top of the file), or delete the section; it needs no form service.
- The contact form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `language`, `when`, `note`) sends nothing: in `submit()`, post `new FormData(form)` to the owner's service (Formspree or similar) before `setThanks(true)`, or delete the form.
- The name Small Talk (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (18, Unsplash: opening 2, syllabus 6, teachers 4, trips 4, contact 1, footer 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- School and place: "Small Talk Language School", Chicago, an address with a second floor and a ZIP, the phone and email (page title, description, menu, contact, footer).
- Courses: six languages with levels (A1 to C1, A1 to B2, A1 to B1) and lesson days and times, ten weeks, two hours a week, eight people at most (languages, fees).
- Term: "Spring term", "Starts March 9 · evenings and Saturdays" (opening tape).
- Syllabus: the twelve-week claim and the six situations with phrases; the closing line naming the doctor, the landlord, a first date, a job interview, a polite complaint and a wedding toast.
- Prices: $420 a term, $690 a term for two, $68 an hour; "Your first lesson is free" (fees).
- Small print: books and audio included, join another group when a class is missed, three instalments, a full refund before week two (fees).
- Teachers: Mateo Ruiz, Amara Diallo, Rosa Bellini, Rafael Costa with home cities and bios, plus Jonas and Emi; the portraits are stock photos of real people.
- Events: four dated clubs with venue names and times, the entry price "five dollars for friends", "free for students" (clubs).
- Trips: Lisbon, Lyon, Osaka and Oaxaca with durations, months and prices from $1,180 to $2,650, "twice a year".
- Student quotes with names and levels, including a move to Lisbon and a grandmother in Italian (voices).
- Level finder: the group suggestions (A1 Tuesdays 6:30 pm, A2 Thursdays 6:30 pm, B2 Saturdays 10 am) and "we place everyone in ten minutes".
- Office hours: Mon to Thu 4 to 9 pm, Sat 9 am to 2 pm, and the promise "We will call you within a day" (contact).

## Known limits
- Without JavaScript the menu button cannot open the overlay and the level finder does nothing. The footer links cover Syllabus, Languages, Teachers, Trips, Fees and the form, but After class has no other link, and the student quotes are in neither the menu nor the footer.
- The form does not send anything; connect a form service before publishing.
- The voices and trips sections hold the screen (CSS sticky) while they play; on a short screen the stage is tight and the notes or the postcards sit close to the heading.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: voices and trips stand as plain grids and the bubbles, photos and notes sit in place; only the opening load-in, the cap's jiggle and the bubble's bob still play. With reduced motion on, nothing moves on its own; the bar still hides on scroll down.
- The big wordmark and the torn top depend on the first screen being tall; on very wide, short windows the portrait and the intro sit close together.
- The syllabus promises twelve weeks (six cards plus six situations in its closing line) while the languages lead and the group fee say ten-week courses: reconcile them with your real course.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Small Talk left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #1d2440, `surface` or `on-surface` #f9fcf4, `secondary` #ff9bb4, `charcoal` #2b2b2b, `caption` #a7b0d6, `rule` #6f7ba9, `night` #151b33. Fonts: `font-schibsted-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
