# AGENTS.md: taxi website template (Next.js)

One-page website for a taxi and airport transfer company that quotes fixed fares. Next.js (App Router, TypeScript, static export), no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. Section markup is in `components/sections/*.tsx`, all server components; the page has no client state of its own (phone menu is a native popover, FAQ is native details). It matches the pure HTML and CSS version of the template.

## Files
- `app/layout.tsx`: title, meta description, Open Graph, fonts, favicon (`app/icon.svg`).
- `app/page.tsx`: the sections in order.
- `components/sections/`: Nav, Opening, Fares, Meet, Fleet, Hours, Drivers, Accounts, Regional, Reviews, Faq, Contact, Footer.
- `styles/` and `app/globals.css`: the CSS in the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `lib/motion/kit.js`, `scenes.js`, `runtime.js`, started by `components/Motion.tsx` after hydration.
- `npm run build` writes the static site to `out/`. Upload `out/`, LICENSE and CREDITS.md.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` in the section components (the CSS styles and animates by them), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`, `data-8b-copies`, `data-8b-box`): the CSS and the kit read them. Items ordered by `--i` follow their group; `data-8b-fixed` marks a group whose count the CSS fixes.
- The red squares of the cluster, the notches and the step and note markers are CSS shapes, not images: recolour them through the CSS variables (`--color-3` is the red). The tide in the first screen and the checker band in the footer are one square each in the markup, copied by the kit from `data-8b-copies` (131 and 99): keep the attribute and the one source square.
- Several scenes read counts and positions: the fleet track moves by a fixed distance for three cars; the drivers grid moves the first eight figures by their position and the red tile stays last; the regional frame reads photos two to four and list items two to four, so keep four photos and four destinations; the grid tiles take their cell from inline `--c`, `--r`, `--pc` and `--pr`.
- The kit measures the elements marked `data-8b-box`: the navigation and the first screen's photo-and-heading wrapper (`.op-hold`) time the cluster's glide, and the drivers grid sets the length of the phone slides. The review row needs its `data-8b-copies` attribute for the loop. The wordmark "LANDSIDE" is plain text in `Nav` and `Footer`, with no split to maintain.
- Reveal motion is set with `data-8b-motion` (stepRise, markerPop, stairReveal) and `data-8b-enter`: when you add a row or a point, give it the same attributes.
- The motion kit rewrites the DOM (`is-in`, split text, `--i`): never render those elements from state that changes their text or `className`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, text on red and dark grounds, field fill), `--color-2` #141414 (text, hours section ground, button hover), `--color-3` #d8260f (the only saturated colour: phone strip, primary buttons, markers, meeting-point ground, driver standard tile, footer checker band, focus outline), `--color-4` #f0f0f0 (accounts ground, review cards, form panel, driver quote tiles), `--color-5` #666666 (secondary text), `--color-6` #a3a3a3 (secondary text on the dark hours section). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the LICENSE notice and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image` in `app/layout.tsx`, set `twitter:card` to `summary`).
- Book a car and See fares buttons in `Opening.tsx`: now `#contact` and `#fares`; owner's target: a booking page or app URL, or keep them on the page.
- Ask for a fare from anywhere else link in `Fares.tsx`: now `#contact`; owner's target: a quote form or booking page.
- Open an account button in `Accounts.tsx`: now `#contact`; owner's target: a business account sign-up page.
- Call and text lines in `Nav.tsx`, `Contact.tsx` and `Footer.tsx`: a `tel:` link with a zero placeholder number and an `sms:` link; owner's target: the dispatch and text numbers, in both link and visible text.
- Email lines in `Contact.tsx` and `Footer.tsx`: a `mailto:` placeholder; owner's target: the booking address, in both places.
- The booking form in `Contact.tsx` (fields `name`, `phone`, `pickup`, `dropoff`, `date`, `time`, `car`, `flight`, `notes`) posts to `#` and sends nothing. Connect a form handler (Formspree, Basin, your own endpoint) in `action`, or make it a small client component that posts the data, or delete it.
- The name Landside (any letter case), and the favicon in `app/icon.svg`.
- Photos (15, Unsplash: opening 1, meet 1, fleet 3, hours 1, drivers 4, accounts 1, regional 4): `src`, `width` and `height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Founding year and size: "since 2009" (footer), "Forty-two drivers, most of them with us for more than five years" (drivers), "Every car is under four years old" (fleet), "Five years on Melbourne roads, a clean record" (drivers tile).
- Fares: eight pickup areas with sedan, people mover and executive prices from $59 to $164, "Avalon Airport: add $46 to any fare", "To MEL from" $59, $82 and $112 (fares, fleet, meta description).
- What a fare includes: tolls, the airport fee and the first hour of waiting; "No surge at 5 am, none on grand final day"; the same fares through Christmas and long weekends (hours).
- Waiting and cancelling: the first sixty minutes after landing free, ten minutes at other pickups, then $1.20 a minute; free changes and cancelling up to two hours before pickup, half the fare after that (opening, FAQ).
- Service promises: a fare reply within ten minutes, a text the night before early pickups, a receipt before you reach the door, child seats and boosters free.
- Meeting points: T1 Qantas, T2 International, T3 Virgin Australia, T4 Jetstar & Rex, Avalon, with doors, pillars, a carousel and a lane. Check each against the real airport.
- Cars: people, large case counts and descriptions for the three cars, "two child seats fitted", luggage rules in the FAQ.
- Regional trips: durations and from prices ($165, $260, $150, $210).
- People: drivers Hamid Rahimi, Simone Okafor, Dimitri Kostas, Jordan Mensah, and the name board "Mr D. Haddad"; the portraits are stock photos.
- Reviews: six quotes with first names and routes, and "4.9 from 3,180 rides rated this year".
- Accounts: "No minimum spend; open within two working days", invoices split by cost centre.
- Places and contacts: Melbourne, Tullamarine and Avalon airports, the depot address and the placeholder phone, text number and email.
- Legal line: "© 2026 Landside Cars Pty Ltd" and "Accredited commercial passenger vehicle booking service": put in the legal name and accreditation (`Footer.tsx`).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the cars stack, the drivers grid is in order, the photos sit in a grid, the reviews wrap and the footer shows a plain checker.
- The booking form does not send anything and shows no thank-you line. Connect a form handler before launch.
- Without JavaScript the smooth wheel scrolling and the bar that hides on scroll stop. The phone menu still opens and closes with its two buttons (a native popover), but tapping a link in it no longer closes it.
- The 15 photos load from Unsplash by address: download and host your own before launch.
- Held stages are long: the fleet holds the screen for two screens of scroll, the drivers grid for 1.7 (from 900 px wide), the regional photo frame stays while four destinations pass, and the first photo and the arrivals photo are held too. On short or landscape phones the held stage can be tight.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Landside left only in class names. Then `npm run build`.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `on-surface` or `night` #141414, `primary` or `brand-red` #d8260f, `neutral` or `panel` #f0f0f0, `secondary` or `caption` #666666, `tertiary` or `caption-on-dark` #a3a3a3. Fonts: `font-stack-sans-notch`, `font-stack-sans-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Accounts.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`, `.m-link-2`, `.m-link-3`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-tag`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
