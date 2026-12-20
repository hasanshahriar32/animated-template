# AGENTS.md: tutor website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a one-to-one tutoring service: tutors, matching, lessons, prices and a call-back form. The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no client components of our own: the phone menu is a native `popover`, the questions are native `details`, and the only script is `lib/motion/runtime.js`, started by `components/Motion.tsx`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion runtime read them. Items ordered by `--i` follow their group.
- `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Scroll motion runs only where the browser has CSS scroll-driven animations and the visitor has not asked for reduced motion (the CSS and the runtime check the same).
- The motion runtime edits the DOM: `is-in` classes on revealed elements, a repeated copy of the photo row, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The matching board is built for its counts: twenty-three disc cells, one of them hidden as the place the chosen tutor's disc leaves from, two discs with initials, and four steps. The scroll motion times its changes for four steps and measures the hidden cell and the slot with the script, so change the counts only together with `styles/scenes/matching.css` and `lib/motion/runtime.js`.
- Each price card has a hidden back face with its own copy of the level name and ages (`components/sections/Prices.tsx`). Change a level name or age in both the card and its back face.
- The photo row on the first screen (`components/sections/Opening.tsx`) is repeated once by the runtime to make the loop, and the copy is hidden from screen readers. Edit the eight photos in the markup, not the copy.
- The mark (two overlapping discs) and the dotted page ground are drawn in CSS from the colour variables, not images: recolour them through the variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page and card ground, focused fields, text on dark surfaces), `--color-2` #0a0a0c (text, the identity card, the dark second screen, primary buttons, the chosen tutor's disc), `--color-3` #f4f4f5 (trays, price cards, badges, pills and icon buttons), `--color-4` #52525b (secondary text on light grounds), `--color-5` #e4e4e7 (hairlines, borders, dotted rules and the grey tutor discs once they shrink), `--color-6` #2a2a2e (raised fills on the dark card), `--color-7` #a1a1aa (secondary text on dark surfaces, the second disc of the mark, tutor discs before they shrink), `--color-8` #22c55e (the status dot beside the places left, the only saturated colour), `--color-9` #fafafa (the bands between sections and the ground of form fields). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata in `app/layout.tsx`, the copyright notice in LICENSE, and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (social, email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `openGraph.images`, set `twitter.card` to `summary`).
- Book a free call buttons in the menu panel (`Nav.tsx`) and on the first screen (`Opening.tsx`): now `#contact`; the owner's booking page, or keep `#contact` once the form is connected.
- Easter revision clinics pill on the first screen: now `#prices`; a page or section about the holiday clinics.
- Ask who is free this term link under the tutors (`Tutors.tsx`): now `#contact`; the availability page or keep `#contact`.
- Book a taster lesson button (`Lessons.tsx`) and the Book a call buttons on the four price cards (`Prices.tsx`): now `#contact`; the booking page or keep `#contact`.
- Email us button (`Faq.tsx`): now `mailto:hello@tandem.example`; the real support address or a contact page.
- WhatsApp icon in `Nav.tsx` and WhatsApp link in `Footer.tsx`: now `https://wa.me/441610000000`; the real number in the same wa.me form, or remove both.
- The request a call form (`components/sections/Contact.tsx`, fields `name`, `email`, `phone`, `year`, `subject`, `message`) posts to `#contact` and sends nothing. Point `action` at a form service (Formspree: `https://formspree.io/f/<id>`), or move the form into a client component that posts `new FormData(form)`, or delete it.
- The name Tandem (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (20, Unsplash: navigation 1, opening 10, tutors 4, lessons 1, belief 1, voices 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Team: "Twenty-three tutors", most of them teachers, examiners or researchers, "none takes more than eight students" (tutors, matching legend and board label).
- Prices: from £44 per lesson (Primary & 11+), £52 (GCSE), £60 (A-level) and £72 per session (Admissions); "billed monthly", "no registration fee", "pause any month with a week's notice" (prices, faq, opening badges).
- Availability: "Spring term, 6 places left" and "Easter revision clinics are booking" (opening).
- Lesson format: weekly fifty-five-minute lessons, a twenty-minute first call, a shortlist of three, two free half-hour taster lessons, a rematch "within a week" (opening, matching, lessons, faq).
- Tutors named on the page: Daniel Achterberg, Inès Morel, Margaret Hale, Samir Haddad and Ngozi Okafor (Ms Okafor), with backgrounds such as "thirty-one years" teaching in Withington and marking GCSE papers; the portraits are stock photos of real people and their alt texts name them (opening, tutors, notes).
- Families and results: Theo (Year 11), Ruby, Graham Pike (Didsbury), Hannah Wells (Chorlton, "a 4 in the November mock to a 7"), Arjun Mehta (Year 13, Sale) (opening, voices, tutors).
- Sample note: Theo, Chemistry, Thursday 13 March at 17:00, sent at 18:02, with moles and a 2023 Paper 1 (notes).
- Coverage: home lessons in Manchester, Stockport and Trafford, online elsewhere; "about a third of our students start after the January mocks" (faq, opening).
- Safeguarding: "Every tutor holds an enhanced DBS check", two references and an interview (faq, footer).
- Response times: a coordinator "calls you back within one working day" and replies within one working day (faq, contact).
- Subjects and exam levels in the price badges: Maths, English, Verbal reasoning, Sciences, French, Spanish, Further Maths, Chemistry, Physics, English Literature, UCAT, Oxbridge interview (prices).
- Company and contacts: "Tandem Tutoring Ltd", the address 1 Example Street, Manchester M0 0AA, the phone 0161 000 0000, hello@tandem.example and the WhatsApp number are placeholders (footer, menu panel, opening).
- "© 2026 Tandem. Every tutor holds an enhanced DBS check." (footer).

## Known limits
- The contact form has no script: submitting posts to `#contact` and shows no thank-you line. Connect it to a form service.
- Without the scroll motion (older browsers, reduced motion or JavaScript switched off) the page shows its finished layout: the second screen is a plain card, the matching board shows small dots and the joined pair, the price cards show only their front faces, the step labels in the matching section do not fill as you scroll and the photo row stands still.
- Without JavaScript the phone menu still opens with its button, but it does not close when you tap a link, and the bar does not hide on scroll.
- The four matching steps are each 44 per cent of the screen height tall on wide screens and 46 per cent on phones. On phones the board sticks at the top of the screen and the steps scroll beneath it, so the section runs to about two and a half screens.
- The Matangi font is loaded from Google Fonts. Host the font files yourself if you need a page with no outside requests.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138, Safari 26.2 or Firefox 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Tandem left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0a0a0c, `neutral` #f4f4f5, `secondary` #52525b, `hairline` #e4e4e7, `raised-dark` #2a2a2e, `caption-dark` #a1a1aa, `tertiary` or `status-green` #22c55e, `band` #fafafa. Fonts: `font-matangi`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-iconbtn`, `.m-iconbtn-2`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
