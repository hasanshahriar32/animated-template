# AGENTS.md: print shop website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a print and copy shop that takes walk-in and file-based jobs. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). No JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small motion kit. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed below.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The interactive parts and the names they rely on:
  - `components/ui/NavBar.tsx` (the header): the `is-open` and `is-tucked` classes, the `.nav__menu` button, `#nav-links`. It tucks the header away while a section whose first child is sticky fills the screen (the held poster, finishing and preflight stages).
  - `components/ui/OpeningJob.tsx` (opening tabs): each tab's `data-img`, `aria-controls` and the panel `id`, and each photo's `data-img`, come from one array item, so they stay in step; keep it that way.
- Selectors the scene scripts use in `lib/motion/scenes.js`: the opening (`.op-tab`, `.op-proof__clip`), poster, finishing, preflight and contact stage classes.
- The selection boxes (`.m-sel` in the poster stage and in `.cn-photo`) are CSS boxes the scene CSS moves to the photo's edges by class name: keep all eight parts of each (four `m-sel__e` edges, four `m-sel__h` handles). Keep the seven size items in the size row too: the poster scene's size steps and marker positions are fixed for seven sizes in the CSS.
- The scene CSS animates fixed counts by position: four finishing panels (`data-8b-fixed="4"`, each with its start offset in an inline style) and five colour bar squares on the preflight sheet (`:nth-of-type` rules). Extra items do not unfold or stamp in step; change the scene CSS too if you change those numbers.
- The Ready badges, the progress bars, the paper weights and the checklist ticks are drawn with CSS and inline SVG: recolour them through the CSS variables.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f7efe5 (page ground, header bar, card and table surfaces, form fields), `--color-2` #171513 (text, every border, the strip above the header, the finishing section and the footer), `--color-3` #ffc21f (yellow: buttons, icon buttons, active tab, selection handles), `--color-4` #ff6a3d (coral: the wordmark blocks, link hover fill), `--color-5` #8682f7 (violet: the paper section ground), `--color-6` #a9dcf6 (pale blue: the file checklist section ground), `--color-7` #bdf35f (lime: the recycled section ground, badges, hover rows), `--color-8` #57514a (muted text). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Start a job button in the first screen, the Quote buttons in the job panels (array in `components/ui/OpeningJob.tsx`) and the Quote a poster button: now `#contact`, the quote form; owner's target: your online ordering or quote page, or keep them on the form.
- The address link in the top strip (`components/ui/NavBar.tsx`): now `#contact`; owner's target: a map URL of your shop, or keep the anchor.
- The Send files icon in the header: now `#preflight`, the file checklist; owner's target: your file upload page, or keep the anchor.
- The quote form in `components/sections/Contact.tsx` (fields `name`, `email`, `job`, `quantity`, `date`, `notes`): now a mailto form action that opens the visitor's mail app with the demo address; owner's target: a form service (Formspree, Netlify Forms) or your own endpoint, or delete it.
- The name Shortrun (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (19, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Opening hours: Monday to Friday 8:00 to 19:00, Saturday 9:00 to 17:00, closed Sunday; "Open today 8:00-19:00" (top strip, contact, footer).
- Same-day rule: files in by 2 pm printed that day, "Same-day print!" (top strip, rail label, posters, questions).
- Founding year: "on Narborough Road since 2011" (footer).
- Job specs and prices: poster sizes A3 to A0 from £4 an A3, flyers from £28 for 250 A6, zines from £1.90 a copy, cards from £22 for 100, with paper weights and turnarounds (opening tabs).
- Counter prices and times: copies 8p a side, printing from a file 15p, scans £1, laminating £1.50, binding £3.50, large format £9; "while you wait", ten minutes, same day (counter).
- Proof policy: a printed proof on the real stock, free on runs of twenty or more and a pound otherwise; free double-sided on 500 or more flyers.
- Paper stocks and weights: bond 100 gsm, silk 170 gsm, recycled 120 gsm, matt board 350 gsm, kraft 300 gsm, colour card 240 gsm in eighteen colours (paper).
- Recent jobs: six invented jobs with quantities, sizes, days and times (jobs).
- Finishing limits: saddle stitching up to 64 pages, fold types, rounded corners on request (finishing).
- Delivery and layout terms: a bike courier inside the ring road the same evening, tracked post the next morning, small layout fixes free, new layouts charged by the half hour, rings ahead for runs over a thousand sheets (questions).
- Green claims: recycled or FSC-certified stock, toner cartridges returned, free notepads of fifty, offcuts collected every Friday by the school next door (recycled).
- File requirements: 3 mm bleed, 5 mm safe area, 300 dpi, PDF best, accepted formats (preflight, questions).
- Response promise: "We answer within two working hours" (contact).
- Footer: "© 2026 Shortrun Print & Copy Ltd. Prices include VAT.": put in your legal name and tax status.

## Known limits
- The poster scene holds the page for about two screens of scrolling at every width (a 300svh section around a 100svh stage), and the finishing and preflight scenes for about one and a half screens each on wide screens, so the page feels long.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the load-in, the crop, select and stamp effects, the scroll scenes and the smooth wheel are off and each section shows its finished layout: the poster wall at full size, the finishing panels flat, every check ticked. The header still hides on scroll down, and the hover transitions and the opening tabs still work.
- The quote form uses a mailto action: it opens the visitor's email program instead of sending anything, which does not work for visitors without one.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Shortrun left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #f7efe5, `primary` or `on-surface` #171513, `accent-yellow` #ffc21f, `accent-coral` #ff6a3d, `accent-violet` #8682f7, `accent-sky` #a9dcf6, `accent-lime` #bdf35f, `secondary` #57514a. Fonts: `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
