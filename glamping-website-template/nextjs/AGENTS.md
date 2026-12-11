# AGENTS.md: glamping website template (Next.js)

One-page website for a glamping or remote cabin business that rents a handful of stays on a few sites. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The scroll motion is CSS scroll-driven animations plus a small motion kit; there is no animation library.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/sections/Nav.tsx` (menu, hiding bar): `.nav__bar` `.nav__menu` `.nav__overlay` `.nav__close`
  - `components/ui/OpeningSearch.tsx` and `OpeningSection.tsx`: `.op__stage` and the field names `ridge`, `stay`, `nights`
  - `components/ui/ContactForm.tsx`: `.contact__status` `data-sent` `data-missing`, and the ids `#contact-ridge` `#contact-stay` `#contact-nights`
  - scene scripts in `lib/motion/scenes.js`, opening: `.op__fg` `.op__drift` `.op__title` `.op__title-wrap`; ridges: `.ridges__stage`; stays: `.stay` `.stay__card`; night: `.night__ground` `.moment`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Farlight` is 8.
- The heading in the first screen sets behind a cut-out copy of the cabin photo: the polygon points in the opening scene of `lib/motion/scenes.js` (the shape array, fractions of the photo) outline the cabin and the snowfield, and both image copies in `components/sections/Opening.tsx` share the same src and width and height. A new hero photo needs its own points and both copies updated, or the heading sinks behind the wrong silhouette.
- The footer wordmark (`components/sections/Footer.tsx`) is sized from `--len`, the number of characters of the name; set it to the length of the new name.
- The scroll scenes take their colours from the CSS variables in `styles/tokens.css` (the pledge from `--color-5`, `--color-7` and `--color-3`, the contact section from `--color-4`, `--color-8`, `--color-2` and `--color-3`), and the night scene reads the background and text colour of each of the five moments at run time: recolour the page through the variables, not through the scripts.
- The stay finder in the first screen and the booking form share the same options; keep the option lists identical, since `OpeningSearch.tsx` copies the chosen values into the selects `#contact-ridge`, `#contact-stay` and `#contact-nights`, and a value missing from the form's list leaves that select empty.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #eef0f7 (page ground of the first screen, ridges, stays, supper, getting-there, guestbook and questions sections, and the fill of the form fields), `--color-2` #211c55 (body text, filled buttons, the rail icons, step discs, the Firelight moment ground and the text on the rose contact ground), `--color-3` #ffffff (photo frame borders, white cards, the pill buttons, the current rail mark, the hosts section ground and text on dark grounds), `--color-4` #0d0b27 (the second screen, menu panel, pledge and footer grounds, the Starlight moment and the start of the contact ground), `--color-5` #f2783f (the only accent: round button discs, the top of the logo mark, arrow strokes, the open question sign and the pledge lines while they burn), `--color-6` #57547a (lead paragraphs, field labels, captions and secondary card text), `--color-7` #b8c1ee (periwinkle for pledge lines after they switch off, the footer wordmark, the shuttle note band, the status line and muted text on dark grounds), `--color-8` #e7b6cb (dawn rose for the Last light and First light moments, the contact ground and the pink glow over the first photo), `--color-9` #323d80 (the Blue hour moment ground and the base behind the first photo window); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove the row (no image: drop `og:image` in `app/layout.tsx`, set `twitter:card` to `summary`).
- Check dates button in the stay finder of the first screen: now does not search: `OpeningSearch.tsx` copies the chosen ridge, stay and nights into the booking form and scrolls to `#contact`; owner's target: your booking engine or availability page (pass the three choices as parameters), or keep it as a shortcut to the request form.
- Book a stay buttons in the header and the menu (`Nav.tsx`): now `#contact`; owner's target: your booking page URL if you take bookings elsewhere, or keep it on the request form.
- Ask for dates buttons under each of the four stays (`Stays.tsx`): now `#contact`; owner's target: a booking link for that stay, or keep them on the request form.
- Add supper to a stay button in the supper section (`Table.tsx`): now `#contact`; owner's target: your supper add-on or extras page, or keep it on the request form.
- Book a seat button under the route in the getting-there section (`Arrival.tsx`): now `#contact`; owner's target: your shuttle booking page, or keep it on the request form.
- Send request button of the booking form: now `onSubmit` in `components/ui/ContactForm.tsx` checks name and email and shows a thank-you line; nothing is sent (the form has `action="#"`); owner's target: a form service (Formspree, Netlify Forms) or your booking system, or remove the form and keep the phone and email.
- Phone links in the menu, the questions section, the contact section and the footer; email links in the contact section and the footer: now tel: links and mailto: links; owner's target: your own phone and email.
- The form in `OpeningSearch.tsx` (fields `ridge`, `stay`, `nights`) sends nothing; read its `onSubmit` before you connect a service, or delete the form and the component.
- The form in `ContactForm.tsx` (fields `name`, `email`, `ridge`, `stay`, `arrival`, `nights`, `message`) sends nothing; post `new FormData(form)` to the owner's service in `onSubmit` before the thank-you line is set, or delete the form.
- The name Farlight (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (23, Unsplash: opening 6, hosts 4, faq 1, stays 4, ridges 4, night 5, table 3, arrival 1, notes 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Number of stays and layout: "38 stays on four ridges" (opening), "Six to twelve stays a ridge, never more" (ridges, with 12, 8, 10 and 8 stays), "400 metres from the next" (opening).
- Ridge names, places, altitudes and drive times: Snowline 2,450 m, 3 h 40 from Reno; Red Bench 1,900 m, 2 h 50 from St. George; Salt Rim 1,700 m, 3 h from Las Vegas; Juniper Mesa 2,100 m, 1 h 30 from Flagstaff (ridges, getting there).
- Nightly prices: Rim Cabin $310, Glass Dome $260, Shell Pod $240, Canvas Suite $190 (stays); supper box "For two, with the wood $64" (supper); dogs "$30 a night" (FAQ).
- Stay specs: sizes in square metres, sleeps 2 or 4, wood stove, deep bath, telescope, 180 degree window, terrace, two rooms (opening card, stays).
- Operating details: arrival "around four", lamps off "at ten", breakfast "at eight", supper delivered at "6 pm" (one night, supper), "no streetlights for forty miles" (opening).
- Host names and ridges: Mara Quint, Eli Navarro, Walt Brennan, June Okafor, and "Mara answers the phone from eight to eight" (hosts, FAQ, menu).
- Policies: cancellation "up to fourteen days before arrival for a full refund" then one free date move within twelve months; the free night after a cloudy stay, usable "within a year"; "Nothing is charged until you confirm the dates" (FAQ, contact).
- Facilities and rules: wifi only in the gate cabin and a landline, stoves and heating per stay type, children only in the canvas suites at Juniper Mesa, dogs only in the Rim Cabins at Snowline, water from the ridge's own well, four-wheel drive "only from December to March" (FAQ, getting there).
- Shuttle: "leaves the last town at 2 pm on Fridays and Sundays" and the gravel distance "six miles" (getting there).
- Guest notes: six quotes with invented names, ridges and months (notes); never present them as real reviews.
- Dark-sky pledge: five rules and the claim that they are "written into our leases with the land" (pledge).
- Seasonal claims: skis by the door "from December to April" at Snowline, "the darkest sky of the four" at Red Bench, "the mildest winters" at Juniper Mesa (ridges).
- Contact details: phone (menu, questions, contact, footer), email and the office "1 Example Street, Bishop, California" (contact, footer), and the company name in the copyright line "Farlight Camps".

## Known limits
- Without JavaScript the menu button cannot open the panel; the links stay reachable in the footer and the rail. The booking form does nothing useful: it has no sending code, and the stay finder only jumps to the form without carrying the choices.
- The cut-out copy of the cabin photo shows only while scroll motion is on, so in Firefox, with reduced motion or without JavaScript the heading sits plainly over the photo.
- On phones the white "Find Your Own Ridge" card is hidden under 720 px, the section rail only appears from 1024 px, and on phones shorter than 700 px the first-screen paragraph is hidden too.
- The ridges scene is written for four windows (`data-8b-fixed="4"` on the list): the sticky stage is held for a fixed 285vh of scroll, so a fifth ridge needs a longer hold in the ridges scene.
- Without CSS scroll-driven animations (Firefox today) or with reduced motion, the smooth wheel, the entrances and the scroll scenes are off: the ridges stand as four windows in a column, each night moment keeps its own ground, the pledge lines rest in periwinkle, the guest cards sit still over the photo and the contact ground is dawn rose. Firefox still plays the opening load-in, the photo drift and the glow loop.
- The three 46 px round thumbnails in the first screen carry a srcset of 1020 and 1290 px images, and three stay photos repeat their src attribute: trim both when you swap photos.
- The opening stage is sticky for one screen in every browser, so the night screen slides over the first photo; on short or landscape screens of under 560 px the first screen packs its windows tightly.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Farlight left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #eef0f7, `primary` or `on-surface` #211c55, `surface` #ffffff, `night` #0d0b27, `tertiary` #f2783f, `secondary` #57547a, `periwinkle` #b8c1ee, `dawn-rose` #e7b6cb, `indigo` #323d80. Fonts: `font-gabarito`, `font-onest`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Arrival.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__text`, `.m-btn__icon`, `.m-btn-2__label`, `.m-btn-2__text`, `.m-btn-2__arrow`);
  - text links: `.m-link`;
  - form fields: `.m-field`, `.m-field-2` (inside: `.m-field__label`, `.m-field__control`, `.m-field-2__label`, `.m-field-2__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
