# AGENTS.md: car wash website template (Next.js)

One-page website for a hand car wash and valeting business that takes bookings and memberships, as a Next.js 16 App Router project: TypeScript, static export (`npm run build` writes `out/`), no animation libraries. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. It looks and behaves like the pure HTML and CSS version of the template: edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements and `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.inside__rail` `.inside__track` (interiors), `.protect__coats` (protection), `.method__steps` (method).
- The interactive parts and what they rely on:
  - `components/ui/SiteNav.tsx`: the menu overlay (`#menu`, `.nav__open`, `.menu__close`) and the header that tucks away on scroll (`is-tucked`).
  - `components/ui/PriceBoard.tsx`: the prices come from three values per service (`small`, `family`, `large` in the `ROWS` array); add a value in all three when you add a service, and keep the three size labels in step with the radio values small, family and large.
  - `components/ui/BookForm.tsx`: `.book__status`, `data-done`, `data-missing`.
- The method's steps and photos pair by order and the motion is written for exactly five (`data-8b-fixed="5"`): the photo rises are CSS rules per position and the step tracking names the five steps, so another count needs those rules and the script changed.
- The protection list holds exactly four coats (`data-8b-fixed="4"`): each coat's colour and its timing in the slab are CSS rules per position.
- The scalloped edges, the star, the club disc and the bubbles are CSS gradients and SVG, not images: recolour them through the colour variables. The "Step N" tags on the photos are CSS counters.
- The interiors motion measures the card track on load and on resize to size the held stage; if you add cards, the stage lengthens by itself.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #3b20f0 (primary buttons, the wordmark, the violet price, protection, review and booking grounds, the menu overlay, the club price), `--color-2` #fdf7e3 (page ground, form cards, text on the violet sections, scalloped edges), `--color-3` #160c50 (body and heading text, the footer ground, the hover fill of the primary button), `--color-4` #ffc83d (prices, the selected size, the Step tags, the club disc, the secondary button), `--color-5` #d6d0ff (badges, photo frame backgrounds, lead text on violet, tint of the question rows), `--color-6` #5a3ffd (bubbles in the booking section, the size switch border, icon button hover), `--color-7` #4b4386 (paragraph text on cream sections and review footers); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a wash button in the top bar, Book a slot button in the opening, Book a valet, Ask about protection and Join the club buttons: now `#book`; owner's target: your online booking page if you take bookings there, or keep `#book` once the form is connected.
- Call the bay button in the top bar and the phone links in the questions, booking and footer sections: now a `tel:` link to the demo number; owner's target: your bay's phone number as `tel:+44...`.
- See how a wash goes link in the opening: now `#method`; owner's target: keep it.
- Instagram and Facebook links in the footer: now the instagram.com and facebook.com home pages; owner's target: your profile addresses.
- The form (`components/ui/BookForm.tsx`, fields `name`, `mobile`, `size`, `service`, `day`, `notes`) sends nothing: it shows a thank-you line and resets the fields. Post `new FormData(form)` to a form service (Formspree, Netlify Forms) or your booking system in `onSubmit`, or delete the form.
- The name Two Buckets (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (17, Unsplash: opening 1, method 5, interiors 5, protection 2, crew 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Place and contact: the placeholders Unit 1, Example Yard, Sheffield S1 0ZZ, the phone 0114 000 0000 and bay@two-buckets.example (menu overlay, booking, footer, FAQ); put in the real ones.
- Opening hours: Mon to Sat 8:00 to 18:00, Sun 9:00 to 16:00; walk-ins until 4pm (menu overlay, prices, booking, FAQ).
- Prices: six services in three vehicle sizes (£15 to £155) and the protection prices from £45 to £420 (prices, protection).
- Durations: about forty minutes a car, step times of 10, 8, 12, 4 and 6 minutes, service durations from 30 minutes (pet hair, added to a valet) to 4 to 5 hours (opening, method, prices).
- Wash Club: £34 a month, two hand washes, first pick of Saturday slots, 10% off, pause while away, cancel any month (membership).
- Ratings: "4.9 out of 5 across more than 640 Google reviews" and eight named reviews with cars, invented for the demo (reviews).
- Staff: Kemi Adeyemi, Joel Hart, Ray Tran, Sami Kaya, with roles and lines such as "Eleven years of brake dust" (crew); the portraits are stock photos.
- Guarantees and policies: the 48 hour free redo, vans up to 2.9 metres tall in the covered bay, a warm room with coffee and Wi-Fi, a text when the car is ready, card or cash on collection (FAQ, prices).
- Protection claims: a sealant that keeps the shine for six months, a ceramic coat that lasts up to five years, most cars needing two coats (protection).
- Method claims: a lambswool mitt, a grit guard, low-pressure pre-rinse, a five minute foam dwell, twisted-loop towels (opening, method, FAQ).
- History and place: "Two buckets for every car since 2014" and the Kelham Island area (footer, metadata), Sheffield in the title, the reviews heading "What Sheffield says" and the first review's Peak District.
- Footer: "© 2026 Two Buckets Hand Car Wash Ltd · Registered in England and Wales": put in your legal name and, if you show it, your company number.

## Known limits
- The booking form sends nothing: connect a form service or your booking system before publishing.
- The method photos are stacked and only the scroll motion uncovers them in turn: with reduced motion, without CSS scroll-driven animations (Firefox today) the window shows the fifth photo and its "Step 5" tag beside all five steps. On phones the window is held at 40% of the screen height above the steps, which leaves little room for the text on short screens.
- Without CSS scroll-driven animation support or with reduced motion the smooth wheel and all scroll motion are off and each section shows its finished layout: the interiors and the reviews are wrapping grids of cards, the club disc is full size, and the opening has no load-in.
- The navigation hide-on-scroll and the hover effects keep running with reduced motion.
- Section links jump with no offset for the floating bar, so a section's top can sit under the bar until you scroll up a little.
- Leftovers of a removed first screen: the stylesheet still carries rules and looping keyframes for a violet hero (`#wash .wash__one`, its pattern, rating, badge, two photos and foam rows); no markup uses them, so they can be deleted.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #3b20f0, `neutral` or `surface` #fdf7e3, `on-surface` or `night` #160c50, `tertiary` #ffc83d, `lilac` #d6d0ff, `secondary` #5a3ffd, `caption` #4b4386. Fonts: `font-instrument-sans`, `font-rethink-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Club.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`, `.m-btn__square`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
