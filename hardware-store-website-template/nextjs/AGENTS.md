# AGENTS.md: hardware store website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template is a separate project; edit this one or that one, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-ground`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, word spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the code uses:
  - `components/sections/Navigation.tsx`: `.nav__menu`, `.menu__close`, `#menu`, `data-ground` (the bar turns light over any `data-ground="dark"` section)
  - `components/ui/OpeningStage.tsx`: `.opening__stage` (the `is-paused` class stops the tiles off screen)
  - `components/ui/VisitForm.tsx`: `.visit__form`, `.visit__fields`, `.visit__done`
  - `lib/motion/scenes.js`: `.classes__deck` (classes)
- `style={{ '--len': 8 }}` on a display line = characters in it, spaces included: `Sixpenny` is 8. The footer wordmark is sized the same way; set it to the length of the new name.
- The opening's 26 tiles are positioned by custom properties on each tile (`--x`, `--y`, `--w`, `--h`, `--delay`, `--phase`) and fly along a CSS keyframe; to add or remove tiles, copy a tile and give it its own position and a different delay.
- The departments section is built for exactly five panels: the CSS sets `--departments-count: 5` on `#departments` for the held height and has separate rules for the first and last panel. To add or remove a panel, change that number too, and keep the markup of a panel (photo, copy, aisle label).
- Each hire row has a front face (the weekend price) and a back face (the price to buy new); the scroll animation turns the tag from the back to the front, so keep both faces in every row.
- The classes scene measures each card's distance from the centre of the row, so the number of cards can change.
- Colours and fonts are variables in `styles/tokens.css`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Find your aisle button in the first screen: now `#departments`; the owner's target: keep it, or point it to the online catalogue or shop.
- Open today 8-6 link in the first screen and Open 7 days in the header: now `#visit`; keep them on the opening hours and update the hours text.
- See fixings, See tools, See paint, See garden and See keys links on the department panels: now `#aisles`, `#hire`, `#counter`, `#aisles` and `#counter`; the owner's target: the matching category page of the online shop, if there is one.
- Read the guide, Read the list, Work it out, See the list and Check yours links on the department panels: now `#faq`; the owner's target: a guide or blog page for each topic, or keep them on the questions.
- Call the counter, Book by phone and Reserve by phone links: now a `tel:` link to the counter phone; the owner's target: the phone, or a booking page for the classes and hire.
- What the counter does and Come and say hello links: now `#counter` and `#visit`; keep them.
- The newsletter form (`components/ui/VisitForm.tsx`, field `email`) checks the email and swaps the form for a thank-you line; nothing is sent (the form has `action="#visit"`). Post `new FormData(form)` to the owner's service (Mailchimp, Buttondown, Formspree) in `submit()` before `setDone(true)`, or delete the form.
- The name Sixpenny Hardware (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (47, Unsplash: opening 19, departments 5, counter 2, aisles 6, brought 6, owner 2, classes 4, hire 1, visit 1, faq 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Shop history and size: "since 1968", "Third owner ... since 2004", the story of the name and the Ashworths, "1,240 lines in stock" and the other aisle counts (opening, owner, aisles).
- Owner name, role and quote: Len Hollis (owner).
- Services, prices and times: keys from £4.50 in about 3 minutes, paint from £14 a litre, timber 50p a cut, sharpening from £5, rewiring from £18 (counter).
- Opening hours: Monday to Friday 8:00 to 18:00, Saturday 8:00 to 17:00, Sunday 10:00 to 16:00, "Open today 8-6" and "Open 7 days" (opening, navigation, visit, footer).
- Class programme: titles, four Saturday dates, times, prices of £15, £15, £20 and £18, places left, "eight people" and the rule for under-16s (classes).
- Tool hire terms: six tools with deposits, weekend prices and new prices; collect Friday from three, return by ten on Monday, a deposit and photo ID (hire, faq).
- Delivery and returns: "Within three miles on Tuesdays and Fridays", £5 and free over £60, returns "within 30 days, with the receipt" (faq).
- Key and paint claims: "most house, shed and padlock keys while you wait", security and car keys "three to five days", a scanner that matches paint in about ten minutes (faq).
- Ordering promise: "we can usually have it here by Thursday" (aisles).
- Parts brought in: the six cases with prices of £3.40 and £6.80 and a six-minute key cut (brought).
- Location notes: loading bays, the 14 and 22 buses, the district name Northfield (visit, footer).
- Newsletter promise: "One email a month" and "first Saturday of the month" (visit).

## Known limits
- Without JavaScript the menu button cannot open the menu; the section links in the header stay reachable on wide screens.
- The departments section holds the screen for about four screens of scrolling (one per panel after the first), which is long on a short screen.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll motion and the smooth wheel are off: every section shows its finished layout, the departments stack as five screens and the hire tags show the weekend price. The tile loop and the opening load-in still play in Firefox and stop with reduced motion; the bar still hides on scroll down in both.
- The opening's tiles are small photos on a pale ground; they are decorative, so their alt text is empty.
- The class dates (18 October onwards) are written into the text and go stale; update them with the year before using the template.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Sixpenny Hardware left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f1eee9, `primary` #211d1e, `surface` #ffffff, `accent-yellow` #e4e17a, `forest` #0e2c29, `tone-orange` #ef6a44, `tone-sage` #b8cda1, `tone-sand` #ceb58c, `tone-blue` #93abc9, `caption` #66605b, `stone` #e5e1d9. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Departments.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__dot`, `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge` (inside: `.m-badge__chip`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
