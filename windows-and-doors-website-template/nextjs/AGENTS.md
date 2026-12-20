# AGENTS.md: windows and doors website template (Next.js)

One-page website for a window and door maker that surveys, makes and fits for homeowners. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The menu (native `popover`), the opening tabs (radio inputs) and the questions (`details`) need no React state, so there are no client components. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off`, `data-8b-enter` and `data-8b-copies`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only where CSS scroll-driven animations are supported and reduced motion is off; with reduced motion the page must read in full.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children, and copies of marked elements. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '19' }}` = characters in that display line, spaces included: `Measure. Make. Fit.` is 19, the words Wide and open are 10, `Lintel` is 6. Update each number to the new text's character count or the type will not fit its width.
- The range, workshop and opening scenes work on copies that the script makes from marked elements (`data-8b-copies` on the opening pane, the range rail and the workshop strip), and the range reads the list height from `data-8b-box`. Keep these attributes and keep the markup inside them free of ids, because copies drop them.
- The stepped heights come from CSS: the reviews use nth-child grid columns, the workshop cards use nth-child top margins and the contact photos nth-child heights. Keep `data-8b-items`. The range adapts to more or fewer products; keep three facts, four process bands, four glass entries (three layers are timed to them), three reviews, four workshop cards and four contact photos, or edit those rules in `styles/sections/` and `styles/scenes/`.
- The glass layers, the sheen, the grid lines and the mark in the buttons are CSS, not images: recolour them through the variables in `styles/tokens.css`. Each process band keeps its tilt in inline custom properties.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f2f3f3 (page ground, form fields, inactive tabs), `--color-2` #0e0f10 (text, the bottom navigation pill, workshop and footer grounds), `--color-3` #ffffff (cards, the survey form), `--color-4` #5d6064 (secondary text), `--color-5` #e2ec5c (the one accent: button fills, the chosen tab, the logo mark), `--color-6` #3a3c3f, `--color-7` #d7d9da (hairlines, photo frames), `--color-8` #a4a7ab (secondary text on dark grounds). Body text needs 4.5:1 contrast.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it. Keep the MIT notice in LICENSE.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a survey buttons (`components/sections/Nav.tsx`, the menu overlay, `Opening.tsx`): now `#contact`; owner's target: your online survey booking page, or keep `#contact` once the form is connected.
- Ask about links in the range (`Range.tsx`), Visit the workshop (`Workshop.tsx`), Start a project like this (`Feature.tsx`): now `#contact`; owner's target: a page for each product, your workshop visits page, your quote page.
- The survey form (`components/sections/Contact.tsx`, fields `name`, `phone`, `postcode`, `job`, `message`) sends nothing: it posts to `#` and nothing handles it. Add a client component with a submit handler that posts `new FormData(form)` to your service (Formspree or similar), or use Netlify forms, or delete the form.
- Call link in the Still unsure card (`Faq.tsx`): now a tel: link to the placeholder phone; use your office number in international form.
- The name Lintel (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (19, Unsplash: opening 4, range 5, glass 1, projects 6, workshop 1, feature 1, contact 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "Since 2009", "fourteen people in one Sheffield workshop", Jo in the office who "has booked our surveys since 2011".
- Location: Kelham Island, Sheffield, "made two miles away"; the workshop address, phone, email and company number are placeholders ("Unit 1, Example Works, Sheffield S1 0ZZ", 0114 000 0000, hello@lintel.example, 00000000).
- Lead times: sliding doors five weeks, sash windows seven, front doors four, steel screens six, roof lights five; "usually seven weeks from the day we measure"; "six to eight weeks" in the questions.
- Product claims: sliding doors "up to six metres wide", sashes on weights and pulleys, front doors "hung on three hinges and locked at five points", solid oak or insulated steel.
- Guarantee: "Guaranteed for ten years" on frames, glass, hardware and fitting, transferable to the next owner.
- Quote and survey terms: free survey, written quote within five working days, no follow-up call unless asked, "we reply within one working day".
- Fitting terms: usually a day or two, old frames taken for recycling, plaster made good, conservation area drawings prepared, owner needed only at the start and end.
- Recent projects: six jobs with places, years and specs. Project of the month: "Courtyard room, Nether Edge", three sliding panels, 5.4 metres of glass, two days on site.
- Reviews: Hannah and Tom Reyes, Priya Natarajan and Colin Marsh, with their jobs and districts. Glass range: Reeded, Obscured, Solar control and Low-iron, with their uses.
- Hours: Monday to Friday 8:00 to 17:30, Saturday 9:00 to 13:00. Company: "© 2026 Lintel Windows and Doors Ltd" and the registered company number; Instagram and Houzz links point to the sites' home pages.

## Known limits
- The scroll motion plays in browsers with scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers and reduced motion show the finished layout: the opening photo stays whole, the range is a plain list, the process bands are a stack, the glass photo stays clear.
- Without JavaScript the page loses the smooth wheel scrolling and the scroll-started lifts. The menu, the opening tabs and the questions keep working because they are native elements, but a menu link no longer closes the overlay.
- The survey form does not send anything, as in the pure HTML and CSS version. Connect it before launch.
- The feature stage is held at the screen height with a minimum of 620 px (680 px on phones); on shorter screens the bottom of the stage, where the card sits, is cut off while it is held.
- The photos load from a remote image service at fixed sizes; replace them with your own files and keep each frame's width and height so the layout does not shift.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Lintel left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #f2f3f3, `on-surface` #0e0f10, `surface-card` #ffffff, `on-surface-muted` #5d6064, `primary` #e2ec5c, `panel` #3a3c3f, `outline` #d7d9da, `on-dark-muted` #a4a7ab. Fonts: `font-stack-sans-headline`, `font-stack-sans-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__mark`, `.m-btn-2__mark`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bar`);
  - text links: `.m-link` (inside: `.m-link__label`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
