# AGENTS.md: podiatrist website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; the sections are one component each in `components/sections/` (rendered in order by `app/page.tsx`); the interactive parts are in `components/ui/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original pure HTML and CSS version of the template is the reference for how the page should look and behave.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, word and letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - visit: `.vi-step--1` `.m-text-6` `.vi-step--2` `.vi-circle` `.vi-step--3` `.vi-step--4`
  - gait: `.ga-stage`
  - stories: `.st-quote`
  - faq: `.fq-item`
- The nav and the form are React: `components/ui/Nav.tsx` (`.nav__menu`, `#nav-sheet`, `.nav__close`, the `data-hidden` bar) and `components/ui/ContactForm.tsx` (`.ct-status`, `data-sent`, `data-missing`). The CSS reads `data-hidden`, `aria-expanded` and `hidden` on them.
- The first-visit cards sit in a zig-zag CSS grid by their own classes (`vi-step--1` to `vi-step--4`), the gait observations in a four-column grid and the insole stages in a two-column grid, so keep four of each or adjust those grid rules when you change the count.
- The scene scripts build what the scroll scenes move: the visit script adds a fill element inside each first-visit card, the gait script lays strips of the runner photo over the stage, and the stories script splits each quote into word spans. Keep the card, numeral, photo and quote markup as it is.
- The gait strips do not copy the stage image: `lib/motion/scenes.js` has the photo address written in twice (nine strips and seven strips). When you change the runner photo, put the same address in both places, or the strips show the old photo over the new one.
- The round photos and the light green fill that shrinks off them on load, the rings in the home visit section and the masks of the team portraits are CSS shapes: recolour them through the colour variables.
- The conditions photos stack in source order and pair with the rows by position, so keep one photo per row and the same order.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #eef68e (lime tiles, the phone menu sheet, the focus colour in form fields, the text of the home visit section), `--color-2` #0e3a1e (text elsewhere, the frame and gaps between tiles, button rims, borders, FAQ marks), `--color-3` #b8ec80 (light green tiles, hover fill on buttons, the wash across each first-visit card, photo discs, the rings on the home visit section), `--color-4` #f2f8e8 (pale tiles, the navigation bar, form fields, the lower page background), `--color-5` #23c45f (the pill in the main buttons and the arrow on their caps), `--color-6` #157a3d (step numerals, the Day labels in the insole stages, the background of the home visit section); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a visit button in the top bar (`components/ui/Nav.tsx`), Book an assessment buttons (opening, first visit), Arrange a home visit button: now `#contact`; the owner's online booking page (Cliniko, Jane, Calendly) if they book there, or keep `#contact` once the form is connected.
- Phone links in the questions, contact and footer sections: now a tel: link to the demo number; the owner's front desk number as `tel:+44...`.
- Email link in the contact section: now a mailto: link to the demo address; the clinic email.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `email`, `topic`, `time`, `message`) sends nothing: it shows a thank-you line and resets the fields. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms, your booking system) in `submit()`, or delete the form.
- Insole prices, See the prices and Can I claim on insurance? links: now `#prices` and `#faq`; keep them.
- The name Footnote Podiatry (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags.
- Photos (23, Unsplash: opening 2, process 3, conditions 6, gait-lab 1, orthotics 4, stories 3, team 3, home-visits 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Clinic identity: "Since 2011", "three podiatrists", "more than 11,000 pairs of feet" (opening, team).
- Place and contact: placeholders only, "1 Example Street, Lace Market, Nottingham NG1 0ZZ", a step-free entrance, the phone 0115 000 0000 and hello@footnote.example (FAQ, contact, footer); put in the clinic's real address, phone and email.
- Hours: Mon to Fri 8:00 to 19:00, Sat 9:00 to 14:00, Sun closed (opening, contact).
- Registration and insurers: "HCPC registered and members of the Royal College of Podiatry", "most health insurers accepted" (opening, FAQ, footer); state only what the clinic holds.
- Prices and times: seven services from £15 to £395 with durations from 20 to 75 minutes (prices); the £15 home visit charge and six mile radius (home visits).
- Clinical claims: 45 minute nail surgery under local anaesthetic, shockwave therapy for heels lasting over six months, 240 frames a second video, nine working days for insoles, a review at six weeks (conditions, gait, orthotics, process).
- Insole policy: two to four years of life and a yearly check and re-cover included for two years (FAQ).
- Staff: Imogen Hale, Tom Achebe and Mei Lin Park with roles, specialities and "ask about" lines (team).
- Patient stories: Priya, Derek and Hannah with ages and conditions, invented for the demo; real patient quotes need written consent (stories).
- Policies: no GP referral needed, children seen with a parent in the room, what to bring to a first visit (FAQ).
- Process claims: a fifteen minute history, a walk on the gait track, same-day treatment, a plan emailed the same evening (process).
- Footer: "© 2026 Footnote Podiatry Ltd. All podiatrists registered with the HCPC."; put in the legal name and registration.

## Known limits
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll and entrance motion and the smooth wheel are off and every section shows its finished layout. The six conditions photos stay stacked, so the stage shows only the last one (the Skin row) beside every row, and the gait stage is still held for a little over one screen with a plain photo; that hold is short on screens under about 700 px tall. The opening text still rises on load in Firefox and stops with reduced motion; the bar hiding on scroll works in both.
- The CSS animates fixed counts: six condition rows and photos (:nth-of-type rules for rows 2 to 6), four first-visit cards (fills and numerals timed by card position over one timeline, own rules for the photo circles of cards 2 and 3; the visit script adds fills to these four only) and nine gait strips (seven on phones). A seventh condition or a fifth card needs matching rules in the scene CSS or it will not move.
- Without JavaScript the menu button cannot open its sheet (an attribute hides it) and the call-back form cannot show its thank-you line; the FAQ answers still open and the nav links stay reachable on wide screens.
- The call-back form sends nothing, so connect a form service or your booking system before publishing.
- The stylesheet still carries rules for a removed opening (op-screen, op-intro, op-photo) that no markup uses; they can be deleted.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Footnote Podiatry left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `lime` #eef68e, `primary` or `on-surface` #0e3a1e, `neutral` or `light-green` #b8ec80, `surface` #f2f8e8, `tertiary` or `bright-green` #23c45f, `secondary` or `mid-green` #157a3d. Fonts: `font-roboto-serif`, `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__cap`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__mark`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
