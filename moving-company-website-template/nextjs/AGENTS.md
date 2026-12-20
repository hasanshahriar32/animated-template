# AGENTS.md: moving company website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. One-page site for a moving company or removals crew: services, a fixed-price process, storage, areas served, reviews and a quote form.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with `prefers-reduced-motion: no-preference` and where `animation-timeline: view()` is supported; the script checks the same.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `We` is 2, `Move` is 4, `You in.` is 7, `Flats` is 5, `Houses` is 6, `Offices` is 7, `Pianos` is 6, `Studios` is 7, `Students` is 8, `Moves this season` is 17, `Survey` is 6, `Pack` is 4, `Carry` is 5, `Unpack` is 6, `Where to next?` is 14. It sets the font size of the giant words so they fit the width: update it whenever you change a word in the opening, the services, the moves heading, the process steps and the contact heading.
- Each tile in the areas wall has an inline `--areas-from`, its start slot in alphabetical order (0 to 17, each used once); an edited or added place needs it set again. The scene assumes tiles of equal height and 6, 4 or 3 columns by width.
- Counts the CSS and scenes are built for: six services rows, three moves cards (one view timeline each), four process steps, four crew photos and two bands, eighteen area tiles, four review sheets (one rule each).
- The slash, the bands, the stair circle and the grey cover that uncovers the red contact section are CSS, not images: recolour them through the colour variables. The slash polygons are repeated in the opening scene, so change them in both places.
- Colours and fonts are variables in `styles/` (tokens): `--color-1` #dedcd3 (grey page ground, text and button fill on the red sections, label bands, menu overlay ground), `--color-2` #eb2420 (signal red for giant headings, overlay links, the slanted edge in the move photos, the process progress rule; never body text), `--color-3` #b0141b (body text on the grey, buttons, nav mark, opening slash, even review sheets, the crew and contact sections), `--color-4` #1c1716 (dark ink for process and areas text, form field text, button hover sweep), `--color-5` #d2cfc4 (quiet fills: area tiles, form fields, photo grounds, odd review sheets). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the license header and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a quote buttons (`components/sections/Nav.tsx`, nav and phone menu), Get a free quote (`Opening.tsx`): now `#contact`; the owner's quote page, or keep `#contact` once the form is connected.
- Ask about storage (`Storage.tsx`): now `#contact`; the storage enquiry page. Join the crew (`Crew.tsx`): the jobs page or a hiring email. Ask about a long move (`Areas.tsx`): the quote page or a long distance page.
- The two forms in `components/sections/Contact.tsx` (quote fields `from`, `to`, `date`, `size`, `email`; checklist field `list`) post back to `#contact` and send nothing, with no thank-you line. Formspree: `action="https://formspree.io/f/<id>"` and a `fetch` POST of `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete them.
- The name Here/There (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (19, Unsplash: opening 2, moves 6, process 4, stairs 2, crew 4, storage 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "since 2011" (opening); "Fourteen of us, all employed" and the real living wage (crew).
- Prices: Flats from £340, Houses from £780, Pianos from £220, Students from £95, Offices "quoted per desk", Studios "quoted per piece" (services); storage "From £18 a week" (storage).
- Insurance and storage terms: "Insured to £50,000 as standard" and "Visits by appointment, seven days" (storage); goods in transit and storage covered to £50,000 (FAQ).
- Place and coverage: Edinburgh, the neighbourhoods in the moves cards, the eighteen area tiles and their counts such as "64 moves" for Leith; "Anywhere in Scotland and the north of England" (areas).
- Moves told as stories: the three routes, their facts and the oak dresser from 1974 (moves).
- Service promises: a fixed price agreed before anyone lifts anything, a quote within one working day, no subcontractors, beds built and "We leave when the kettle is on".
- Process details: boxes, paper and wardrobe cartons a week ahead or full packing the day before, a parking suspension arranged with the council (process, FAQ).
- Terms in the FAQ: booking four to six weeks ahead for weekends and month ends, packing in one day for most flats, the first hour of late keys free, single items quoted from a photo within the hour.
- Hours and status: phone Monday to Saturday, 7 till 7 (FAQ); the clock status "Vans out" (nav, footer).
- Reviews: four quotes with names and neighbourhoods (reviews).
- Hiring: "Hiring for spring" and its requirements (crew).
- Company and contact: "© Here/There Removals Ltd · 2026" (footer); the address, phone and email in the contact section and the menu overlay are placeholders.
- Equipment: a stair-climbing trolley on every van, banister and newel guards, a lookout on each landing (stairs).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout without it.
- The nav clock and status show a fixed 08:00 and "Vans out", as in the pure HTML and CSS version.
- The process track pins the page for the overflow of its four steps, and the review sheets and the reviews and FAQ headings are sticky, so on short screens such as a phone held sideways these sections need a lot of scrolling.
- The giant words and headings use the signal red `--color-2` on the grey ground at about 3.2 to 1 contrast, enough for large text only; body text stays dark red or ink.
- There is no `lib/motion/sections.js`: the page has no section scripts. The phone menu is a native popover and the FAQ uses `details`.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Here/There left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #dedcd3, `secondary` #eb2420, `primary` #b0141b, `on-surface` #1c1716, `surface` #d2cfc4. Fonts: `font-tiktok-sans`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
