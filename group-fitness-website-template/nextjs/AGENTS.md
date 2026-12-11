# AGENTS.md: group fitness website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a group fitness studio with a class timetable and passes. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `#nav`, `#menu`, `.nav__menu`, `.menu__close` (the CSS reads `is-hidden` on the bar)
  - `components/ui/OpeningSection.tsx`: `.op__s1` (the CSS reads `is-offscreen` on the section)
  - `components/ui/ContactForm.tsx`: `.ct__form`, `.ct__done`
  - scene scripts: `.op__s2` `.op__sky` `.op__frame` (opening), `.arc__graph` `.arc__line` `.arc__sun` `.arc__phase` (arc), `.co__stage` `.co__track` `.co__card` (coaches)
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Rewind` is 6, `Highkick` is 8. Set it to the length of your own word so it keeps filling the width.
- The stickers, the striped suns, the curve and the sun in the arc section are inline SVG and CSS shapes, not images: recolour them through the colour variables. The arc curve is one SVG path that the sun follows, so a new curve must be a single path.
- The opening scene reads the offsets of the second screen, the sky and the photo frame, and the coaches stage is held for the row's overflow measured by its script; keep the structure of those blocks when you change their content.
- The timetable lists the days in separate columns; add or remove slots inside a day freely, the stamp effect presses whatever is in each list.
- Colours and fonts are variables in the tokens CSS in `styles/`: nine colours, from the page background and text colour to the lilac, pink, orange, lime, blue, green and white used by grounds, cards, stickers and buttons; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email, social): real value in, attribute out; no value, remove it.
- Free class button in the top bar, Book a free class (opening), Book a class (timetable and drop-in), Get the ten-pack, Go unlimited and Get on the list buttons: now `#contact`, the free-class form near the end of the page; owner's target: your booking or membership page (Mindbody, Glofox, Momence) if you use one, or keep `#contact` once the form is connected.
- See the timetable button in the opening, See the passes link in the timetable: now `#week` and `#passes`; owner's target: keep them.
- Phone and email links in the contact section and footer: now a tel: link and a mailto: link to the demo values; owner's target: your studio's phone and email.
- Instagram and TikTok links in the footer: now the instagram.com and tiktok.com home pages; owner's target: your profile addresses.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `email`, `class`, `day`, `note`) sends nothing: it validates, shows the thank-you line and resets. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms or your booking system) in `submit()` before the `setSent(true)` call, or delete the form.
- The name Highkick (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (21, Unsplash: opening 3, classes 7, room 5, coaches 4, rewind 2): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Studio identity: "Since 1986" and "Sweat like it's 1986" (opening, coaches, footer); Bev "has taught step since 1986" (coaches).
- Place and contact: First floor, Calder Mill, 1 Example Street, Leeds, the phone 0113 000 0000 and hello@highkick.example (contact, footer) are placeholders; put in the real ones.
- Desk hours: Mon to Fri 6:30 to 21:00, Sat 8:30 to 13:00, Sun 9:30 to 12:30 (contact).
- Classes: seven classes with durations, levels and descriptions, "32 spots a class" (opening, classes, room); the classes line says every class runs fifty minutes or less while Skate Fit is listed at 60 minutes, so make them agree.
- Timetable: 22 slots over seven days with times, classes and coach names; the page says "Twenty-four classes" in the timetable line, so make the line match your real count.
- Booking rules: bookable seven days ahead, cancel up to two hours before, 32 spots (room, timetable).
- Passes and prices: Drop-in £12, Ten-pack £95 valid four months, Unlimited £59 a month with Rewind Fridays at half price, no joining fee, 20% off for students and over-65s (passes).
- Free first class: "Your first class is on us" and "First class free" (contact, passes, nav).
- Rewind Fridays: the last Friday of the month, next date "Friday 30 October", 7 pm to 10 pm, over-18s, £8 with skates, £4 for Unlimited members (rewind); the date is fixed text and will go out of date.
- Room claims: sprung maple floor, mirrors on two walls, a speaker stack, ceiling fans, showers and lockers free with every class, an old wool mill (room).
- Coaches: Dani Reyes ("Boxed for Yorkshire at nineteen"), Marco Bell, Bev Okafor, Theo Lund with their classes and one-line biographies (coaches); the portraits are stock photos.
- Member quotes: Priya ("in 2019"), Joe, Hannah, Carol ("sixty-one"), Sam, invented for the demo (regulars).
- Footer: "© 2026 Highkick Studio Ltd" and "Made loud in Leeds", put in your legal name and city.

## Known limits
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout with the browser's own scrolling: the arc curve fully drawn with the dot at its start and all four phases lit, the coaches in a grid, the room photos in their pile and no lime band on the class rows. Firefox still plays the opening load-in and the stickers' bob.
- Without JavaScript the phone menu cannot open (the `hidden` attribute keeps it closed), so at 960 px and below there is no navigation; the content stays visible and the nav links stay reachable on wide screens.
- The free-class form sends nothing: the button only shows the thank-you line, so connect a form service or your booking system before publishing.
- The room scene moves exactly five photos through its `rm__shot--1` to `rm__shot--5` classes; a sixth would stay still unless the scene styles get a sixth entry.
- The coaches row is held while it slides sideways on every screen size, and on a phone the cards are 74% of the screen width, so the held scroll is long; the arc screen is held for a screen and a half.
- The timetable line says twenty-four classes while the columns hold 22, and the Rewind date is fixed text; both need your own numbers.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Highkick left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f3f3f2, `primary` or `on-surface` #111014, `lilac` #e7d9ea, `secondary` #eda2cf, `orange` #f2913e, `tertiary` #d8df3d, `sky` #84ade0, `green` #0b8f6c, `surface` #ffffff. Fonts: `font-mozilla-headline`, `font-pliant`, `font-onest`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
