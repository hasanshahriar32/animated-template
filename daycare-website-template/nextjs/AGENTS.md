# AGENTS.md: daycare website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a day nursery that takes children from one to five years old. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The scroll motion is CSS scroll-driven animations plus a small motion kit; there are no animation libraries.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx` (menu, hide on scroll, current link): `.nav__menu` `.menu__close` `.nav__link`
  - `components/ui/VisitForm.tsx`: `.vi-form` `.vi-done`
  - scenes in `lib/motion/scenes.js`: `.mk-table` `.mk-item` (making), `.kt-slab` `.kt-day` `.kt-bowl` (kitchen), `.fe-row` `.fe-plan` (fees)
- `style="--len:N"` = characters in that display line, spaces included: `Mallow House` is 12.
- The rooms rise in height through four nth-child rules in `styles/sections/rooms.css` (76%, 84%, 92%, 100%) and each room has its own ground class (m-surface-6, -4, -3, -5); a fifth room also needs a fifth column in the four-column grid (.rm-list), a fifth height and width rule and a fifth --rm-i delay rule there.
- The settling scene is written for four steps and three portraits: the parent and key person positions are keyframes in `styles/scenes/settling.css`, the lilac step fill is timed for four steps, and the stage lines are SVG elements with their own coordinates. Edit the scene CSS if you change the step count.
- The wordmark uses `--len:12` (the number of characters) to fill the width; update it when you rename the nursery.
- The kitchen scene rolls each `.kt-bowl` using half its width as the radius, and the settling scene moves and scales the `.st-person` wrappers around the round `.st-face` portraits; keep the bowls and portraits square.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f6eada (page ground), `--color-2` #fdf8f1 (cards, form fields and date pills, the floating nav bar, the round icon buttons and the menu links), `--color-3` #4a2a1f (text, focus outlines and the favicon ground), `--color-4` #e2588b (second dot of the logo mark and the wash under the text links), `--color-5` #ae9aea (lilac: the Buds room, the fee tray, the full-screen menu, the footer, the first logo dot, the plus discs in the questions, the settling step fill and the nav link pill), `--color-6` #7a5bd0 (violet: the main buttons and the chosen Saturday pill), `--color-7` #bfe6b0 (mint: the Blooms room, the garden slab, the booking form, the craft photo labels and the nut-free badge), `--color-9` #f6d167 (butter yellow: the Meadow room, the lunch slab, the small badges and the fourth logo dot), `--color-10` #f8c8d9 (pale pink: the Shoots room, the making-table slab and the settling stage), `--color-11` #ffffff (text on violet and pink buttons, the arrow discs and the rings round the bowls and portraits), `--color-12` #c93a72 (deep pink: the Book a visit button in the nav bar and in the menu), `--color-13` #7b5c4f (softer brown for the dish lines, the price units and the contact facts), `--color-14` #a6d996 (light green, only the third logo dot); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata (`app/layout.tsx`) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a visit buttons in the top bar, the menu (`components/ui/NavBar.tsx`) and the rooms intro: now `#visit`; owner's target: your booking page, or keep them pointing to the open-morning form.
- Fees and funded hours link in the rooms intro and the Ask about your hours button in the fees section: now `#fees` and `#visit`; owner's target: keep them, or point the button at your enquiry page.
- The form in `components/ui/VisitForm.tsx` (fields `name`, `email`, `age`, `morning`, `notes`) sends nothing: it checks the fields and shows the thank-you line. Read `submit()` before you connect a service: post `new FormData(form)` to your endpoint (Formspree or similar, or your booking system) there, or delete the form.
- The name Mallow House (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (21, Unsplash: rooms 4, making 6, garden 2, settling 3, kitchen 5, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Ages and rooms: from twelve months to school age, four rooms with age ranges and adult-to-child ratios (1 to 3, 1 to 4, 1 to 6, 1 to 8) (rooms, FAQ). Check ratios against your regulator's rules.
- Staff names: "Jess" (key person), "Rosa" (cook), and the key person for every child (settling, kitchen, FAQ, description).
- Fees: Mornings £44 a session, School day £56 a session, Full day £72 a day, meals, snacks, nappies and trips included (fees).
- Funded hours: "15 and 30 funded hours", from nine months old in the fees note, "every age we care for" in the FAQ and "Funded hours begin" in the Blooms room (3 to 4 years), taken off the bill (fees, FAQ, rooms). Check the eligibility rules of your country.
- Opening: Monday to Friday, 7:30 to 18:00, 51 weeks a year, closed between Christmas and New Year (visit, footer, FAQ).
- The two-week settling plan: days, durations (an hour, twenty minutes) and who stays (settling).
- The week's menu for "the week of 12 October" with five dishes and puddings, and the nut-free kitchen claim (kitchen, FAQ).
- The garden claims: walled garden, out twice a day, the five features (garden).
- Open mornings: Saturday mornings in October from ten till twelve, with the three dates 10, 17 and 24 October (visit); update them.
- Waiting list: "For Buds there often is" (FAQ).
- Reply promise: "within one working day" (visit form and thank-you line).
- Footer: "© 2026 Mallow House Nursery Ltd. Ofsted registered.": put in your legal name and your regulator, or remove the registration claim.

## Known limits
- Without JavaScript the menu button cannot open the overlay and the visit form shows no thank-you line; the FAQ opens natively.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll scenes, the press and swell arrivals and the smooth wheel are off and every section shows its finished layout. The first screen load-in and the icon-button squash still play in Firefox and stop with reduced motion; the bar still hides on scroll down in both.
- The CSS animates fixed counts, each group marked `data-8b-fixed`: four rooms, four settling steps, five lunch days and three fee cards. A different count needs the matching scene CSS changed, or the extra item moves out of step.
- The open-morning dates, the menu week and the funded-hours rules are for one place and one year and will read as out of date if left.
- The squash and roll scenes move many rounded photos at once, which can feel heavy on weak phones.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Mallow House left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f6eada, `surface` #fdf8f1, `on-surface` #4a2a1f, `accent-pink` #e2588b, `secondary` #ae9aea, `primary` #7a5bd0, `mint` #bfe6b0, `butter` #f6d167, `blush` #f8c8d9, `on-primary` #ffffff, `tertiary` #c93a72, `caption` #7b5c4f, `logo-green` #a6d996. Fonts: `font-gabarito`, `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Fees.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`, `.m-btn-2__icon`, `.m-btn-3__icon`);
  - icon buttons: `.m-iconbtn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`, `.m-surface-6`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
