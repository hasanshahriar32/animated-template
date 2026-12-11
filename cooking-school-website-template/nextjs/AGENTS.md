# AGENTS.md: cooking school website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a cookery school that sells places on classes and private kitchen hire. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `lib/motion/scenes.js` and `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `data-open` and `data-hidden` on `#navigation`, `.nav__menu`, `.m-btn-2__label`, `.nav__links`, `data-close`
  - `components/ui/FooterNews.tsx`: `.footer__form`, `.footer__status`, `data-done`
  - scene scripts in `lib/motion/scenes.js`: `.courses__row` `.courses__code` (courses), `.notebook__pin` `.notebook__track` `.notebook__img` `.notebook__figure` (notebook)
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `The Catalogue` is 13, `Who Teaches` is 11, `Autumn Term` is 11, `Find Us` is 7, `Grist` is 5.
- The four display headings (The Catalogue, Who Teaches, Autumn Term, Find Us) are justified lines whose style carries --len; the spread effect splits them into words at run time. Update --len to the length of your heading.
- The footer wordmark "Grist" and the year are laid out with --len:5 and four digit spans placed at fixed fractions of the width: keep four digits, and set --len to the length of your name.
- The sticky photo frame in the catalogue has one photo per row in the same order (seven rows, seven photos), paired by CSS :nth-of-type rules that are written for seven; add or remove a row and its photo together, and add or drop the matching rules. Without the motion the frame shows the last photo.
- Teacher portraits sit inside the sentence as small windows; each name needs its own span with a photo, because each name runs on its own scroll timeline.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, header bar, text and outlined buttons on the cobalt and brown grounds), `--color-2` #472600 (text, solid buttons, footer ground, the phone menu overlay and the hover fill of outlined buttons), `--color-3` #d4d1c8 (header bar's bottom line, empty photo frames, footer text and its top rule), `--color-4` #858276 (hairlines between catalogue rows, timetable rows, questions and contact rows; teacher names before they are read), `--color-5` #36619c (first screen ground, button hover fill, the lit course code, the block behind the house photo and the favicon); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a class button in the top bar and in the first screen: now #term, the timetable; owner's target: your booking system or a course page, or keep it on the timetable.
- See the catalogue button in the first screen: now #courses; owner's target: keep it, or link a PDF catalogue.
- Book links in the seven catalogue rows: now #term; owner's target: the booking link for each course (Eventbrite, Stripe, your booking system).
- Ask for a place button, seven Book links and the Waiting list link in the timetable: now #contact; owner's target: a booking link per date and a waiting list form, or keep them on the contact section.
- The two photo links in the doors section: now #term (public classes) and #contact (private hire); owner's target: your class listing and your private hire enquiry page.
- Read the note links in the notebook: now #notebook, the same section; owner's target: the page of each note, or remove the links.
- Instagram and YouTube links in the footer (`components/sections/Footer.tsx`): now the home pages of instagram.com and youtube.com; owner's target: your own profile and channel.
- Privacy and Terms of booking links in the footer: now #footer; owner's target: your policy pages.
- The timetable email form (`components/ui/FooterNews.tsx`, field `email`) sends nothing: its submit handler shows a thank-you line and clears the field. Post `new FormData(form)` to the owner's mailing-list endpoint (Mailchimp, Buttondown, Formspree) in that handler, or delete the form.
- The name Grist (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (23, Unsplash: opening 4, school 1, courses 7, doors 2, teachers 4, notebook 4, house 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- The founding year 1924, the founder's name and the history (opening, school, footer year)
- Course list with codes, kitchens, lengths and prices: £85 to £165 (catalogue)
- Timetable dates, times, teachers and places left (term)
- Teacher names and one-line backgrounds (teachers, term)
- Class size of eight, hours Tuesday to Saturday and the term dates October to December 2026 (doors, term, contact)
- Booking rules: a place held for two days, moving a place seven days before, passing it to a friend (term, FAQ)
- Diet, allergy and nut claims for the Pastry Room (FAQ)
- Gift voucher offer and how they are issued (FAQ)
- Shop hours, discount of a tenth and the stock sold (house, contact)
- Private hire: table size of twenty-two and the reply within two working days (contact)
- Address, phones and emails of the school, the shop and private hire (contact)
- Notebook posts: dates, titles and recipes (notebook)
- Social profiles and legal pages in the footer (footer)

## Known limits
- Without CSS scroll-driven animation support (Firefox today) and with reduced motion, nothing animates and smooth wheel scrolling is off: the opening shows at once, headings sit justified, rules are drawn, the catalogue frame shows its last photo for every row, the teacher windows are open and the notebook is a strip you scroll sideways. The header bar still hides on scroll down.
- The notebook holds the screen while its track slides, about 1,150 px of extra scroll on a 375 px phone, and its Read the note links only jump back to the notebook until you set them.
- The timetable is a six-column table that restacks each row into a small block below 760 px; check both widths if you add a column.
- The Book links, the footer form and the policy links point to the page itself until you set them.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Grist left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #472600, `neutral` #d4d1c8, `taupe` #858276, `secondary` #36619c. Fonts: `font-kalnia`, `font-hedvig-letters-serif`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
