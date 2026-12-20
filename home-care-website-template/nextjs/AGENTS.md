# AGENTS.md: home care website template (Next.js)

One-page website for a home care agency that visits older people at home, as a Next.js 16 App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. The page has no client scripts of its own besides the motion runtime: the menu is a native `popover` and the questions are native `details`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with scripting, without reduced motion, and where the browser supports scroll-driven animations; the runtime checks the same.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children, and the tile copies in the same-faces section. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '6' }}` = characters in that display line, spaces included: `linnet` is 6. The footer wordmark and its blurred copy both carry it; set both to the length of the new name. The top bar wordmark is plain text with a yellow full stop.
- The eight section headings marked `data-8b-motion="hush"` carry `--hush-color-*-from` and `-to` (RGB numbers, 35 to 104 on light grounds, 255 to about 169 on the dark neighbourhoods section); they match `--color-2`, `--color-4` and `--color-8`, so change them with the palette.
- The two portraits in the same-faces section (`components/sections/Faces.tsx`): the slot tiles 11 and 22 (8 and 17 on phones) are where the portraits start, and the runtime makes the 55 tile copies from `data-8b-copies`. Keep exactly two portraits. The neighbourhoods (`Area.tsx`) have six rows with one timeline rule each (nth-of-type 1 to 6): a seventh row needs a new rule.
- The sun, dusk, glow, scrims, plus signs and dot glyphs are CSS and SVG, not images: recolour them through the colour variables. The pale yellow `--color-5` is the only accent and is meant for dark grounds and fills, never for text on white.
- Colours and fonts are variables in `styles/tokens`: `--color-1` #ffffff, `--color-2` #232323, `--color-3` #f3f3f2, `--color-4` #686868, `--color-5` #fbf3a4, `--color-6` #e1e1de, `--color-7` #cbcbc7, `--color-8` #a9a9a5. Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep the copyright notice (the one condition of the MIT license), `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Phone links (top bar, first screen, questions, closing photo, contact details, footer): now `tel:` to the placeholder number; the owner's number.
- Arrange a visit and Ask for a price: now `#contact`; the owner's enquiry or booking page, or keep `#contact` once the form is connected.
- Work with us (carers section, footer): now `#contact` and `#carers`; the owner's recruitment page or a jobs email, since the form is for families.
- Ask for a call back button over the closing photo: now `#callback`; keep it once the form is connected.
- The call back form (`components/sections/Contact.tsx`, fields `name`, `phone`, `for`, `message`) sends nothing and has no action: add the owner's form endpoint or service (Formspree or similar) or delete it. The thank-you and error lines are in its `data-ok` and `data-error`.
- Email links (contact details, footer): now `mailto:` to the placeholder address.
- Privacy notice, Complaints and Accessibility links in the footer: now `/privacy`, `/complaints` and `/accessibility`, which do not exist here; the owner's policy pages.
- The name Linnet Home Care (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (14, Unsplash: opening 2, day of visits 6, same faces 2, first week 1, visit notes 1, carers 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices and terms: £34 an hour on weekdays, £38 at weekends, prices include VAT, no contract and two weeks' notice, travel time never billed, free assessment at home.
- Visit rules: visits from 45 minutes, a call when a carer is more than fifteen minutes late, a review after two weeks.
- Place: Edinburgh and Leith, the six neighbourhoods Leith, Portobello, Morningside, Stockbridge, Corstorphine and Newington with carer counts of eleven, seven, nine, six, eight and five.
- Office: 1 Example Street, Leith, Edinburgh, the phone 0131 000 0000 and hello@linnet.example are placeholders; office hours 8am to 6pm every day and carers out from 7am to 11pm.
- Carers named: Aileen (weekday mornings, since 2017) and Tomasz (evenings and weekends, since 2020); their alt texts name them.
- Client and family: Margaret, her daughter Fiona in Bristol, and the five visit notes with weekdays, times and details.
- Service claims: the same two or three carers per person, a stand-in named the day before, an introduction over a cup of tea, a plan in the client's own words, family can read notes on their phone or by weekly email.
- Carer employment: salaried with guaranteed hours, no zero-hours contracts, paid travel time, four weeks of training.
- Funding and care: council funding, self-directed support, direct payments and private funding; medicines prompted, given and recorded; start usually within a week.
- Visit timetable: 08:00, 10:30, 12:30, 15:00, 18:00 and 21:00 with their activities.
- Response promise: "Someone from the office will ring you back today".
- "© 2026 Linnet Home Care Ltd" and "Home care across Edinburgh and Leith" (footer).
- Care regulator registration, inspection ratings, insurance and safeguarding statements are absent: add them only from the owner's real documents.

## Known limits
- The call back form sends nothing; it needs an endpoint or service.
- The scroll motion needs Chrome and Edge 138, Safari 26.2 or Firefox 159 or later and is off with reduced motion; then the finished layout shows, with the day cards as a grid and the two portraits side by side.
- On short screens the first screen keeps a minimum height of 600px (640px on phones) and the pinned stages (day cards, the two carers) can crowd the heading; check at 375px wide and about 600px tall.
- All fourteen photos load from images.unsplash.com and the fonts from Google Fonts; replace the photos and host the fonts to avoid external requests.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Linnet Home Care left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #232323, `neutral` #f3f3f2, `secondary` or `caption` #686868, `tertiary` #fbf3a4, `hairline` #e1e1de, `rule` #cbcbc7, `quiet-on-dark` #a9a9a5. Fonts: `font-radio-canada-big`, `font-bricolage-grotesque`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Carers.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn__dots`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__dots`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
