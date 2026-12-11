# AGENTS.md: home renovation website template (Next.js)

One-page website for a design-and-build renovation company, for owners of older houses who want a kitchen, extension, loft or bathroom. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`, and every other `data-8b-*` attribute: the CSS and the motion kit read them. Counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Hooks the scripts and styles use:
  - `components/sections/Nav.tsx`: `.nv-menu`, `.nv-close`, `#nv-overlay` (the `hidden` attribute), `is-hidden` on `#nav`
  - `components/ui/OpStage.tsx`: `.op-stage` and its `is-off` class
  - `components/ui/ContactForm.tsx`: `.ct-form`, `.ct-status`
  - `scene:method` in `lib/motion/scenes.js`: `.mt-steps`
  - `scene:projects`: `.pj-track`
- `style={{ '--len': '10' }}` = characters in that display line, spaces included: `squarefoot` is 10. The footer wordmark has it, so change it with the name. The nav wordmark is plain text.
- The method contact sheet is a 2x2 grid of exactly four photos and the motion CSS zooms to a quarter per photo, so keep four photos and four steps (the scene script lights each step's number by its position). The rooms plan has six rooms and the footer and letter each have four tiles.
- Each plan room starts its movement from its own inline `--rooms-dx` and `--rooms-dy` (in 24 px grid squares; phones spread the rooms by their order instead): keep these variables when changing the text, and keep the rooms' modifier classes (`rm-room--front`, `--kitchen` and so on), which place them on the plan. The letter tiles' start offsets are written per tile in the `scene:letter` keyframes, and the footer tiles' in their inline `--footer-span-ft-tile-translate-from` variables; the `data-dx`, `data-dy` and `data-r` attributes are not read.
- The paper, the plan lines, the four logo tiles, the envelope, the stamp and the door arcs are CSS and inline SVG, not images: recolour them through the `--color-1` to `--color-8` variables in `styles/` (the tokens file). The photos get their cobalt duotone from a CSS tone layer and filter (the five project photos rest in full colour and the motion starts them as duotones), so any photo works.
- Colours and fonts are variables: `--color-1` #e9dfcb (the paper ground under the graph grid), `--color-2` #2a2926 (body text, faint graph lines, borders), `--color-3` #2446d0 (cobalt: plan lines, titles, the Extend sheet, the footer ground, the duotone photos), `--color-4` #1b2457 (deep navy: button bases, the letter section ground, the footer panel), `--color-5` #c23d27 (vermilion: the Rebuild sheet, the icon tile in every button, diary notes, snag ticks, the stamp), `--color-6` #cfb98f (manila: the Refresh sheet, the questions folder, the envelope, tape on diary photos), `--color-7` #fbf8f1 (warm white: paper sheets and cards, photo frames, text on dark grounds), `--color-8` #48443d (pencil notes and small captions). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social), in the components and in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a site visit buttons in the nav, the phone menu and the footer, and the Book a free site visit, Start with a site visit and Price my room, rebuild and extension buttons: now `#contact`; owner's target: your booking or enquiry page, or keep `#contact` once the form is connected.
- See finished rooms link in the opening sheet: now `#projects`; owner's target: keep it, or point it to a project gallery or portfolio page.
- Request a visit button: submits the form in `components/ui/ContactForm.tsx` (fields `name`, `phone`, `email`, `postcode`, `room`, `message`), which shows the thank-you line and clears the fields, but sends nothing. Owner's target: post `new FormData(form)` to your form service (Formspree, Netlify Forms) in `onSubmit`, or an email or CRM handler; or delete the form.
- Phone button in the questions folder, the phone note in the nav and menu, and the contact and footer phone links: now a `tel:` link to the placeholder 0161 000 0000; owner's target: your real number in the href and the visible text.
- Email links in the contact list and the footer: now a `mailto:` link to the placeholder hello@squarefoot.example; owner's target: your real address.
- Privacy and Terms links in the footer: now `#footer`; owner's target: your privacy policy and terms pages.
- The name Squarefoot (any letter case), the favicon `app/icon.svg`, the title and the description.
- Photos (13, Unsplash: opening 1, method 4, projects 5, diary 2, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and name: "since 2011" (nav corner note), the company name "Squarefoot Renovations Ltd" and the area "Manchester" (metadata, footer).
- Prices: Refresh £65, Rebuild £140, Extend £210 per sq ft, "from"; "Prices include labour, materials, waste removal and VAT"; "Every quote is fixed for 60 days" (pricing).
- Guarantee and terms: a ten-year workmanship guarantee in writing, the snag list fixed before the final invoice, five per cent held until the snag list is empty, a small deposit to book a start date (method, snags, faq).
- Timings: a site visit of about 90 minutes, drawings within two weeks with three layouts, programmes of four to six weeks for bathrooms, six to nine for kitchens, ten to twelve for lofts and twelve to sixteen for extensions (method, faq).
- Working hours and conduct: 8 am to 5 pm on weekdays, never on Sundays, deliveries before 9:30, a callback within one working day (letter, contact).
- Projects: five jobs with districts, job types and durations, such as a 1905 terrace in Chorlton in 9 weeks and a 260 sq ft rear extension in Burnage in 16 weeks (projects).
- The diary: the clients "the Okafors", house no. 40, six weekly entries with events and weekdays, and the names Amara and Tunde (diary, reviews).
- The letter: numbers 38 and 40 and 42, "From Monday 3 March", the weeks 2 and 4 as the noisiest, the site lead "Dan" and his phone (letter, faq, contact).
- Insurance and certification: public liability and contract works insurance, certified electrics and gas work, a handover folder with drawings and certificates (faq, method).
- Reviews: three quotes with names and districts (Amara and Tunde, Helen, Rob and Mei) are invented placeholders; use real, permitted reviews (reviews).
- Areas and address: Chorlton, Didsbury, Withington, Levenshulme, Burnage, Whalley Range; the yard "Example Yard, Manchester"; the phone and email above are placeholders (contact, footer).
- The snag list: six items for a house at "40 Example Road", a street name that must change to a real or generic one (snags).
- Planning claim: that many single-storey rear extensions fall under permitted development and that the firm handles applications and lawful development certificates (faq).
- Services: the six services and the three package descriptions must match what the firm really offers (rooms, pricing).

## Known limits
- The contact form sends nothing: it shows the thank-you line after a valid submit. Without JavaScript it posts to `#contact`. Connect a form service before publishing.
- Without JavaScript the phone menu button cannot open the overlay and the header links are hidden on phones; the footer repeats Method, Rooms, Pricing, Projects and FAQ and the Book a site visit link.
- While the motion runs, on screens wider than 860 px the projects section is held on screen (CSS sticky) and a horizontal track of the five cards runs through it; the track starts off to the right, so the first moments show mostly the heading until the first card arrives. The track length is measured by the projects scene script, with a CSS fallback written for five cards.
- Without scroll-driven animation support (Firefox today) the scroll scenes, the entrance effects, the light shaft and the smooth wheel are off and each section shows its finished layout. The opening load-in still plays. With reduced motion on, nothing moves on its own; the nav strip still hides on scroll down.
- Four groups are fixed by the CSS: the four method photos and the four steps, the six plan rooms (placed by modifier classes) and the four footer tiles (their turns come from `:first-of-type` and `:last-of-type` rules). Change those counts only with the matching CSS.
- The pencil notes are in a handwriting font at small sizes in grey; check them at 375 px when you change the copy, since they sit above or beside headings.
- The nav corner notes (phone and "since 2011") show only above 1180 px; the footer wordmark is decorative.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Squarefoot left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #e9dfcb, `on-surface` #2a2926, `primary` #2446d0, `navy` #1b2457, `secondary` #c23d27, `tertiary` #cfb98f, `surface` #fbf8f1, `caption` #48443d. Fonts: `font-schibsted-grotesk`, `font-playpen-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__tile`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
