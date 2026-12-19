# AGENTS.md: custom packaging website, Next.js version

One-page site for a custom packaging printer that makes boxes, mailers and tissue for small brands. Next.js App Router, TypeScript, static export (`npm run build` writes `out/`). Made from the pure HTML and CSS version of the template, which is the visual and behavioural reference: the page must stay identical to it. No JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/runtime.js`.

## Files
- `components/sections/*.tsx`: the markup, one server component per section. `components/Motion.tsx` starts the motion kit after hydration.
- `app/layout.tsx` (title, meta, Open Graph), `app/page.tsx`, `app/icon.svg` (favicon).
- `styles/` and `app/globals.css`: the original CSS in its original order, inside the layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `.checks/behaviour.json`: steps for the behaviour comparison (phone menu, FAQ, enquiry form).
- Commands: `npm run dev`, `npm run build`. Upload the contents of `out/`, plus LICENSE and CREDITS.md.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part`, and every other `data-8b-*` attribute (`data-8b-items`, `data-8b-off`, `data-8b-enter`, `data-8b-box`): the CSS and the kit read them. The motion kit adds `is-in`, splits `data-8b-split` text and sets `--i` on item groups, so never render those elements from state that changes their text or `className`.
- The motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`; the script checks the same.
- The scenes read item counts and positions: the parcels scene has rules for exactly four rows, the opening strip, the swatch book and the sample tiles take offsets from each item's place among its siblings, and the materials, samples and contact scenes read measured boxes from `data-8b-box`. Add or remove items in the same pattern.
- Each sample tile keeps its own inline `--samples-li-samples-tile-rotate-from` angle; give a new tile one. The grid has three columns (two on phones) set by `--samples-cols`.
- The logo mark, the dashed proof outline, the dashed kit outline, the "Our box" square, the gatefold backs and the star icons are CSS and SVG, not images: recolour them through the colour variables; `--color-6` is the one orange spot colour.
- Hover panels, crease lines and the unfold effect are driven by `data-8b-motion` and the `m-btn`, `m-link` and `m-icon` classes; keep the classes when you change copy.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` page ground, `--color-2` white (sidebar, panels, form fields), `--color-3` text and primary buttons, `--color-4` small text, `--color-5` hairlines, `--color-6` orange spot colour, `--color-7` secondary text on the black screen. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the license notice and the `generator` meta in `app/layout.tsx`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (favicon, social, email, phone, form): real value in, attribute out; no value, remove the row.
- The three Get a quote buttons in the price rows (Starter, Shop, Season run) and the Order a sample pack button: now `#contact`. Ask the owner for a quote or checkout link, or keep them on the enquiry form.
- The enquiry form in `components/sections/Contact.tsx` (fields `name`, `email`, `product`, `quantity`, `message`) sends nothing: the browser checks the required fields and posting goes to `#contact`. Ask the owner for a form handler (the `action`, or a Formspree or Netlify endpoint), or delete it. The pure HTML and CSS version has no thank-you line either.
- The name Creaseworks, the favicon, `<title>`, meta description and Open Graph tags (`app/layout.tsx`).
- Photos (27 stock images): `src`, `width` and `height` to the ratio, `alt`, and CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: started in 2019 in a railway arch, nine people, two presses, one cutting table.
- Rating: 4.9 / 5 from 1,400 small brands since 2019.
- Prices: Starter run £2.40 for 50 boxes, Shop run £1.30 for 250, Season run £0.78 for 1,000 (printed mailer 22 x 16 x 8 cm), inside print 9p a box, sample pack £12 taken off the first order.
- Promises and times: dispatch in ten working days, printed proof in three days, one or two days on a tracked van in the UK, EU three days more, a reply within one working day, a named packer per order.
- Order limits: 50 boxes of one design and size, tissue and stickers from 100 sheets, 40 stock sizes, tissue at 17 gsm.
- Material and recycling claims: FSC certified board, soy or water based ink, paper tape, kraft 100% recycled, offcuts returned to the mill.
- Clients: Kiln Street Roasters, Hearth & Wick, Moor Botanics and Calder Bees with places, order sizes, quotes and first names (the photos are stock images).
- Print slot: "Next print slot: Monday 19 October" (sidebar status).
- Place and hours: Leeds workshop, Cross Green, 1 Example Street, Leeds LS9 0ZZ, Monday to Friday 8:00 to 17:00.
- Workshop details: digital presses, flatbed cutter, Pantone colour match, free artwork check.
- Legal line: "© 2026 Creaseworks Ltd. All rights reserved." (footer).

## Known limits
- Without scroll driven animation support, with reduced motion or with JavaScript off, the page shows the finished layout: stacked opening screens, open gatefold, flat swatch row and tiles, with no load intro and no arrival effects. Hover effects, the FAQ and the phone menu still work; without JavaScript a tapped menu link leaves the panel open until Close is pressed.
- Smooth wheel scrolling runs only with a mouse or trackpad and motion allowed.
- With the motion on, the order steps stretch to about 190vh beside the sticky photo, and the black screen at the top is held for 70vh. On short or landscape phone screens the sticky photo leaves little room for text.

## Check
`npm run build` passes (strict types), 375 and 1440 px, reduced motion on, console clean; `data-8b-placeholder` and Creaseworks left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f4f4f4, `surface` #ffffff, `primary` or `on-surface` #0c0c0c, `caption` #575757, `hairline` #d6d6d6, `secondary` #ff5527, `on-dark-muted` #a6a6a6. Fonts: `font-golos-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
