# AGENTS.md: Korean restaurant website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a Korean charcoal barbecue restaurant where guests grill at their own table. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of the template is a separate download; edit this project or that one, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed below.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not render such elements from state that changes their text or className.
- Selectors the scripts use:
  - `components/sections/Nav.tsx` (React state): `.nv` (class `is-hidden` while scrolling down), `.nv-toggle`, `.nv-close`, `#menu`
  - `components/ui/ContactForm.tsx` (React state): `.ct-form`, `.ct-status`, `data-done`
  - scene scripts in `lib/motion/scenes.js`: `.gr-nav` `.gr-index__mark` `.gr-row` (grill), `.nt-sticky` `.nt-cell--main` `.nt-cell` (night), `.tb-stage` `.tb-sticky` `.tb-steps` (table), `.jr-track` `.jr-rail` `.jr-ph` (journey), `.ct-title` (contact)
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `The rooms.` is 10, `Book a grill.` is 13, `hwaro` is 5. These three lines are sized by `--len` so they fill the grid on one line (`white-space: nowrap`): change N with the text, or the line overflows or falls short.
- Fixed counts the CSS scenes are built on (marked `data-8b-fixed`): nine night cells with the 21:00 cell (`.nt-cell--main`) in the middle, since the scene shrinks it and pulls the other eight in from their grid places; four grilling steps, since the dark card's clockwise path and the lit thresholds are made for a 2×2 grid; four grill rows, each with its own scroll timeline by id (`#grill-beef`, `#grill-pork`, `#grill-ssam`, `#grill-stew`), paired with the index links by order; four rooms and three guest quotes, targeted by position, with one portrait per quote in `.st-strip` in the same order; three set cards with one `.ss-card--hot`.
- Each room uses its photo twice, the sharp `.rm-photo` image and the blurred `.rm-glow` copy behind it: change both `src`.
- Drawn in CSS, recoloured through the `--color-*` variables: the column rules on every section (`.l-rules`), the logo mark, the red corner marks on the form fields, the set menu check boxes, the red squares on the history rule and the button heat fills. The ember colours come from `--ember-ink`, `--ember-ash` and `--ember-hot`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff, `--color-2` #0b0b0b, `--color-3` #f1f1f1 (page ground), `--color-4` #1a1a1a (charcoal grounds), `--color-5` #f2364b (the only accent), `--color-6` #626262 (secondary text on light), `--color-7` #9c9c9c (secondary text on dark). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a table link in the top bar, the Book a table button under the opening text, and the Book a grill links in the menu overlay and the footer: now `#contact`; owner's target: the online booking page (OpenTable, ResDiary, SevenRooms or similar), or keep `#contact` once the form is connected.
- Book this set buttons on the three set menu cards (`components/sections/Sets.tsx`): now `#contact` (the form has no field for the set); owner's target: the booking page for each set, or keep `#contact` and add a set field to the form.
- Allergens link in the footer: now `#faq`; owner's target: the allergen menu or page, if there is one.
- Private hire link in the footer: now `#contact`; owner's target: a private hire page or enquiry form.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `email`, `date`, `time`, `guests`, `room`, `message`) sends nothing: it checks the fields, shows the thank-you line and resets. Post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the form.
- The name Hwaro (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (32, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Size: "62 covers · 14 grills" (opening), "62 covers on a busy night" (journey 2024); seats per room: 56 at 14 tables, 10 stools, 24 standing, up to 20 upstairs (rooms), "The back room seats twenty" (FAQ), "fourteen tables" (rooms, journey).
- Place: Ancoats, Manchester (title, description, h1, journey), the address "1 Example Street, Ancoats, Manchester M4 0ZZ" (menu overlay in `Nav.tsx`, contact) and Blossom Street named in the history (journey).
- History: "Charcoal since 2016" (nav badge), "Est. 2016" and "© 2016-2026" (footer), "since the car-park days" (opening signature); 2016 a grill behind a tyre shop, 2018 a former print shop with six tables, 2021 the ageing room and a butcher, 2024 the upstairs room and the bar (journey).
- Hours, which disagree in the demo: "Daily 17:00-01:00" (menu overlay), "Mon-Thu 17:00-00:00, Fri-Sun 12:00-01:00" (contact), rooms from 17:00, the bar from 19:00 and upstairs from 12:00 at weekends (rooms), "Until 01:00" (soju bar), "17:00 to 01:00" (night), "Last coals 01:00" (footer), calls from 15:00 and children until eight (FAQ). Make them one set.
- Prices: from £19 a plate (beef), £15 (pork), £6 a basket (ssam), £9 a pot (stews) (grill); sets £58 for two, £84 for two, £39 a head from six guests (sets); "Service 10%" (sets note); a £10 deposit a head for the back room (rooms, FAQ).
- Menu: the 20 cut and dish tags (grill), the set contents (sets), the eight banchan with Hangul names (banchan), "Twelve soju, three makgeolli on tap" (rooms), "Whole-animal Fridays" (grill) and the garden set of king oyster mushrooms, tofu and rice cakes (sets note, FAQ).
- Kitchen claims: galbi marinated for two days, sirloin dry-aged 28 days in a glass room (grill, rooms, sets), kimchi three weeks in the crock and banchan made every morning (banchan), charcoal lit in the yard for forty minutes (table), a grill and an extraction hood at every seat and a coat bag at the door (rooms, FAQ).
- Allergens: "Soy, sesame, wheat and fish sauce run through most marinades" and plates marked for the table (FAQ): write your own allergen facts, never keep the demo ones.
- Staff: Min-ji Seo, head of grill (opening) and Dae-ho Park, head butcher (table quote).
- Reviews: "4.9/5 · 1,280 reviews" and three quotes by Hana Kim, Tom Avery and Priya Shah with their visits (stories); the portraits are stock photos and their alt texts name the guests.
- Booking rules: tables held for fifteen minutes, the bar and the ageing counter walk-in only, "usually a seat after ten", children until eight, groups of twelve in the back room (FAQ); tables open six weeks ahead, seven or more by phone (contact); form times 17:00 to 22:00, guests 1 to 6, rooms (`ContactForm.tsx`); confirmation by text "within the hour" (contact, thank-you line).
- "Next free table · tonight 21:30" (contact) and "A Friday in March" with nine times (night) are invented: change or remove them.
- Footer: "© 2016-2026 Hwaro Ltd. All rights reserved.": put in the legal name.

## Known limits
- Without JavaScript the menu button cannot open the overlay; under 860 px the bar's links are hidden, so only the footer links remain, and One night (`#night`) has no link there.
- The booking form sends nothing, and the next free table line is static text, not live availability.
- Where the motion runs, words the ember effect has not burnt yet are pale ash grey (about 1.4:1 on their ground): a guest quote or the banchan statement read low on the screen looks faint until it scrolls up.
- The night grid and the history track hold on stages at least 560 px tall: on a landscape phone or a short window they crop at the bottom. On phones the night captions wrap to two lines and cover part of each small photo.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll scenes do not run and the wheel scrolls natively: words stay ink, the night grid and the four years sit as plain grids, the guide shows its first step lit, the grill index stays ink with its red mark on the first group and the most booked card is red with every box checked. The opening's lift-in still plays in Firefox, not with reduced motion.
- The Hangul names bring many Korean font slices into the font CSS (`styles/fonts.css`); only the slices the page uses download.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Hwaro left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` #0b0b0b, `neutral` #f1f1f1, `charcoal` #1a1a1a, `tertiary` #f2364b, `secondary` #626262, `caption-on-dark` #9c9c9c. Fonts: `font-asta-sans`, `font-playwrite-us-trad`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Grill.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn__plus`, `.m-btn-2__plus`, `.m-btn__heat`, `.m-btn-2__heat`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-tag`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
