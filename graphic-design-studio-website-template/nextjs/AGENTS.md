# AGENTS.md: Misprint, graphic design studio website (Next.js)

One-page website for a graphic design studio with its own risograph print room. Next.js App Router, TypeScript, static export (`npm run build` writes `out/`). The pure HTML and CSS version of the same page is the reference for how it must look and behave.

## Files
- `app/layout.tsx`, `app/page.tsx`: metadata, fonts, section order.
- `components/sections/*.tsx`: the markup, one server component per section.
- `components/ui/NavBar.tsx`, `components/ui/ContactForm.tsx`: the only client components (menu and scroll hide; form).
- `styles/`, `app/globals.css`: CSS in the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `lib/motion/kit.js`, `lib/motion/scenes.js`, `components/Motion.tsx`: scroll motion, started after hydration.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and other `data-8b-*` attribute: the CSS and the motion kit read them. The kit edits those elements itself (`is-in`, split spans, `--i`), so never render them from state that changes their text or class.
- Selectors the scripts use: `.nav__menu`, `.nav__close`, `#nav-overlay`, `.contact__form`, `.contact__status` with `data-sent` (the thank-you line); scenes: `.opening__stage`, `.opening__face` with `data-focus`, `.work__track`, `.work__pin`, `.work__item`, `.process__list`, `.process__step`, `.studio__table`, `.studio__proof`.
- `style="--len:N"` is the character count of that display line, spaces included: `oops` 4, `identities` 10, `posters` 7, `books` 5, `packaging` 9, `signage` 7, `hello@misprint.example` 22, `misprint` 8.
- The giant words are SVG text with eight stacked `<use>` copies for the depth. Change the word in the text element, keep the eight copies and set `--len`. The opening scene measures the counter of the letter at `data-focus` (counted from 0), so a new word needs a round letter at that index, or a new `data-focus`.
- Colours and fonts are variables in the tokens file: paper `--color-1` #f2d27c, first ink `--color-2` #17423a (all text, rules, primary buttons, menu overlay), second ink `--color-3` #5b9a7e, deeper paper `--color-4` #ebc568. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full. Keep the "Design: 8B" footer link unless the owner asks to remove it.

## Replace
- `data-8b-placeholder` values (og image, favicon, email, phone, form): real value in, attribute out; no value, remove the row.
- Start a project buttons (nav bar, opening, phone menu), See the work, Ask for the archive, Book a slot, Write to us, How we print: all point at in-page anchors now; ask the owner for real targets (booking, portfolio, archive PDF, mailto, careers page) or keep the anchors.
- The form in `components/ui/ContactForm.tsx` sends nothing: its `onSubmit` checks validity, shows the thank-you line and resets. Connect Formspree or another service there (POST `new FormData(form)` before the reset), or delete the form.
- The name Misprint, the favicon (`app/icon.svg`), the title, meta description and og tags in `app/layout.tsx`.
- The twelve stock photos (opening 1, work 5, method 1, print room 1, studio 4): file, `alt`, `width` and `height`, and `CREDITS.md`.

## Ask the owner for
All demo text, never to be invented:
- Studio: Rotterdam, since 2014, seven people (four shown), a bookbinder among them.
- Work shown: Low Tide Jazz, Harbour Bakery, Atlas of Small Rivers, vintage row, coastline cards, years 2023 to 2025, "book, 240 pages", "forty more jobs".
- Process and timing: two inks, one paper; eight to twelve weeks for an identity; posters around a week; identities around two months.
- Pricing terms: a fixed quote on one page after the first conversation.
- Print room rates: A4 one ink 40 euro, A3 one ink 65, each extra ink 15, paper from 0.20 a sheet, an hour with a printer 35, up to 100 sheets per run.
- Print room rules and hours: Tuesday to Saturday, ten to six; PDF files, one layer per ink; two drums booked by the hour.
- Team names and roles (portraits are stock photos of real people, the alt texts name them), the junior designer vacancy.
- Clients and quotes: Mara Lind, Sem Achterberg, Noor Haddad, and the quotes.
- Service promises: replies within two working days, clients abroad by video and post, posters missing from bus shelters within a week.
- Address Example Street 1, phone +31 10 000 0000, email hello@misprint.example, and the footer lines "© 2025 Misprint" and "Printed two inks at a time".

## Known limits
- Without scroll-driven animation support (Firefox today) or with reduced motion the page stays in its static layout: two plain screens in the opening, no photo inside the giant word, an ordinary sideways strip for the work row, native scrolling. The headline intro and the looping marks are CSS keyframes that play whenever reduced motion is off. The nav bar still hides on scroll.
- Without JavaScript the phone menu and the form do not work. The FAQ opens without JavaScript.
- The giant second-ink type is decorative and lower in contrast: no small text on it.
- The pinned work row lasts as long as the track overflows the screen width, so it is shorter in pixels on a phone.

## Check
`npm run build`; 375 and 1440 px, reduced motion on, a browser without scroll-driven animations, clean console; `data-8b-placeholder` and Misprint left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f2d27c, `primary` #17423a, `secondary` #5b9a7e, `surface` #ebc568. Fonts: `font-schibsted-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`;
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
