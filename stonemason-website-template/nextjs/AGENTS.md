# AGENTS.md: Bankermark stonemason site (Next.js)

Next.js 16 App Router project in TypeScript with a static export (`npm run build` writes `out/`). `app/page.tsx` lists the sections; each lives in `components/sections/`. The CSS is in `styles/` and is imported by `app/globals.css` in a fixed order, which is the cascade, so keep it. Run `npm run build` after every change: it type-checks and must pass. The original is the pure HTML and CSS version of the template; edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off` and `data-8b-fixed`. The CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (it sets `data-8b-live` on `<html>` before first paint, only with scroll-driven animation support and no reduced motion, hence `suppressHydrationWarning`) and `components/Motion.tsx`, which starts `lib/motion/kit.js` and `lib/motion/scenes.js` once after hydration.
- The motion kit rewrites the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Never render those elements from state that changes their text or className.
- Selectors used by code:
  - menu: `.nav-menu`, `.nav-overlay`, `.nav-overlay__close` (state in `components/sections/Nav.tsx`)
  - form: `.ct-form`, `.ct-status` (`components/ui/ContactForm.tsx`)
  - scenes in `lib/motion/scenes.js`: `.bk-step` (banker); `.wk-runway` `.wk-viewport` `.wk-track` `.wk-card` `.wk-photo` (work); `.lt-inscription` (lettering)
- The footer wordmark is two spans, "Banker" and "mark", sized by `style={{ '--len': "10" }}` in `components/sections/Footer.tsx`, the number of characters in the name: change both halves and the number together.
- The seven mason marks and the footer mark carry `data-8b-motion="cut"` and their path length in `--cut-length`. The mark on the process photo (`.bk-sign`) is drawn by the banker scene with its length fixed in `styles/scenes/banker.css`. Keep these as stroked paths inside their svg, and give a new mark its own `--cut-length` (the path's `getTotalLength()`).
- The inscription in `components/sections/Lettering.tsx` is three `.lt-line` spans: the scene adds two guide lines to each, `styles/scenes/lettering.css` times exactly three lines one after another (a fourth would stay still) and the runway is 210vh tall there.
- The work scene measures its track from the cards at load and on resize; after changing the number or width of cards, scroll through the section to check it.
- Each review pane in `components/sections/Reviews.tsx` takes its climb and tilt from inline custom properties on `.rv-item` (`--reviews-figure-rv-quote-translate-from-2`, `--reviews-figure-rv-quote-rotate-from` and a phone value); a fourth pane without them takes the first pane's values.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #e7e7e5 (light panels, text on the dark sections, the logo and call pills, the stone cards), `--color-2` #151614 (text on light panels, the dark buttons, the pill around Menu and Book a site visit), `--color-3` #0e100e (page background, the opening, the full-screen menu, the shade over the clients photo), `--color-4` #d9dcc4 (pale stone green: filled buttons, the Menu button, the mason marks, lettering prices and inscription, button hover fills), `--color-5` #555753 (grey text on light panels), `--color-6` #a2a69d (muted text and hairlines on the dark sections, the scratched colour of the inscription before it is cut), `--color-7` #fafaf8 (trade cards, badges, the frosted quote panes and form, the lime comparison card), `--color-8` #b39a7f (tan: the three small icons under the opening text and the mark on the process photo). Fonts: `--font-1` Host Grotesk, `--font-2` Source Serif 4. Body text needs 4.5:1 contrast, and with reduced motion the page must still read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` items (phone, email, form) and the Open Graph image in `app/layout.tsx`: put the real value in and delete the attribute; with no value, delete the row (no image: drop the `images` entry and set `twitter.card` to `summary`).
- "Book a site visit" in the nav, the opening and the footer points to `#contact`: use the owner's enquiry or booking page, or keep `#contact` once the form is connected.
- The "Call the yard" link, and the phone and email links in `components/sections/Contact.tsx` and `Footer.tsx`: `tel:` and `mailto:` with placeholder values; use the real phone number and email.
- "Ask about a repair", "Send us your drawings" and "Commission an inscription" in `components/sections/Trades.tsx`, and "Commission an inscription" in `Lettering.tsx`, point to `#contact` (the third trade card goes to `#lettering`): keep, or link a page per trade. "See recent work" in the opening goes to `#work`.
- The contact form (fields `name`, `contact`, `job`, `message`) sends nothing. In `submit()` of `components/ui/ContactForm.tsx` post `new FormData(form)` to the owner's service (Formspree or similar), or delete the form.
- The name Bankermark in any letter case, the favicon `app/icon.svg`, the title, the description and the Open Graph tags.
- The 17 Unsplash photos (opening 1, trades 3, stones 5, banker 1, work 4, lime 1, reviews 1, contact 1): `src`, `width` and `height` to the new ratio, `alt`, and CREDITS.md. All are stock photos of other masons' work; use the yard's own.

## Ask the owner for
All demo text; never invent it:
- Location and contacts: Corsham, Wiltshire, the yard address "1 Example Yard, SN13 0AA", phone 01249 000 000, yard@bankermark.example, and the hours (Monday to Friday 7.30 to 4.30, Saturday visits by appointment).
- Business details: "© 2026 Bankermark Stonemasons Ltd. Registered in England, no. 00000000." and "Seven masons at one banker" (opening, masons).
- Prices: house names and plaques from £380, memorials and headstones from £1,450, inscriptions by the letter.
- Service area and visits: teams across Wiltshire, Bath, Somerset and Gloucestershire; a free first visit and written quote within thirty miles of Corsham; a reply within two working days (questions, contact).
- Team: Tom Hearn, Ellie Pratt, Dan Okafor, Martha Vowles, Sam Beddoe, Ruth Allard and Josh Tanner with their roles, and the quote from the apprentice.
- Recent jobs: the Georgian terrace in Bath (42 cornice blocks, eleven houses, Grade I), St Bartholomew's tower (four pinnacles), the garden arch at Box (thirteen voussoirs, four days), the boundary wall at Lacock (sixty metres), with the years 2024 and 2025.
- Clients and quotes: Helen Marsh, James Okoro, Priya and Tom Hale, the jobs they name, and the quote about the repair costing a third of another quote and surviving two winters.
- Stones and sources: Bath stone from the mines, Portland, York stone, Ham stone, Welsh slate with their origins, and the extra list Purbeck, Hornton and Doulting.
- Process and promises: zinc templates, full-size drawings before any cut, the mason's mark on a hidden face, stone fixed in lime by the team that made it, consent drawings and method statements for listed buildings, mortars from hot lime.
- Timing: a memorial takes eight to twelve weeks from an approved drawing and the yard makes the churchyard application.

## Known limits
- Without JavaScript the Menu button does nothing and the form sends nothing; the question rows open natively. The footer links only four sections (trades, recent work, lettering, contact): the others are reached from the menu.
- The enquiry form is a placeholder: it resets and shows a thank-you line until you connect a service.
- In the work section the cards sit on a held stage (CSS sticky) for as much scroll as the track is wider than the window: about one screen at 1440 px, about 1.4 on a 375 by 667 phone.
- Photos are 500 to 1600 px wide stock images loaded lazily; the wall behind the reviews has no alt text on purpose.
- The three trade panels are fixed (`data-8b-fixed="3"`): `styles/scenes/trades.css` times the first two panels' shrink and the second and third photos' settle by `:nth-of-type`, so a fourth panel would stick without its motion.
- Without scroll-driven animation support (Firefox today) or with reduced motion, the scroll animations, the opening load-in and the smooth wheel are off: the trade panels follow one another, the inscription and the marks appear finished, the process steps show at full opacity and recent work is a row that scrolls sideways.

## Check
`npm run build` passes; test at 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; no console errors or hydration warnings in `npm run dev`; `data-8b-placeholder` and Bankermark left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #e7e7e5, `primary` or `on-surface` #151614, `night` #0e100e, `tertiary` #d9dcc4, `secondary` #555753, `muted-dark` #a2a69d, `surface` #fafaf8, `tan` #b39a7f. Fonts: `font-host-grotesk`, `font-source-serif-4`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/ui/ContactForm.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link` (inside: `.m-link__label`);
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
