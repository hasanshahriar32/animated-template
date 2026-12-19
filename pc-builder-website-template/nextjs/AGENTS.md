# AGENTS.md: pc builder website template (Next.js)

One-page website for a custom gaming PC builder who sells hand-built rigs by spec call. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There is no client component: the phone menu is a native `popover` and the questions are native `details`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`, and every other `data-8b-*` attribute (`data-8b-bar`, `data-8b-off`, `data-8b-fixed`): the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `Caldera ®` is 9, `Ready to play?` is 14. Update it when you change the text (the wordmark in the opening and the closing line in the footer).
- The ring of eight cards in the opening is sized in CSS for exactly eight cards (each is turned by one eighth of a turn), and each card carries its own `--i` and `--lean`. Keep eight cards or change the angle in the opening CSS.
- The builds deck is built for six cards (a count in the section CSS and the scroll length), the process ruler for five steps (the pin length and the tick spacing) and the tiers fan for three cards, with the middle one still. Match the counts, or edit those values.
- The promise tiles read their start offsets from inline custom properties (`--promise-article-pm-tile-...`). Keep them on a new tile, or it starts at the default offset. The red glow, the arcs and the lit rings are CSS gradients, recoloured through the `--color` variables.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #eceef1 (page ground, light sections, fields, question rows), `--color-2` #0a0a0c (text on light grounds, dark panels, the navigation pill, build cards, the middle price card), `--color-3` #d42f0e (the one hot accent: main buttons, ticks, the process cursor, focus outlines), `--color-4` #565961 (secondary text on light grounds), `--color-5` #f5f6f8 (text on dark panels and on the accent), `--color-6` #a2a5ad (secondary text on dark grounds), `--color-7` #1a1b20 (raised dark surface), `--color-8` #d5d8de (hairlines, field borders), `--color-9` #5b2cf0 (violet in the conic light and the warranty ring), `--color-10` #22c4ff (cyan in the same light), `--color-11` #ffffff (tiles and cards on light grounds). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata, the license notice and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Spec my rig buttons (`components/sections/Nav.tsx`, `Opening.tsx`), Book a spec call buttons (the phone menu, the questions card), the three tier buttons (Start with Starter, Spec a Main rig, Plan a Flagship): now `#contact`; the owner's target: a booking page for spec calls, or keep `#contact` once the form is connected.
- See recent builds and Meet the bench buttons in the opening: now `#builds` and `#bench`; keep, or point to a gallery or a team page.
- The phone link in the questions card (a `tel:` link to a placeholder number) and the email link in the Direct block of the contact section (a `mailto:` link to a placeholder address): the owner's own.
- The form in `components/sections/Contact.tsx` (fields `name`, `email`, `budget`, `games`, `message`) sends nothing: the browser checks the required fields and posts to `#contact`. Connect your own handler (Formspree or similar, a `fetch` POST of `new FormData(form)` from a small client component), or delete the form.
- The name Caldera Rigs (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags.
- Photos (39, Unsplash: opening 8, builds 6, bench 7, glass 2, process 5, promise 1, players 4, contact 6): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: starting prices $1,450 (Starter), $2,800 (Main rig) and $4,900 (Flagship), the budget options in the form (tiers, contact).
- Warranty and returns: three years on parts and labour, a free yearly service, a 30 day return for a refund less return shipping (promise, opening).
- Timing: about three weeks from call to doorstep, a day by day schedule, shipping in about two, three or four to five weeks, 48 hours of burn-in (process, tiers, opening).
- Founding and team: building since 2019, six builders, a six-person workshop in East Austin (opening, footer, page title and description).
- Address, phone, email, hours: 1 Example Street Austin, TX 78700, +1 (512) 000-0000, bench@caldera.example, weekdays 10:00 to 18:00 CT and Saturday by appointment (contact, faq).
- Service area: shipping anywhere in the continental US, home setup and pickup within 60 miles of Austin (process, tiers, promise, faq).
- Terms: a 30% deposit once the parts list is approved, a free spec call, a free check-up for upgrades (faq).
- The six builds: names, owners' stories, specs such as 23 dB, 10 L, 128 GB and 4K 240 Hz (builds).
- Test report readings: CPU 71 °C, GPU hotspot 78 °C, idle noise 24 dB (promise).
- Customers named on the page: Marcus Bell in Houston, Diego Alvarez in San Antonio, Sam Okafor in Denver and Jess Moreau in Austin, their messages and rigs (players); the portraits are stock photos of real people.
- Parts and options: Gold rated power supplies, eleven sleeving colours, 2 TB, 4 TB and 32 GB or 64 GB configurations, matched memory kits (bench, glass, tiers).
- Legal name and notice: "Caldera Rigs LLC" and "© 2026" (footer); the Instagram, YouTube and Discord links point to the home pages of those sites.

## Known limits
- The scroll motion needs Chrome and Edge 138, Safari 26.2 or Firefox 159 or later, JavaScript on and no reduced motion setting. In other cases the page shows the finished layout without the scroll motion: the ring is still, the builds and process are plain lists, the glass window stays small.
- The form sends nothing, and no script handles it: the static host may answer the post with an error page, and the thank-you line stays hidden.
- The nav hide on scroll, the smooth wheel scrolling and the section reveals need JavaScript. With JavaScript off the bar stays in place and the FAQ and links work; the phone menu opens and its Close button works, but tapping a link in it leaves the menu open over the page.
- Several dark panels use small grey text on near-black grounds (the pills, the part notes, the build card lines); check the contrast after you change the colour variables. The held screens (builds, glass, process) are tall on phones and short screens, so test them at 375 px and in landscape.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Caldera Rigs left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #eceef1, `primary` or `on-surface` #0a0a0c, `tertiary` #d42f0e, `secondary` #565961, `on-dark` #f5f6f8, `on-dark-muted` #a2a5ad, `night-raised` #1a1b20, `neutral` #d5d8de, `glow-violet` #5b2cf0, `glow-cyan` #22c4ff, `surface-card` #ffffff. Fonts: `font-golos-text`, `font-stack-sans-notch`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn-3__label`, `.m-btn__icon`, `.m-btn-2__icon`, `.m-btn-3__icon`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__glyph`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
