# AGENTS.md: bike rental website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - fleet: `.fleet__list` `.fleet__bike`
  - routes: `.routes__stage` `.routes__row` `.routes__rail` `.routes__wheel`
  - rides: `.rides__stage` `.rides__half`
- The interactive parts and what they rely on: `components/sections/Nav.tsx` (`.nav__bar` with `is-hidden`, `.nav__menu`, `.menu`, `.menu__close`, `.menu__list`) and `components/ui/ContactForm.tsx` (`.contact__form`, `.contact__status`).
- The fleet scene builds its tab strip from the h3 of each bike, so keep each bike's h3 short because it becomes a tab. The scene CSS fixes four bikes (`data-8b-fixed="4"`, `--fleet-n: 4` and `:nth-of-type` rules for each photo wipe, text swap and tab): a fifth bike would sit on top of the held stage without its own wipe, so change the scene CSS too if the number of bikes changes.
- The letters A to E on the stands photo and on the night photo at the end are plain static spans; if you change the number of stands, edit those letters by hand as well as the five stand rows and the collect-from options in `ContactForm.tsx`. The eight marks on the night photo (a dash, a bar, the letters and a dot) are animated by `:nth-of-type` rules: a ninth mark stays still.
- The routes row is as wide as its panels: the kit reads the row's overflow, so add or remove panels freely, but keep them in one row inside `.routes__row`.
- The brand mark (starburst in the nav, square mark with a lime plus in the headings and footer) is drawn with CSS and inline SVG: recolour it through the CSS variables.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #e1e3e2 (page ground, navigation bar, text and marks on dark bands and in the menu overlay), `--color-2` #0d0f0f (text, filled buttons, rules, dark grounds), `--color-3` #d4ff1e (the only accent: heading line, button hover fill, discs, progress lines, stand codes, the reviews band and the monthly pass card), `--color-4` #ffffff, `--color-5` #555c5e (small labels and answers), `--color-6` #27333a (hire band, photo tints and photo placeholders), `--color-7` #a9b1b3 (grey text and rules on dark). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- The Book a bike button in the first screen, and the Join a ride and Ask about a pass buttons: now `#contact`, the booking form; owner's target: the booking page URL (a booking tool or rental system), or keep them on the form.
- Instagram and Strava club links in `components/sections/Footer.tsx`: now the root of each network; owner's target: their own profile and club URLs.
- Newsletter link in the footer: now `#contact` (the page has no newsletter form); owner's target: a newsletter sign-up URL, or remove the link.
- The menu links and the See the four bikes link: anchors; keep them as anchors.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `date`, `bike`, `stand`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Kickstand (any letter case), the favicon in `app/`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (13, Unsplash: opening 1, fleet 4, stands 1, routes 4, kit 1, rides 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Motor and range figures: 250 watts, assist to 15.5 mph, about 80 km on one battery, 85 Nm motor, 21 kg, 17 kg, folds to 80 × 40 cm.
- Bike specs and rider heights: 150-195 cm for the Town, 60 kg on the Hauler's deck, children aged one to seven, two batteries on the Climber.
- Prices: from £9, £14, £16 and £11 an hour and the full table of hour, half day, day and week, the £79 monthly pass, £50 excess, £200 deposit hold.
- Stands: five names, addresses, hours and which bikes each holds, plus transport references such as the station and tram stops.
- Routes: names, start stands, distances, climb and times for four rides.
- Saturday rides: 9:30 from stand A, free with a day hire, four dated rides with distances and pace.
- Hire terms: booking by slot, free cancellation up to an hour before, a photo ID at collection, sixteen or over, return at any stand, walk-up bikes kept back every morning.
- Included kit: three helmet sizes, a gold-rated D-lock, lights, a phone mount, 20 litres of pannier, puncture cover within the ring road within the hour.
- Hours: every day 8:00 to 20:00 from March to October and 8:00 to 18:00 in winter, with shorter hours per stand.
- Trains: the Pocket travels as luggage on every train, other bikes on Northern services outside the rush hours.
- Reviews: Priya, Tom, Ana and Jules, their districts and hire types.
- The response promise: confirmation "by e-mail within the hour".
- Footer: "© 2026 Kickstand Cycle Hire Ltd · registered in England" and the 16-or-over legal line: put in the legal name and rules.

## Known limits
- Without JavaScript the menu button cannot open the overlay; the eight header links stay on wide screens, but on phones they are hidden and only the footer links remain. The booking form posts to the page itself without JavaScript; with it, it sends nothing.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the opening load-in, the entrances, the scroll scenes and the smooth wheel are off and each section shows its finished layout: bikes and routes sit in plain grids, with the bike specs shown. The header still hides when you scroll down, and the hover transitions still run.
- The fleet stage holds the page for about 2.3 screens of scrolling (234svh with four bikes) and the routes stage for the row's whole overflow, so the page feels long on a short phone screen.
- The footer link "Newsletter" points at the booking form, since the page has no newsletter form.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Kickstand left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #e1e3e2, `primary` or `on-surface` #0d0f0f, `tertiary` #d4ff1e, `surface` #ffffff, `secondary` #555c5e, `slate` #27333a, `caption-on-dark` #a9b1b3. Fonts: `font-stack-sans-headline`, `font-stack-sans-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Prices.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
