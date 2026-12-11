# AGENTS.md: nonprofit website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a volunteering network, charity or community group that lists open volunteer hours, takes sign-ups and asks for donations. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-fixed`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; the counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.saturday__track` `.saturday__row` (saturday), `.streets__names` `.street` (streets).
- Selectors the interactive parts use: `.nav__menu` `.menu__close` `#menu` (`components/sections/Nav.tsx`), `data-give-form` `data-give-message` (`components/ui/GiveForm.tsx`), `data-signup-form` `data-signup-message` (`components/ui/SignupForm.tsx`).
- `style={{ '--len': '10' }}` = characters in that display line, spaces included: `Spare Hour` is 10. The footer wordmark gets its size from it: update it when the name changes.
- The drawer is built for six folders: each has its own scroll keyframes, picked by its cause class (folder--food, --reading, --river, --repairs, --company, --gardens), and the scroll run is set for five steps (`--drawer-steps: 5`, about 64% of a screen each). To add, remove or reorder folders, write matching keyframes and update `--drawer-steps`. The streets script reads the neighbourhood names, so their number is free; the causes row has six cards in a stepped profile that CSS sets by position.
- The folder tabs, the colour fields and the highlighter strokes are CSS: recolour them through the colour variables in `styles/tokens.css` (each cause has its own colour variable).
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, step cards, input fields, text on the dark sections), `--color-2` #121212 (text, buttons, the Saturday section and footer grounds), `--color-3` #f3c03e (yellow: opening and giving grounds, Repairs colour, button hover fill, highlighter stroke), `--color-4` #5c5c5c (lead paragraphs, answers, secondary text), `--color-5` #e4e4e4 (hairlines, the nav bar's shadow line, quotation marks), `--color-6` #ff6a21 (orange: Food), `--color-7` #187a44 (green: Gardens), `--color-8` #3a96e0 (blue: Reading), `--color-9` #a6dcb4 (pale green: Company, the sign-up thank-you note, the groups photo ground), `--color-10` #0d5c4c (deep teal: River, the neighbourhoods section ground). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- See this week's hours button on the first screen, and the Open hours link in the nav and the footer: now `#hours`; owner's target: keep it, or the live opportunities page.
- See all 214 hours button and every Book this hour link on the six folders: now `#contact`; owner's target: the booking page for that hour (one link per folder) and the full opportunities list.
- Sign up buttons in the nav and the phone menu: now `#contact`; owner's target: the volunteer sign-up page.
- Post an hour button in the groups section: now `mailto:groups@sparehour.example`; owner's target: a form or page for groups to post an hour.
- Give now button: nothing is sent, it shows a preview message. The form (`components/ui/GiveForm.tsx`, fields `amount`, `monthly`) takes no payment and does not validate: point it at the owner's donation page or payment link, passing the amount and the monthly choice, or delete the form.
- The search and gift icon buttons in the nav: now `#hours` and `#give`; keep them or point them at the owner's pages.
- The sign-up form (`components/ui/SignupForm.tsx`, fields `name`, `email`, `neighbourhood`, `free`) sends nothing: on a valid submit it shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Spare Hour (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (24, Unsplash: causes 6, saturday 6, voices 3, for-groups 1, give 3, contact 5): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Organisation: Spare Hour, a volunteering network in Glasgow described as "a Scottish charitable incorporated organisation" with a charity number, and its footer address (title, description, footer).
- Network size: 214 open hours across 38 groups this week, thirty neighbourhoods with hour counts such as "12 h".
- The six folders: neighbourhood, cause, title, day and time, length and places left for each; all invented.
- Volunteer rules: no rota or minimum term, group leads text the door code, a third of volunteers give an hour a month or less, age 16 on their own or 12 with an adult, reading in schools for over-18s only.
- Background checks: a PVG check only for hours with children or vulnerable adults, arranged and paid for by the network, about two weeks.
- Team volunteering: teams of up to twelve, write a month ahead.
- The Saturday story: the Govan larder, eight neighbours, two and a half hours, 140 bags, eleven crates, times from 09:40 to 12:10, Margaret holding the keys.
- Quotes and names: Grace O. (since 2023), Priya K. and Callum R., with their causes and neighbourhoods; the portraits are stock photos of real people.
- Group offer: free for every group, three named contacts (Morag, Dev, Shona).
- Money: £180,000 a year, about £4 for every hour given, 82p of every pound spent on matching, checks and supplies, gift amounts £5, £10, £25, £50 and what each gift buys.
- Sign-up promise: open hours near you sent every Monday, and "within a day" in the thank-you line.
- Drop-in and office: the address, Wednesdays 12:00 to 14:00, phone hours Monday to Friday 9:30 to 17:00, the placeholder phone 0141 000 0000 and the placeholder emails hello@sparehour.example and groups@sparehour.example.
- Charity registration number SC000000 and "© 2026 Spare Hour" (footer).

## Known limits
- Without JavaScript the phone menu cannot open, and the donation and sign-up forms reload the page with the answers in the address bar and send nothing; the folders show as a grid and the questions still open.
- The six questions are native details elements and open without JavaScript.
- The drawer section holds the page for about three screens of scrolling (about 64% of a screen per folder after the first), which can feel long on short phone screens.
- The handwriting face for signatures is a third font family used only there, and the small colour pills over the neighbourhood names need a contrast check if you change the colours.
- Without CSS scroll-driven animation support (Firefox today), without JavaScript or with reduced motion, the opening load-in, the scroll scenes, the entrances and the smooth wheel are off: the folders and the Saturday frames show as grids, every neighbourhood name shows its pill and the gift and portrait cards stand in place. The nav behaviour and hover effects keep running.
- The motion CSS fixes four counts (marked `data-8b-fixed`): three step cards in the opening, six folders in the drawer, three gift cards and five sign-up photo cards, each placed or timed by its position. Other counts need the matching CSS rules.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Spare Hour left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `on-primary` or `surface` #ffffff, `primary` or `on-surface` #121212, `accent-yellow` #f3c03e, `caption` #5c5c5c, `hairline` #e4e4e4, `cause-food` #ff6a21, `cause-gardens` #187a44, `cause-reading` #3a96e0, `cause-company` #a6dcb4, `cause-river` #0d5c4c. Fonts: `font-host-grotesk`, `font-playwrite-us-trad`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Groups.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-3`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn-3__label`, `.m-btn__icon`, `.m-btn-3__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
