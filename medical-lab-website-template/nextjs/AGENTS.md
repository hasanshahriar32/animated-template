# AGENTS.md: medical lab website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. There are no client components: the phone menu is a native `popover`, the questions are native `details`, and the form is a plain HTML form.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-box`, `data-8b-off` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only where the browser supports scroll-driven animations and the visitor has not asked for reduced motion.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children, and the marquee copies. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Panels` is 6, `Process` is 7, `People` is 6, `ferrin` is 6. Change N when you change the word. The marquee rows are copied by the kit from `data-8b-copies="4"`; write the title only once.
- The panels scene lights markers by matching each card's `data-markers` list to a marker's `data-id`, with one CSS selector per id (`*` lights all). A new marker needs its `data-id` added to that rule in `styles/` and to the cards that measure it. The lit card is the last card whose top has passed 60% of the screen height (`data-8b-motion="step"`, `data-8b-enter="60% toggle"`).
- The report and systems scenes are written per item with `nth-of-type` rules: the systems stack expects six cards and the report list expects 12 items (heading, three flagged rows, heading, seven in-range rows). Each row's dot is placed from its inline `--rp-v`, `--rp-lo` and `--rp-hi`, so update all three with the visible numbers.
- The opening and process scenes read measured boxes (`data-8b-box` values `opening-one`, `opening-two`, `opening-dot`, `process-m1`, `process-m2`) that `lib/motion/scenes.js` writes as CSS variables. Keep those attributes on their elements. The wordmark mark, the twelve-ray star and the range bars are CSS and SVG: recolour them through the colour variables, where `--color-5` is the red accent.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (frame, navigation pill, cards, text on dark and red grounds), `--color-2` #f0f0f0 (light grey slabs), `--color-3` #1a1a1a (text, buttons, dark slabs, question rows), `--color-4` #686868 (secondary text, nav links, grey half of two-tone headings), `--color-5` #c8102e (the only saturated colour: full stop, second screen, flags, step numbers, progress line, button sweep, focus ring), `--color-6` #262626 (dark cards), `--color-7` #a6a6a6 (secondary text on dark grounds). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the copyright notice in LICENSE (the one condition of the MIT license) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary` in `app/layout.tsx`).
- Book a test button in `Nav` and Book a blood test button in `Opening`: now `#contact`; owner's target: the online booking page (Calendly, Cal.com or the clinic system), or keep them on the contact form.
- Book links on the seven panel cards (`Panels`), Book a clinic slot and Book a home visit links (`Clinic`): now `#contact`; owner's target: a booking page for each panel or visit type, or keep the form.
- Call a nurse button (`Faq`): now a `tel:` link to the demo number; owner's target: the real phone number.
- Instagram and LinkedIn links in `Footer`: now the home pages of instagram.com and linkedin.com; owner's target: the real profile URLs.
- Refer a patient and Work with us links: now /referrals and /careers, pages that do not exist; owner's target: a referral form and jobs page, or remove the links. Privacy, Terms and Complaints: now /privacy, /terms and /complaints; owner's target: the real legal pages.
- The form in `components/sections/Contact.tsx` (fields `name`, `phone`, `email`, `panel`, `where`, `note`) sends nothing: it posts to `#`. Add a handler that sends `new FormData(form)` to the owner's service (Formspree or similar), or delete the form.
- The name Ferrin (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags.
- Photos (21, Unsplash: opening 3, systems 6, reading 1, clinic 3, process 4, people 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: The Whole Picture £189, Essentials £79, Energy & Iron £69, Thyroid £49, Women's Hormones £119, Men's Hormones £99, Heart & Metabolism £89, nurse home visit from £49 inside the M25 (`Opening`, `Panels`, `Clinic`).
- Marker counts and lists: "Forty-eight markers" and "48 markers" (metadata, opening, panels), the 48 marker names, the markers named on each panel and system card.
- Turnaround: "results by the next morning", "Most panels are reported within a day... Hormones and vitamins can take three", the "Next morning" and "Three days" badges, "about a day" (opening, panels, process, FAQ).
- Medical claims: every report read by a GP, a note on every report, a same-day call if something needs attention, "instruments hospitals use", finger-prick kits "validated on capillary blood", fasting rules for glucose, insulin and triglycerides. The owner must confirm each against how the service really works.
- People: Dr Leila Haddad (medical director, "a GP for fourteen years"), Kwame Mensah, Amira Saleh, Daniel Osei, Maja Kowalska with roles; the portraits are stock photos.
- Patient quote: Hana R., "patient since 2024" and the nurse caption "Drawn by nurses who do forty a day" (`Opening`).
- Sample report: ten markers with values, units and reference ranges, the doctor's note, "Drawn 14 March" (`Report`). Ranges are examples, not clinical guidance.
- Hours and place: "Open every day, 07:00-19:00", 1 Example Mews, London W1G 0ZZ, Marylebone, "A nurse calls back within the hour".
- Insurance and referral: "Many private policies cover diagnostic tests with a referral", itemised invoice, "No referral needed", referral to another doctor if needed.
- Data handling: results shared with the patient's own GP only on request, "We only use these details to arrange your draw". Match it to the privacy policy.
- Contacts: phone 020 0000 0000 and hello@ferrin.example are placeholders.
- Company: "© 2026 Ferrin Laboratories Ltd. Registered in England." and "Made in Marylebone": put in the legal name, registration and any regulator registration.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout without it: the report is already sorted, the cards and the sideways process track rest in a grid or stack.
- Without JavaScript the nav no longer hides on scroll, the smooth wheel scrolling and the marquee copies are missing, and tapping a link in the small-screen menu leaves the menu open. The menu button itself still works because it is a native popover. With reduced motion the bar keeps hiding on scroll and a tapped menu link closes the menu, but the marquee copies and the smooth wheel scrolling are off.
- The booking form has no script and posts to `#`: it checks the required fields in the browser and sends nothing, and there is no thank-you or error line. Connect a form service or booking system before you publish.
- The giant section titles and the grey halves of two-tone headings are decorative large type; check the contrast of the grey (`--color-4` on white) if you lighten it.
- The footer links /referrals, /careers, /privacy, /terms and /complaints point to pages that do not exist.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138, Safari 26.2 or Firefox 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Ferrin left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `neutral` #f0f0f0, `primary` or `on-surface` #1a1a1a, `secondary` #686868, `tertiary` or `accent-red` #c8102e, `night-card` #262626, `caption-dark` #a6a6a6. Fonts: `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Faq.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__tile`, `.m-btn-2__tile`, `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bars`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
