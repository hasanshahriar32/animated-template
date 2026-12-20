# AGENTS.md: car rental website, Next.js version

One-page website for a premium car rental desk that delivers cars to the airport, hotels and homes. Next.js (App Router, TypeScript, static export), no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/runtime.js`. It matches the pure HTML and CSS version of the template; edit the Next.js project, not both.

## Files
- `app/layout.tsx` (title, meta, Open Graph, fonts), `app/page.tsx` (sections in order), `components/sections/*.tsx` (one section each, text as JSX), `components/Motion.tsx` (starts the motion kit after hydration).
- `styles/` and `app/globals.css`: the template CSS inside the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `lib/motion/runtime.js`: the motion kit and scene scripts. There are no section scripts: the menu is a native `popover`, the rates switch is a radio group and the questions are `details`.
- Build with `npm run build`; the site is in `out/`. Upload `out/`, LICENSE and CREDITS.md.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation) and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- Motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same. With reduced motion the page must read in full.
- The motion kit rewrites `is-in`, split text and `--i` itself: do not render those elements from state that changes their text or `className`.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Velmont` is 7. The wordmark in `Footer.tsx` is split into letters and sized from it: change it when the name changes length.
- Counts the CSS is written for: four classes in the fleet (each has keyframes in `styles/scenes/fleet-lit.css`), four handover cards (nth-child rules and `--n:4`), three drives and nine photos around them, three rate cards, four desk portraits (`desk-lit` gives each its own view timeline; a fifth would stay grey and dim), seven photos in the contact pile and three opening photos (`opening__shot-1` to `shot-3`). Adding or removing an item needs the matching rules changed. The notes row and the other lists have no fixed count.
- The drives and contact pile photos sit by nth-child rules and inline custom properties on each figure (drift and start positions): keep those properties when you swap a photo.
- The six colour roles are variables in `styles/tokens.css`: `--color-1` #070709 (page ground, text on white buttons), `--color-2` #ffffff (text, headings, main button, active rate option, focus ring), `--color-3` #92929a (secondary text), `--color-4` #121216 (cards, panels, form fills, rate switch track), `--color-5` #2b2b32 (hairlines, borders, big footer wordmark), `--color-6` #e5392e (the only accent: live dot, rate bullets, road line under the notes). Body text needs 4.5:1 contrast.
- The rate cards in `Rates.tsx` come from the `PLANS` list. The whitespace helper `W(n)` there keeps the live region's text identical to the original: leave it.
- Keep the licence notice and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image` from `app/layout.tsx`, set `twitter:card` to `summary`).
- Book a car in `Nav.tsx`, the three Book buttons in `Rates.tsx` and Start a booking in `Contact.tsx`: now `#booking`, the form on the first screen; owner's target: your online booking page, or keep `#booking` once the form is connected.
- Call the desk in `Desk.tsx` and the phone number in `Contact.tsx`: now a `tel:` link to a placeholder number; owner's target: your desk phone in international form.
- Ask the desk in `Faq.tsx` and Write to us in `Contact.tsx`: now a `mailto:` link to a placeholder address; owner's target: your desk e-mail, or a contact page.
- Terms of hire in `Footer.tsx`: now `#faq`; owner's target: your rental terms page or PDF. Privacy: now `#contact`; owner's target: your privacy policy.
- Booking form in `Opening.tsx` (fields `place`, `date`, `email`): posts to `#booking` and sends nothing. Wire it to your form service or booking system with a client component that sends `new FormData(form)`, or delete it.
- The name Velmont (any letter case); the favicon in `app/icon.svg`.
- Photos (35, Unsplash: opening 4, fleet 4, handover 4, drives 9, seasons 2, included 1, desk 4, contact 7): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Fleet: twenty-two cars in four classes, none older than three years, winter tyres from October; the four class names and card sentences, the roof that folds in fifteen seconds up to fifty kilometres an hour, electric cars handed over at ninety per cent.
- Founding and area: "Since 2014 in Geneva"; delivery across Geneva, Vaud, the Valais and Haute-Savoie, seven days a week.
- Prices: self-drive CHF 390 a day with 300 km, CHF 1,050 for a weekend with 900 km, CHF 2,290 for a week; with a driver CHF 980, CHF 2,650 and CHF 5,900; open tops and all-terrain cars add fifteen per cent; delivery beyond Geneva CHF 2 a kilometre.
- Rental terms: minimum age twenty-five with a licence held three years, thirty and five years for grand tourers; a CHF 2,000 card deposit released on return; shortest rental one day; returns anywhere they deliver.
- Handover promises: the car waits ninety seconds from the door, flights are followed and delays cost nothing, delivery at seven for a quarter past, hotel keys at the concierge.
- Handover places: Geneva Airport, Geneva Cornavin, Lausanne and Montreux stations, hotels, home addresses; the pick-up options in the form.
- Contact details: the desk phone, the desk e-mail, the garage address and "Velmont SA, Geneva" are placeholders; hours "Every day, 06:00 to midnight" and a night line that answers in between (menu, contact, footer).
- Reply time: "We reply within the hour with the cars free that day", and "Cars free this week".
- What is included: fully comprehensive insurance with a zero-excess option, the Swiss vignette and a French toll badge, a named second driver at no charge, a night line, a charging card for every network, child seats.
- Drives: Lavaux and the lake shore (half a day), the Great St Bernard pass at 2,469 metres with lunch in Aosta (a day), Grimsel, Furka and Susten (a weekend, three passes).
- Seasons: winter set-up October to April and summer set-up May to September.
- Team: Léa Marchetti, Daniel Osei, Tom Berger and Sofia Lindqvist with roles and languages, and the claim that a mobile number comes with the keys; the portraits are stock photos of real people.
- Reviews: six notes with real-looking names and trips.
- Borders: the papers for France, Italy, Austria and Germany on every car.

## Known limits
- The booking form validates the required fields but sends nothing and shows no thank-you line; connect it to a form service. The day field carries a fixed earliest date (`min`): update or remove it.
- The scroll motion runs in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later with reduced motion off and JavaScript on. Older browsers, reduced motion and switched-off JavaScript show the finished layout. The bar hiding on scroll needs JavaScript and still runs with reduced motion; the smooth wheel scrolling runs only with the scroll motion. The nav bar's blurred dark background comes only with the scroll motion: give `.nav__bar` a background if that matters.
- Four sections are held by sticky stages: fleet for about 3.4 screens of scrolling, drives 2.8, seasons 2, and the notes for as long as their row overflows the screen. On very short screens the fleet, drives and seasons stages are 100svh high and clip what does not fit, so check long headings and texts there.
- The big footer wordmark is drawn in the border colour on the near-black ground (low contrast, hidden from screen readers), and the small secondary text uses a mid grey: check contrast if you lighten the page.
- Photos load from images.unsplash.com by address and the font from Google Fonts, so the page needs a connection to show them.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Velmont left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #070709, `primary` or `on-surface` #ffffff, `secondary` or `caption` #92929a, `neutral` or `card` #121216, `hairline` #2b2b32, `tertiary` or `accent-red` #e5392e. Fonts: `font-golos-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
