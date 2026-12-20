# AGENTS.md: hi-fi store website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an independent hi-fi and turntable shop with home setup, a listening room, a repair bench and a used-gear shelf. The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There is no client state: the menu is a native popover and the questions are native `details` elements. Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template has the same page in one `index.html`; edit one of the two, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with `prefers-reduced-motion: no-preference` and scroll-driven animation support, and the script checks the same.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '8' }}` = characters in that display line, spaces included: `Spindle.` is 8. The footer wordmark has the same value; the CSS divides the font size by it, so update it when the name changes length.
- Several rules count the items by position: the shelf has exactly five categories (the product photo animations are written per nth-of-type, and the fourth photo has its own brightness class), the setup has four step cards with their own start offsets and rotations, and the evenings track has two photos that drift (the first two figure elements). Add or remove items only with matching CSS changes.
- The page measures itself with `data-8b-box` attributes on the evenings head and track and on the second spin list; the motion script writes the lengths the scenes use (the pinned travel of the evenings track, the distance the two photo strips part). Keep those attributes and the wrap-room wrapper in the evenings section.
- The loudspeakers and the white panels are cut out with mix-blend-mode multiply: use product photos shot on a plain white background for the shelf and the first screen. The panel shape with its step and notch is drawn by CSS variables (`--panel-*`) and recoloured through the colour variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #dfe2e6 (page ground, the header bar's fill once scrolled, the menu sheet, form fields and small cards set on white panels), `--color-2` #ffffff (panels, cards, pills, question rows, bench rows, and text on the dark band), `--color-3` #121316 (text, round icon buttons, button discs, the chosen time chip, grade tags and the cards of the dark band), `--color-4` #565b62 (secondary text, captions, footer column heads, answers, and quotes the panel has not reached yet), `--color-5` #d42e22 (the one accent: logo mark, round arrow button, setup marker, stars, bullet and date dots, trial icons, link hover), `--color-6` #c9cdd3 (quiet fills and rules: shelf dots, used-gear rules, the footer rule, photo strip backgrounds, time chip hover), `--color-7` #17181b (ground of the First Thursdays evenings band), `--color-8` #a3a9b1 (secondary text on the dark evenings band). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the copyright notice (MIT license), `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a listen button in the top bar (`components/sections/Nav.tsx`) and the round red arrow button on the first screen (`Opening.tsx`): now `#room`, the booking form on the page; owner's target: your online booking page, or keep `#room` once the form is connected.
- Contact link in the top bar, Ask about a system, Book a home setup, Value my gear and the Save a seat links in the evenings: now `#contact`; owner's target: your enquiry page, a contact form or your event booking page.
- Call the shop buttons (round icon in the top bar, button in the contact card) and the phone link in the footer: now a `tel:` link to the placeholder number; owner's target: your shop phone number in `tel:` form.
- Email links in the contact card and the footer: now a `mailto:` link to the placeholder address; owner's target: your shop email address.
- Bench-built amp card on the first screen: now `#shelf`; owner's target: the product or category page you want to feature.
- The booking form in the listening room (`components/sections/Room.tsx`, fields `day`, `system`, `time`, `name`, `email`) has `action="#"` with method post: it sends nothing. Owner's target: your form endpoint or booking service. Formspree: `action="https://formspree.io/f/<id>"`. Or write a client component that posts `new FormData(form)`, or delete the form.
- The name Spindle (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (20, Unsplash: opening 7, shelf 5, reviews 3, setup 1, room 1, evenings 2, bench 1, secondspin 1, trial 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding year: "since 2011" (footer).
- Shop details: the address "1 Example Street, Leeds LS0 0AA", the phone 0113 000 0000, the email hello@spindle.example and the company line "Spindle Hi-Fi Ltd, Leeds" are placeholders (contact, footer, title and meta description name Leeds).
- Opening hours: Tuesday to Saturday 10:00 to 18:00, First Thursdays until 21:30 (contact).
- Prices: category prices From £320, £540, £450, £180 and £140 (shelf); bench prices £45, £35, £120, from £150, from £90 and collection within Leeds for £15 (bench); used gear £420, £260, £380 and £190 (second spin).
- Service area and terms: setup included within twenty miles of Leeds, travel charged at cost beyond that (shelf, faq); prices include VAT (footer).
- Guarantees: thirty days to live with a system, collection, a full refund or credit (trial, faq); a year's warranty on used gear (second spin, faq); bench turnaround of five working days (bench).
- Reviews: "Rated 4.9 by 1,800 listeners" and the three named quotes with districts: Hannah R. in Headingley, Martin O. in Otley, Priya S. in Chapel Allerton (opening, reviews).
- Listening room: two systems (Valve system, Horn towers, Headphone bar are the form options), free, sixty minutes, up to three people, time slots 11:00, 13:00, 15:00, 17:00 and a minimum booking date of 2026-12-03 (room).
- First Thursdays: free, twenty seats, tea at the interval, and the four dates and albums: Thu 6 Nov Kind of Blue (1959), Thu 4 Dec Blue Lines (1991), Thu 8 Jan Hounds of Love (1985), Thu 5 Feb Rumours (1977) (evenings). The first two dates are already past in December 2026.
- Stock claims: "Fewer brands than most shops", "Played every Saturday in our listening room", the Horn towers and Bench-built amp products (opening, shelf).
- Used items with year and specification: a 1979 amplifier at 2 × 45 W with new relays, a 1984 deck, a walnut standmount pair, a retubed valve headphone amp (second spin).
- Photos: the portraits and the listening man are stock photos of real people; their alt texts and the review names must be replaced together (opening, reviews).

## Known limits
- The booking form sends nothing and shows no thank-you line: it has no endpoint. Connect it to your own service. The minimum date `2026-12-03` is a fixed value to update by hand, like the old First Thursdays dates (6 Nov, 4 Dec).
- Without JavaScript the top bar does not hide on scroll and the footer wordmark and photos appear without their entry effect. The menu button still opens and closes the sheet (a native popover) and the questions still open (native `details` elements), but a link tapped in the sheet no longer closes it: the visitor closes it with the close button.
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later; older browsers, reduced motion and switched-off JavaScript show the finished layout. The pinned shelf, the first screen and the evenings track then become plain stacked blocks, and the CSS hover and focus effects still run. The top bar's grey fill on scroll needs the scroll motion; the bar still hides on scroll with reduced motion.
- The first screen is built on absolute positions inside a screen-high stage: on short or very narrow screens the heading, review block and model card can come close to the loudspeakers, so check it at 375 px and at low window heights after changing the text.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox older than 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Spindle left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #dfe2e6, `surface` #ffffff, `primary` or `on-surface` #121316, `secondary` #565b62, `tertiary` #d42e22, `quiet` #c9cdd3, `night` #17181b, `caption-dark` #a3a9b1. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__disc`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-chip`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
