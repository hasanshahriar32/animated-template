# AGENTS.md: speech therapist website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a children's speech and language therapy practice that takes bookings by call. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original is the pure HTML and CSS version of this template; this project looks and behaves the same.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - visit: `.visit__cards` `.visit__title` `.visit__track`
  - home: `.home__track` `.home__list`
  - places: `.places__item` `.places__name` `.places__head` `.places__pic` `.places__track`
  - contact: `.contact__sky`
- The menu, the hide-on-scroll bar and the contact form are React: `components/sections/Nav.tsx` (`.nav__menu-btn`, `.nav__menu-close`, `#menu`, class `is-hidden`) and `components/ui/ContactForm.tsx` (`.contact__done`, `.contact__error`). `components/ui/OpeningSection.tsx` sets `data-paused` on the opening section off screen.
- The wordmark is two text parts (pipit and speech) in the nav and again in the footer; rename both places.
- The heading of the first-visit section wraps four words in spans (talk, play, plan, practise) that the scene lights one at a time, matched to the four step cards by position: keep four spans for four cards.
- The three held stages (first visit, message thread, places) work because their tracks are made taller by CSS (400 vh, 300 vh, 400 vh) and the stage inside is sticky: change those heights in `styles/sections/` to lengthen or shorten the scroll. The step cards are matched by position (four, :nth-of-type rules), and the quotes stay in three columns.
- The help cards' start offsets and tilts are inline custom properties on each `.help__slot` (`--help-div-help-card-translate-from` and the rest); the CSS animates the cards' translate and rotate and the places photos' clip-path and image scale. Do not set your own translate, rotate or clip-path on `.help__card`, `.places__pic` or their images; a new help card needs its own start values.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background, nav bar, cards, form fields, button labels, footer text and the therapist's message text), `--color-2` #1d1b5e (body text, headings, footer background), `--color-3` #2f29a6 (buttons, message bubbles, avatar, tick icons, the lit heading word, focus rings and the favicon), `--color-4` #c9dcf2 (top of the sky gradients, button hover fill, form field borders, link underlines), `--color-5` #e6f0fb (bottom of those gradients, first-visit panel, parent's bubbles, footer base text), `--color-6` #f2e8e0 (cream of three family quote cards), `--color-7` #eef1f8 (thread and fees panels, photo placeholders, icon buttons, chips, help-card borders), `--color-8` #47457c (secondary text). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image and favicon in `app/layout.tsx` and `app/icon.svg`: real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a free call buttons in the top bar, the menu, the first screen and the footer: now `#contact`, the request form; owner's target: the booking calendar or call-back page, or keep them on the form.
- The contact form (`components/ui/ContactForm.tsx`, fields `name`, `reach`, `age`, `note`) sends nothing: it checks that name and phone or email are filled and shows a thank-you line. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms, your own) in `onSubmit`, or delete the form.
- Phone links in the top bar, menu, contact and footer: now `tel:` the placeholder number; owner's target: the number.
- Email links in the contact section and footer: now `mailto:` the placeholder address; owner's target: the address.
- The name Pipit (any letter case), the favicon letter and colours in `app/icon.svg`, title and description.
- Photos (21, Unsplash: help 2, visit 4, play 4, team 4, places 4, stories 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Professional registrations: HCPC and the Royal College of Speech and Language Therapists, and the claim that the child keeps the same therapist (team, footer)
- Therapist names, roles, working days, training and languages spoken (team)
- Fees: free call, £165 assessment, £72 session, £85 visit, £120 report, £10 sibling discount, 48-hour cancellation (fees)
- Ages served for each area of help (help)
- Step timings: 15 minutes, 75 minutes, a plan within a week, 45 minute sessions, a review every six sessions (visit, fees)
- Referral and insurance claims (fees)
- Service areas: Exeter, Devon and Cornwall, nursery visits, online sessions and the posted game box (team, places)
- Clinic details: two playrooms, parking, step-free entrance (places, footer)
- Family quotes, names, children's ages and kinds of help (stories, home)
- The response promise: a call back within one working day, messages answered the same day (home, contact)
- Opening hours and Saturday arrangements (contact, footer)
- Address, phone and email (contact, footer)

## Known limits
- Without JavaScript the menu icon cannot open the overlay and the form shows no thank-you line; the desktop links, the page text and the footer links stay reachable.
- Three sections are held for 300 to 400 vh of scrolling each (first visit, message thread, places); below 900 px wide the thread section is not held and its messages simply pop in.
- The form sends nothing until you connect an endpoint; the phone or email field is plain text with no format check, and the five age options are fixed in the markup.
- Text contrast is fine (the secondary indigo is above 6:1 on every panel), but the form field borders (about 1.4:1) and the card outlines (about 1.1:1) are very pale; darken them if the form must meet WCAG non-text contrast.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the entrances, the three held stages, the drifting sky glows and the smooth wheel are off: the step cards are a list beside the heading, the thread shows all six messages, the four places sit in a grid, and every section shows its finished layout. The opening's load-in still plays in Firefox, not with reduced motion.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Pipit left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `on-surface` #1d1b5e, `primary` #2f29a6, `tertiary` #c9dcf2, `neutral` #e6f0fb, `cream` #f2e8e0, `mist` #eef1f8, `secondary` #47457c. Fonts: `font-platypi`, `font-miranda-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`, `.m-link-2`, `.m-link-3`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-badge`, `.m-badge-2` (inside: `.m-badge__key`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
