# AGENTS.md: comedy club website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One page for a comedy club, theatre or small venue with a weekly programme, a bar and private hire. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `.nav__menu` `.menu` `.menu__close` (menu state, scroll hiding via `data-hidden`)
  - `components/ui/OpenmicForm.tsx`: `.om__form` `.om__status`, `data-invalid` and `data-sent`
  - `lib/motion/scenes.js`: `.al__stage` `.al__track` `.al__line` `.al__comic` `.al__pic` (alumni), `.br__pin` `.br__row` `.br__card` `.br__lean` `.br__pic` (bar), `.vs__word` `.vs__blob` (visit)
- `style={{ '--len': '5' }}` on a display line = characters in it, spaces included: `Snort` is 5. The wordmark in the visit section is sized from it: update it if you rename the venue.
- The week rows and the bar cards take any number of items: each week row runs on its own scroll timeline and the bar's sideways travel is measured from the row. The alumni line-up is a row of five portraits that the spotlight walks along, so check the layout if you change the count.
- The struck-through rules, the arrows beside headings and the brush underlines are inline SVG and CSS, not images: recolour them through the colour variables in `styles/tokens.css`.
- Photos are hotlinked Unsplash images with a placeholder background colour set inline on each; replace the `src`, alt text and background colour together.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffd20a (page ground behind the week, open mic, hire and visit sections, the nav bar, the yellow buttons and the hover fill of the dark ones, headings and names on dark sections), `--color-2` #141414 (text and borders on light grounds, the first-screen panel, house rules, alumni, reviews, footer and menu overlay grounds, the dark buttons), `--color-3` #ffffff (grounds of the room, bar and FAQ sections, text on dark grounds, the menu link hover colour and the hover fill of the yellow buttons). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, map, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book tickets button in the menu overlay (`components/ui/NavBar.tsx`): now `#week`; the owner's target is the ticketing page.
- Book tonight button on the first screen (`Opening.tsx`): now `#visit`; the owner's target is the ticket page for tonight's show.
- Book buttons on the seven night rows (`Week.tsx`): now `#visit` for Tuesday, Wednesday, Friday, Saturday and Sunday, `#openmic` for Monday, `#tonight` for Thursday; the owner's target is one ticket page per night, or one booking page for all seven.
- Ask about a date button (`Hire.tsx`): now a mailto link to hire@snort.example; the owner's target is the private hire enquiry address or form.
- Call the box office button (`Visit.tsx`): now `tel:+441130000000`; the owner's target is the box office phone number.
- Directions link (`Visit.tsx`): now a Google Maps search for Leeds; the owner's target is a Google Maps link to the venue.
- Instagram, TikTok and YouTube links in `Footer.tsx`: now the home pages of the three networks; the owner's target is the profile addresses.
- Newsletter link in `Footer.tsx`: now a mailto link to hello@snort.example with the subject Newsletter; the owner's target is a newsletter sign-up page.
- The open-mic form (`components/ui/OpenmicForm.tsx`, fields `name`, `email`, `line`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Snort (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (29, Unsplash: opening 1, week 7, room 2, openmic 1, alumni 5, bar 6, hire 1, reviews 6): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Club facts: 164 seats, a railway arch in Leeds, shows seven nights a week, 18+ with ID at the door, a bar open till two (title, description, room, footer, faq).
- Tonight's show: Thu 16 Oct, doors 19:30, The Late Show at 20:00, £14, "23 seats left", four acts with start times and descriptions (opening).
- Programme: seven shows with days, times and prices from £3 to £20, including two Saturday shows at 19:00 and 22:00 (week).
- Room details: nine metres to the mic, a train over the arch at 21:12 every night, a low brick vault (room); step-free entrance, four wheelchair spaces, an accessible toilet and a hearing loop (faq).
- Policies: phones locked in a pouch at the door, unallocated seats with doors half an hour before the show, tickets swapped up to 24 hours before, refunds the same day if the show is cancelled, no crunchy food during a set (rules, faq).
- Open mic: twelve spots every Monday, five minutes each, a date within three weeks, a light at four and a half minutes (openmic).
- Alumni: five named comics with first-gig years from 2014 to 2018 and their later careers (alumni); the portraits are stock photos of real people.
- Bar: six items with names, descriptions and prices (£5.40 to £10), a house pale ale brewed two streets away, food served until 21:00 and after the show, table service that stops when the MC walks on (bar, faq).
- Private hire: from £600 for the room Sunday to Wednesday, from £1,400 for a private show, £45 a head for a team workshop, what each includes (hire).
- Reviews: six quotes with first names and the show attended; replace with real reviews (reviews).
- Address: "Arch 1, Example Wharf, Leeds LS1 0AA", box office 0113 000 0000 (Tuesday to Sunday from 17:00), three email addresses and the walking route from the station are placeholders (visit, footer, openmic).
- Company name "Snort Comedy Club Ltd" and "An independent comedy club in a railway arch in Leeds" (footer).

## Known limits
- Without JavaScript the Menu button cannot open the overlay. On phones the five bar links are hidden, so the footer links (five sections) are the only fallback navigation.
- The open-mic form only checks the fields and shows a message; it sends nothing until you connect a form service or remove it.
- With scroll motion on, the bar holds the screen for its sideways track at every width, and the alumni section holds for about 1.8 screens on screens wider than 900 px, which can feel long on short laptop screens.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, nothing animates on load or scroll and the smooth wheel is off: the page shows its finished layout, with the old rules struck through, portraits in colour and the bar cards in a grid. The nav bar still hides on scroll down and hover effects stay.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Snort left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `secondary` or `surface` or `accent-yellow` #ffd20a, `primary` or `surface-dark` or `on-surface` or `ink` #141414, `neutral` or `surface-light` or `on-surface-dark` #ffffff. Fonts: `font-playpen-sans`, `font-instrument-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Hire.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`, `.m-link-2`, `.m-link-3` (inside: `.m-link__arrow`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-pill`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
