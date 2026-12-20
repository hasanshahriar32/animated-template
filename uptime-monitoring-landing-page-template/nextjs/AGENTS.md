# AGENTS.md: uptime monitoring landing page template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an uptime monitoring and on-call service for small software teams. The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit; there is no section script to port, the phone menu is a native `popover` and the FAQ uses native `details`. Run `npm run build` after every change: it type-checks and must pass. This is the same page as the pure HTML and CSS version; edit one of the two, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off`, `data-8b-fixed`, `data-8b-copies` and `data-8b-box`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). The kit edits the DOM (`is-in` classes, letter spans, `--i` on item groups): do not move such elements into components whose state changes their text or className.
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `Quietpage` is 9. The footer wordmark needs `--len` 9 on the word and `--footer-len: 9` in the footer scene CSS in `styles/`; change both when the name changes.
- The 16 cities sit on the ring by their inline `--i` and the ring's `--rg-n: 16`; keep `--rg-n` equal to the number of cities and renumber `--i` from 0. The red cities in the scroll motion are the 4th and 5th items, set by position (`nth-of-type` 4 and 5) in the regions scene CSS, so changing which cities fail means changing those two rules, not only the markup.
- The monitor index is built from the five card names (`data-8b-copies`): keep one name element per card. The setup cards stack by their inline `--su-i` (0 to 2).
- The 90 day strips are CSS gradients; a red or amber day is a mark placed by its inline `--day` (0 to 89), and its note uses the same `--day`. The zoom centres on the mark with `data-8b-box="status-mark@section"`: move that attribute with the red day. The opening panel keeps five steps after the rail and five log rows, and the sheet marks carry `data-op-stage` values the CSS reads.
- The logo mark, ring, strips, graph and rota bars are CSS and inline SVG, not images. Recolour them through the colour variables, keeping the status colours (up, down, warning) distinct.
- Colours and fonts are variables in `styles/` (tokens): `--color-1` ink #0a0a0b, `--color-2` paper #ffffff, `--color-3` quiet grey #8c8c8c, `--color-4` secondary text #595959, `--color-5` the one accent #ffe500, `--color-6` grey grounds #e6e6e6, `--color-7` raised dark panels #161617, `--color-8` dark hairlines #2c2c2e, `--color-9` status up #22d37a, `--color-10` status down #ff5a47, `--color-11` status warning #ffaa2b, `--color-12` focus and APIs marker #3d6df2, `--color-13` cron marker #b48cff, `--color-14` light hairlines #d0d0d0, `--color-15` ports marker #ff7ad9. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, form): real value in, attribute out; no value, remove it (no image: drop the Open Graph image in `app/layout.tsx`, set the Twitter card to `summary`).
- Start free button (`components/sections/Nav.tsx`) and Start monitoring free button (`Opening.tsx`): now `#pricing`; owner's target: the sign-up or free trial URL.
- Create a free account, Try Team for 14 days and Talk to us buttons (`Pricing.tsx`): now `#contact`; owner's target: a sign-up URL per plan, and a sales or booking link for the last one.
- The email link in `Contact.tsx`: now a mailto link to a placeholder address.
- Privacy, Terms and Data processing links in `Footer.tsx`: now `#contact`; owner's target: the legal page URLs.
- The contact form in `Contact.tsx` (fields `name`, `email`, `team`, `message`) posts to `#` and sends nothing: the browser checks the two required fields and that is all. Set `action` to the owner's form endpoint (Formspree or similar), or delete the form.
- The name Quietpage (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (5, Unsplash: on-call 1, stories 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Service claims: "16 cities every 30 seconds", "confirms each failure from a second region", "Set up in four minutes", "Free for your first ten monitors" (Opening, Regions, Setup, metadata).
- The replay: checkout-api, incident 214, "POST /v2/checkout returns 502 in Frankfurt and Paris", times 02:14:06 to 02:17:18, "resolved in 3 min 12 s", on-call Priya Dalgaard (Opening).
- Region list: 16 airport codes and cities from IAD to GRU, with Paris and Frankfurt as the failing pair (Regions).
- Monitor details: intervals, sample requests, readouts such as 412 ms and 23 days left, "30, 14 and 3 days ahead", the domain renewal "14 Jan 2027" (Monitors).
- On-call: names Maya, Jonas, Priya, Tom and Ana, the weekly rota and ladder times 0, 5, 10, 15 and 25 minutes (Oncall, Setup).
- Status page sample: brand "Ledgerly", uptime 99.99, 99.97, 99.98 and 100 percent, "14 Mar · partial outage, 11 min" (Status).
- Customers: Lena Halvorsen (Tallybook), Thandi Mokoena (Routewise), Mira Lindqvist (Pollen Health), Daniel Asante (Brightfold), their quotes and facts; the photos are stock (Stories).
- Alert channels: "Twelve ways", "SMS in 40+ countries", the 12 named channels (Integrations, Faq).
- Prices and limits: Free $0, Team $24 per month, Business $79 per month, their monitor counts and check intervals, the "14 days" trial, "cancel in two clicks" (Pricing).
- FAQ promises: "a single 8 MB binary", data in "Frankfurt and Stockholm", results kept "for 13 months", "Nothing breaks" over the limit (Faq).
- Place and hours: "Copenhagen time", replies "within one working day", the office address and company name (Contact, Footer).
- Footer: "© 2026 Quietpage ApS" and "software teams of two to twenty".

## Known limits
- The contact form sends nothing and shows no thank-you line.
- Older browsers, reduced motion and switched-off JavaScript show the static layout without the load and scroll motion: the replay panel stays on its start, the regions ring is still, the monitor index is not made, the stories sit in a grid, the setup cards stack and the footer has no wordmark. The phone menu is a native popover; following a link in it leaves it open until the close button.
- The regions ring, the stories track and the setup cards are held by CSS sticky stages; on screens under 640 px tall the first screen is not held and the other stages leave less room.
- Photos load from Unsplash and fonts from Google Fonts at view time; replace the photos with your own files and host the fonts if you need no third party requests.
- The second sentence of each heading is dimmed to about 58 percent of its colour, and the grey step and region labels are small: check contrast when you change the palette.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Quietpage left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #0a0a0b, `surface` #ffffff, `caption` #8c8c8c, `secondary` #595959, `tertiary` #ffe500, `neutral` #e6e6e6, `panel` #161617, `line-dark` #2c2c2e, `status-up` #22d37a, `status-down` #ff5a47, `status-warn` #ffaa2b, `focus-blue` #3d6df2, `marker-cron` #b48cff, `line-light` #d0d0d0, `marker-ports` #ff7ad9. Fonts: `font-beiruti`, `font-mozilla-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__arrow`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link` (inside: `.m-link__label`, `.m-link__arrow`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge` (inside: `.m-badge__dot`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
