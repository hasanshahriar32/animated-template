# AGENTS.md: modeling agency website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). It is the Next.js version of the pure HTML and CSS version of the Spotted template. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; the counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, line and letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not render those elements from state that changes their text or className.
- The interactive parts: `components/ui/SiteNav.tsx` (`.nv-menu`, `.nv-close`, `#nv-overlay`, the `is-open` and `is-hidden` classes) and `components/ui/ContactForm.tsx` (`.ct-status`, `data-sent`, `data-missing`).
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - board: `.bd-names` `.bd-item` `.bd-photo`
  - develop: `.dv-sheet` `.dv-frame`
  - shows: `.sh-pin` `.sh-view` `.sh-track` `.m-card`
  - network: `.nw-row` `.nw-city` `.nw-tag`
- `style={{ '--len': 11 }}` = characters in that display line, spaces included: `SpottedMGMT` is 11.
- The board pairs the nth name with the nth portrait: the scene reads both lists, so keep them in the same order and length when you add or remove a face.
- The method CSS places exactly four steps along the line and the develop sheet is a three by three grid of nine frames; the frame 07 mark is an SVG inside the seventh frame and the note names it, so move both together. The contact flag wave has one timing rule per square, written for its 45 squares in fifteen columns (`CELLS` in `components/sections/Contact.tsx`).
- The footer wordmark size comes from `--len`: update it when you rename. The wordmark also appears in the nav and the phone overlay (`components/ui/SiteNav.tsx`).
- The yellow glow behind the open-call photo, the checker flag, the spots and the diagonal line are CSS and SVG, not images: recolour them through the colour variables in `styles/`.
- Colours and fonts are variables in the tokens CSS: `--color-1` #ebebeb (page ground, board, found-places, shows, questions and contact sections), `--color-2` #121212 (text, buttons, the black open-call screen, contact-sheet section, cities section, phone menu and footer), `--color-3` #f6cc48 (the accent: dots, halo, yellow buttons, city tags, checker flag and the whole promise panel), `--color-4` #ffffff (nav panel, method ground, contact sheet, form panel and button text), `--color-5` #575757 (paragraphs beside headings, meta lines, form status line), `--color-6` #fae49c (the paler squares of the checker flag), `--color-7` #a6a6a6 (muted text and hairlines on black), `--color-8` #d6d6d6 (fill behind the images). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image` in `app/layout.tsx`, set `twitter:card` to `summary`).
- Book a Thursday slot button in the open-call screen: now `#contact`; the owner's booking page for open-call slots, or keep `#contact` once the form is connected.
- Apply to join the board link in the board section: now `#contact`; the owner's application page, or keep `#contact`.
- YouTube, TikTok and Instagram pills (`components/ui/SiteNav.tsx` and `components/sections/SiteFooter.tsx`): now the home pages of the three sites; the owner's own profile addresses, or remove the pills not used.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `age`, `city`, `email`, `photos`, `guardian`) sends nothing: `submit()` checks that name, age and email are filled in, shows a thank-you line and clears the form. Connect the owner's service there (post `new FormData(form)` to Formspree or your own endpoint, or a route handler on a server build), or delete the form and keep the phone and email.
- The name Spotted (any letter case); the favicon `app/icon.svg`; title, description and Open Graph tags in `app/layout.tsx`.
- Photos (25, Unsplash: opening 1, board 6, spotted 4, develop 9, shows 5): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and company: "London, since 2016" and "Spotted Management Ltd. Registered in England" (footer).
- Open call: Thursdays, 2 to 6 pm, no appointment needed, a parent if under 18; about twenty minutes (opening, contact, faq).
- Address, phone and email: Studio 4 address, phone and scouting email (opening, contact, footer); all are placeholders.
- Zero fees and commission: "nothing to pay at any point", "a commission on bookings, and nothing before them", free coaching (method, promise).
- The crossed-out charges: portfolio shoot £450, registration fee £120, website listing £25 a month, a compulsory posing course (promise).
- Timing promises: about two months to a first booking, six weeks of development, a reply within ten working days (method, faq, contact).
- Age and height rules: people from 14 upwards, height mattering for runway only (faq); the form's age field has min 14 and max 99, which are not enforced (the form uses `noValidate` and only checks that it is filled).
- The six people on the board with heights, towns and where they were spotted (board); the four stories of Rae, Maren, Noor and Kai (spotted); all are invented.
- Show and campaign claims: Maren's London debut, Kai in Milan, Noor closing a Paris show three months after the bus stop, an outerwear campaign, Joy's beauty story (shows, spotted).
- Frame 07 note: Ines's first test and a Paris lookbook booking three weeks later; the test-shoot names Hana, Ama, Luc, Ines and Vera (develop).
- The partner network: five cities with the work type and the year each partnership began, 2019 to 2025 (network).
- Studio services: a free half-day test with a photographer, a booker on set for the first job, and the claim that the agency sends new faces to clients who book them (method, develop).
- Mother agency terms: "We stay your mother agency" and placement abroad only when the person is ready (network, faq).
- Photos: the portraits are stock photos; their alt texts and captions name the invented people (board, spotted, develop, shows).

## Known limits
- The phone menu needs JavaScript (it is a React component), so without it the phone nav links are not reachable; the footer repeats About, Our faces, Shows, Questions, Apply, the contacts and the social pills.
- The application form has no backend and does not send anything until you connect one.
- Without CSS scroll-driven animation support (Firefox today) every section shows its finished layout with ordinary scrolling; the opening's load-in still plays, without the glow's breathing loop. With reduced motion on, the load-in stops too; the nav still hides on scroll down.
- Counts are fixed in CSS: four method steps, nine test frames, five show cards (the third and fifth are wider) and 45 flag squares; an extra item sits outside the motion or the layout unless its rules are added.
- The board and test-shoot stages stick to the screen and the shows track holds while it runs sideways: on short screens the sticky frames leave little room, check them at 375 px and on a laptop.
- Fonts load from Google Fonts and photos from Unsplash, so a first visit needs a network connection.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Spotted left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #ebebeb, `primary` or `on-surface` #121212, `tertiary` #f6cc48, `surface` #ffffff, `secondary` #575757, `accent-yellow-pale` #fae49c, `caption-on-dark` #a6a6a6, `photo-placeholder` #d6d6d6. Fonts: `font-pliant`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/ui/ContactForm.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`, `.m-btn-2__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-badge-3`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
