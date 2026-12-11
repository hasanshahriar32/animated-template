# AGENTS.md: music school website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use in `lib/motion/scenes.js`:
  - programs-deal: `.deck` `.program`
  - masterclass-zoom: `.mc__hold` `.mc__stage` `.ticket--featured` `.ticket__photo`
  - covers-iris: `.track`
  - path-hop: `.stair__slot` `.path__marker`
  - pricing-bridges: `.plans` `.plan`
  - contact-fold: `.contact__cascade` `.contact__sq`
- The nav and its menu (`components/sections/Nav.tsx`) use `#site-nav`, `#site-menu`, `.nav__menu-btn`, `.nav__close` and the `is-hidden` class that hides the bar on scroll down.
- `style={{ '--len': '8' }}` on the footer wordmark = characters in "Overtone". After a rename set it to the new length. The name also appears in the nav logo, the phone overlay, the footer brand block and the copyright.
- The three-square logo, the cascade of squares, the disc's orange backdrop and centre hole, the barcode, the diamonds and the bridges are CSS and SVG, not images: recolour them through the colour variables in the tokens file in `styles/` (`--color-4` is the orange accent, `--color-5` the pale yellow).
- Each cover appears twice, as a small image in its row and as a layer of the big disc; replace both with the same photo.
- Colours and fonts are variables: `--color-1` #ffffff (page background, nav pill, odd program cards, outer plan and review cards, text on the dark lesson panel), `--color-2` #131313 (text, outlines, primary buttons, the dark lesson panel, the menu overlay, the active covers row), `--color-3` #e5dcd2 (beige cards: small tickets, middle plan, contact card, even program cards, middle review card, alternate FAQ rows, the path band), `--color-4` #ff5714 (accent), `--color-5` #f4f0a1 (pale yellow fills and hover colour), `--color-6` #57524c (struck-through old prices and the mentors' bios). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email, phone) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Sign up buttons in the nav and the phone menu, and the Log in links in the nav and the footer: now `#contact` (there is no account area). Owner's target: sign-up and login pages, or keep `#contact` and remove Log in.
- Book a free lesson button and Choose an instrument link on the first screen: now `#contact` and `#programs`; the booking page of the trial lesson for the first, keep `#programs` for the link.
- The round arrow button on each of the five program cards: now `#contact`; the booking page of that instrument.
- Book a seat buttons on the three masterclass tickets and Get a seat in the stage nights card: now `#contact`; the ticket or event page for that date.
- Add buttons on the six rows of the covers shop: now `#contact`; there is no cart. The shop or checkout link of each arrangement.
- Start monthly, Start a term and Start family buttons in the plans: now `#contact`; the checkout or subscription link of each plan.
- Ask a mentor link beside the FAQ heading: now `#contact`; a support email or chat link.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `instrument`, `message`) sends nothing: it checks the required fields and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the form.
- The name Overtone (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (21, Unsplash: opening 1, programs 5, mentors 5, masterclasses 3, covers 6, stage 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: $120 a month Monthly, $102 a month billed per term, $190 a month Family (Pricing); masterclass $17 (struck $20) and $20 (Masterclasses); covers $4, $5, $4, $5, $6 and $9 (Covers).
- Lesson lengths and ages: 45, 45, 30, 45 and 60 minutes; ages 6+, 8+, 10+, 8+ and 13+ (Programs); "Fifty minutes, one mentor" (Opening); "Four 45-minute lessons" (Pricing); the free lesson is "thirty minutes" (Path, Faq, Contact).
- Mentors: Arjun Mehta, Daniel Asfaw, Lena Brandt, Ama Mensah, Jonah Reyes with their instruments and bios; the portraits are stock photos of real people and their alt texts name them (Mentors, Masterclasses, Reviews).
- Mentor rules: "teaches no more than twenty students", "Every mentor gigs, records or tours" (Mentors); "a mentor answers, usually the same day" (Faq); "within a day" (Contact thank-you line).
- Masterclasses: titles, hosts, dates, times, "90 min each", "12 seats", "groups of twelve", "keep the recording".
- Stage night: "Next: 14 December, live in Lisbon and online", a sound engineer and real lights, "partner venues" (Stage, Path).
- Numbers and reviews: "4.9 from 2,140 students", the quote by Mara Lindqvist, the three reviews by Priya, Tom and Yuki (Reviews).
- Policies: "The first lesson is free", "no card is needed", pause or cancel any month, "Pause for up to two months a year", switching mentors and instruments, "Younger children are welcome in a trial lesson" (Pricing, Faq, Programs).
- Plan contents: "One masterclass seat each term", "A slot at the stage night", "Shared covers shop credit", "A duet slot", recordings of each lesson (Pricing).
- Covers shop: arrangement titles, levels and what each includes (Covers).
- Online setup: "Your instrument, a laptop or tablet with a camera, and headphones", "a five-minute setup guide", "Low-latency audio" (Opening, Faq).
- Languages and hours: "Lessons in English, Spanish and Portuguese" (Footer); "Lessons every day, 7:00 to 22:00 in your time zone" (Contact).
- Contacts: hello@overtone.example and +1 415 000 0000 are placeholders (Contact, Footer); "© 2026 Overtone School" (Footer).

## Known limits
- Fixed counts: the CSS scenes animate items by `:nth-of-type`, so keep five program cards, four path steps, three plans with two bridge drawings between them, six covers rows with six disc layers in the same order, and six squares in the contact cascade. A different number needs matching rules in the scene CSS.
- The contact form sends nothing; connect a form service before publishing.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout: the dark opening panel appears without its load-in, the programs and masterclass sections are not held, no covers row turns black and the disc shows the last cover. The nav bar still hides on scroll down and the hover effects stay.
- The reviews quote begins in a pale grey while it inks in; with the scene running the words are pale until they pass the middle of the screen.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Overtone left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #131313, `secondary` #e5dcd2, `tertiary` or `accent-orange` #ff5714, `accent-yellow` #f4f0a1, `neutral` or `caption` #57524c. Fonts: `font-funnel-display`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Masterclasses.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn-2__icon`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__wrap`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
