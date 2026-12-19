# AGENTS.md: library website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. There is no section script: the menu is a native `popover`, the questions are `details`, and the only script is `lib/motion/runtime.js`.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part` and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`, `data-8b-box`): the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts the motion runtime once, after hydration). Motion runs only with scripting, no reduced motion and support for scroll-driven animation; the script checks the same.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Alder` is 5, `Join in` is 7, `Ask us anything` is 15, `Read closer` is 11. Update it whenever you change a word. The wordmark, Join in and Ask us anything are `aria-hidden`; Read closer is read aloud.
- Counts the motion reads: the room collage (5 items), the three object columns, the three membership cards, the four help items with their four photos, the branch rows and the six staff picks are numbered by CSS `sibling-index()`, and the scenes select columns, cards and photos by `nth-of-type`. Keep these counts in step, or edit the scene CSS with them.
- The cards in the membership section and the rooms in the collage carry inline custom properties for their start angle and offset. The staff picks track needs `data-8b-box="picks-track@section"`, and the rooms collage needs `data-8b-box` on the collage and on each room: the scene scripts measure them.
- The red signal colour, the dots, the rules and the date numerals are CSS, not images: recolour them through the colour variables in the tokens file. Colours: ground #e1e1e1, text and dark grounds #191919, raised tiles #eeeeee, signal red #dd312e, secondary text #5e5e5e, text on dark #a3a3a3, small red text #b8261f, hairlines #9c9c9c. Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the copyright notice of the MIT license, and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row.
- Get a library card (opening) and Join online (membership): now `#join` and `#visit`; the owner's online card sign-up page. Reserve with your card (Library of Things): now `#join`; your catalogue or reservation page.
- Book a room (rooms) and Book a session (help): now `#visit`; your room and desk booking page or an appointment form. Reserve a seat and Book a repair slot (events): now `#visit`; your event booking page. Story hours near you: now `#branches`; your children's events page, or keep the anchor.
- Accessibility and Privacy links in the footer: now `#visit`; your accessibility statement and privacy policy.
- The question form (`components/sections/Visit.tsx`, fields `name`, `email`, `question`, `consent`) and the newsletter form (`components/sections/Footer.tsx`, field `email`) have `action="#"` and send nothing, and show no thank-you or error line. Move the form into a client component in `components/ui/`, post `new FormData(form)` to the owner's service (Formspree, a helpdesk or a newsletter service) and show the status line, or delete the form.
- The name Alder City Library (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (28, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Network size: "Nine buildings", "nine branches", "eight neighbourhood branches", and the branch table with nine named branches and streets.
- Opening hours: Central open Monday to Friday 9:00 to 21:00, Saturday 10:00 to 18:00, Sunday 12:00 to 17:00; the hours of the other eight branches; the status line "Central is open today" in the bar.
- Address and contacts: "1 Example Square, Cardwell CW1 0ZZ", the phone and the email.
- Lending: "1,400 objects", loan periods per object, "34 shapes" of cake tin, "up to thirty things at once", books for four weeks, renewals "up to five times", "No late fees".
- Membership rules: free for anyone who "lives, works or studies in the city", children's cards from birth, temporary cards for visitors, proof of address, a four-digit PIN.
- Rooms: "Five floors", "240 seats under the skylight", "six group rooms", desks bookable "two weeks ahead" for "up to four hours a day".
- Events: Late Reading, Repair Café ("2,300 things" kept out of the bin), Story Hour ("every Sunday since 1998"), the featured "Quiet Mornings" event and the dates "13 to 19 Oct".
- Services and policy: research sessions, home delivery, the e-book limit and app, donations, book sales; "We stopped charging late fees in 2019", lost items "replaced at cost", return boxes "open all night", the letter "on the first Monday".
- Staff: Maya, Tomas, Ruth, Dev, Ana and Sam with their posts, and the six books with authors and reasons. Branch notes for each branch.
- Footer: who runs and funds the library, "© 2026 Alder City Library": put in your legal name and year.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the staff picks wrap onto two rows of three (three rows of two on phones), the membership cards sit in a row and the help frame shows only its fourth photo.
- Without JavaScript the bar does not hide on scroll and gets no tile. The menu, the questions and the anchor links still work through a popover, details elements and plain links, but a menu link scrolls the page behind the full-screen menu, which stays open until Close or Esc.
- Both forms do nothing yet: no handler, no thank-you or error line.
- On phones the branch table shrinks to about 12px text with no wrapping so that four columns fit; long branch names or extra columns need a card layout.
- The giant decorative words are lower contrast on purpose and hidden from screen readers (except Read closer); the held stages (opening, membership, staff picks) are tall, so short laptop screens scroll further through them.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Alder City Library left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #e1e1e1, `primary` or `on-surface` #191919, `surface-raised` #eeeeee, `tertiary` or `accent-red` #dd312e, `secondary` #5e5e5e, `caption-on-dark` #a3a3a3, `text-red` #b8261f, `mark-grey` #9c9c9c. Fonts: `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Ask.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__arrow`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
