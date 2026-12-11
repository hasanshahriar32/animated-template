# AGENTS.md: planetarium website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `lib/motion/scenes.js` and `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene script of the journey uses: `.jr__pin` `.jr__track` `.jr__line` `.jr__stop`.
- Client parts and the attributes they own: `Nav` (`data-scrolled`, `data-hidden` on the header, `hidden` and `aria-expanded` of the phone menu: `.nav__toggle` `.nav__overlay` `.nav__close`), `OffscreenSection` (`data-offscreen` on `#opening`), `ContactForm` (`.ct__form`, `.ct__status`).
- `style={{ '--len': '6' }}` on the footer wordmark = characters in that display line, spaces included: `Zenith` is 6.
- The colour bands of the show rows come from classes `sh__band--1` to `sh__band--5`, so a sixth show needs its own band rule. The time buttons sit in a group labelled for screen readers.
- The dome section's 230vh height and sticky stage are CSS rules that apply only while scroll motion runs; its heading parts and two paragraphs sit on a twelve-column grid by name (`dm__w1` to `dm__w3`, `dm__p1`, `dm__p2`).
- The presenter quote is five word spans, `lv__w1` to `lv__w5`, each with its own start offset; keep five spans when the quote changes, or add matching rules. The roof heading is two halves, `rf__half--l` and `rf__half--r`.
- The journey strip is measured by a script, so stops can be added or removed; the five dots on the progress line sit at 0, 25, 50, 75 and 100 percent in CSS.
- The opening ring, rays, night and sky layers are empty divs drawn with CSS gradients and borders: recolour them through the CSS variables.
- Colours and fonts are variables in the tokens file in `styles/`: orange ground of shows and footer, night ground of the body, violet ground of dome, schools and the phone menu, magenta accents, white type and pale pink captions. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`). The Open Graph data is in `app/layout.tsx`.
- Book seats button in `Nav`: now `#shows`; owner's target: the online ticket shop, or keep it on the programme.
- See tonight's shows button in `Opening`: now `#shows`; owner's target: the ticketing or programme page.
- The ten time buttons in `Shows`: now `#contact`; owner's target: the booking page for that show and time.
- Plan a class visit button in `Schools`: now `#contact`; owner's target: the school booking form or an email link.
- The form in `components/ui/ContactForm.tsx` (fields `name`, `email`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `onSubmit` before the reset, or delete the form.
- Monthly sky notes and Private hire links in `Footer`: now mailto links with a subject; owner's target: a newsletter sign-up page and a private hire page.
- The name Zenith Planetarium (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (13, Unsplash: journey 5, dome 1, live 1, roof 1, schools 1, nights 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Opening hours: Tuesday to Sunday 10:00 to 22:00, Fridays and Saturdays until 23:30, closed Mondays.
- Dome specifications: twenty-three metres across, tilted fifteen degrees, 212 seats, two laser projectors, nine thousand stars, six wheelchair spaces, a hearing loop.
- Shows: names, lengths, age limits, the ten times, "narrated live" and "doors open twenty minutes before".
- Prices: adults £14, under-16s £9, a family of four £40, members free, school rates £6, £7 and £9 a pupil, event tickets £12, £22, £45 and £16.
- Show content claims: the distances in the flagship journey and the eclipse of 2 August 2027.
- People: Dr Ines Okafor and the presenter roster.
- Rooftop telescope: 40 centimetres, clear Fridays and Saturdays 21:00 to 23:30, free with an evening ticket, decision at 18:00.
- Events: four dated evenings in October and November 2026 with prices (the dates also sit in `datetime` attributes).
- Policies: late guests, babies in arms, the relaxed show on the first Sunday of each month, roof pass validity.
- Getting here: Partick station, buses 6, 7 and 17, bicycle racks under the east tower.
- Legal line "a registered Scottish charity" in `Footer`; address, phone and email placeholders.
- Photos: the presenter portrait and audience images are stock photos shown as the venue's people and events.

## Known limits
- Without JavaScript the Menu button cannot open the overlay on phones; the footer links stay reachable. The questions are native `details` and open without it.
- The contact form is a demo: it only clears itself and shows the thank-you line.
- The journey section is held for the width the five stops overflow, which is long on wide screens, and the dome holds for about 1.3 screens.
- In browsers without CSS scroll-driven animations (Firefox today), with reduced motion or without JavaScript, the scroll motion, the ring's circling dot and the smooth wheel are off: the journey is a grid of five stops, the dome one screen with the full sky, and nothing is held.
- Small pale pink text (stop distances, school prices, event dates, contact labels) sits on night and violet grounds; check its contrast after changing colours.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Zenith Planetarium left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `accent-orange` #eb5d16, `primary` or `surface` #140a31, `secondary` #4c27b8, `tertiary` #ee55b6, `neutral` or `on-surface` #ffffff, `ink` #0f0822, `caption` #ffc9ee, `rust` #a3300c. Fonts: `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
