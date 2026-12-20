# AGENTS.md: sign company website template (Next.js)

One-page website for a sign painter, glass gilder and calligrapher who takes commissions and teaches classes, as a Next.js App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The page has no client components of its own: the menu is a native `popover` and the questions are native `details`. The scroll motion is CSS scroll-driven animations plus the motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this page is the reference for how it must look and behave.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-box`, `data-8b-bar`, `data-8b-off`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `Pellow` is 6, `Letters` is 7. The wordmark in the opening is two heading lines; change --len to the new line's length when you rename.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with `prefers-reduced-motion: no-preference` and scripting enabled, and only where CSS scroll-driven animations are supported; the script checks the same.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The block shade on the wordmark and on every section heading but the contact one is CSS text-shadow built from `--shade-from` and `--shade-to`; recolour it through those and the colour variables in `styles/`. The gilt pane, sheen, veil and chalk rule are CSS, not images.
- The motion CSS reads counts and order: four crafts pair with four photos by position, the work lanes use nth-of-type rules for three cards each, the studio uses nth-child rules for four photos, and the voices row reads its own measured width. Keep those counts, or edit the matching rules.
- Colours and fonts are variables in the tokens file in `styles/`: cream #f4e8d0 (page ground of the crafts, calligraphy, classes, questions and footer sections, and text on oxblood and ink), oxblood #8e2216 (display type, text on light grounds, the second screen, gilding, quotes, contact, primary buttons), ink #1d1411 (work, restoration and studio grounds, the gilt pane, photo cards, the far end of each block shade), gilt #dcae55 (the word on the glass pane, two shop names on ink, the shade a light button steps onto over dark grounds), paper #fcf6ea (nav capsule, form fields, secondary buttons, the Hello badge, text on primary buttons). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata, the copyright notice (the one condition of the MIT license) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Commission buttons in the nav, the menu, the opening ("Commission a sign"), the work section ("Ask about your sign"), the classes section ("Book a seat"), the studio section ("Plan a visit") and the footer: now `#contact`; the owner's target: a booking or enquiry page, or keep `#contact` once the form is connected.
- "Privacy and terms on request" link in the footer (`components/sections/Footer.tsx`): now `#contact`; the owner's target: a privacy and terms page.
- The form in `components/sections/Contact.tsx` (fields `name`, `email`, `job`, `wording`, `message`) sends nothing: it is a form with action `#` and method post, so after the browser checks the name and email it posts back to the page itself, as in the pure HTML and CSS version, and no thank-you line shows. Connect a form service (Formspree or similar) in the action, or delete the form.
- The name Pellow Letters (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (21, Unsplash: opening 2, crafts 4, work 6, gilding 1, calligraphy 2, restoration 1, workshops 1, studio 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and experience: "For fourteen years" of painting fascias and gilding windows (opening).
- Crafts and materials: sign enamel, gelatine size, 23½ carat water gilding, breathable mineral paints, pointed pen, broad nib and blackletter (crafts, gilding, calligraphy, restoration).
- Calligraphy prices: envelope addressing from £4.50, place cards from £3, table plans and menus from £140, certificates and scrolls from £45, vows and letters framed from £90, book plates and labels from £2.50, minimum order £60.
- Fascia prices and lead times: most fascias between £650 and £1,800, price fixed when the sketch is approved; four to six weeks ahead for fascias and windows, two months for wedding calligraphy (faq).
- Classes: the dates 7 Nov, 21 Nov, 5 Dec and 9 Jan, their titles, hours, prices of £145, £120, £185 and £145, the seat badges (2, 4, Full, 6), six people at one table, lunch from the bakery next door, private classes for two to six on weekdays.
- Work captions: the kinds of shop named under the six photos.
- Shopkeeper quotes: the four businesses, the named people (Mara Quist, Daniel Oyelaran, Priya Ashdown, Cath Byrne), the quotes, "nine winters on" and "a hundred and forty envelopes" (voices).
- Guarantees and ranges: gold on glass lasting "thirty years and more", work across Sussex and Kent, travel beyond twenty miles at cost, a reply within two working days with a sketch plan and a price.
- Location and hours: Hastings Old Town, "1 Example Street, Hastings TN34 0AA", "a minute up from the Stade", open Thursday to Saturday 10:00 to 17:00 or by appointment, the phone 01424 000 000 and studio@pellow.example as placeholders (studio, contact, footer, nav menu, title and description).
- Person and brand: Hettie Pellow, the name "Pellow Letters", the first-person voice ("I'm Hettie") and the portrait.
- Method claims: drawing and recording an old sign before cleaning, taking paint samples from sheltered corners, a full-size layout before any paint goes on (restoration, faq).
- Other lettering: mirrors, slate, chalkboards, fabric banners and cake boards (faq).

## Known limits
- The scroll motion needs CSS scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers, reduced motion and switched-off JavaScript show the finished layout without it: headings without the block shade, the four craft photos as a grid, the quote boards in a grid, smooth wheel scrolling off.
- The brush photo openings, the letter split in the contact heading and the nav hide on scroll need JavaScript. The menu opens as a native popover, but its links do not close it without JavaScript.
- The commission form sends nothing (see Replace).
- The voices row, the opening and the studio use long sticky stages, and tall text on short or very narrow screens can sit tight against the edges. Check each at 375 px after you change the copy.
- The photos load from Unsplash and the fonts from Google Fonts: replace both for a final site.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than the versions above shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Pellow Letters left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `cream` #f4e8d0, `primary` or `on-surface` #8e2216, `secondary` or `ink` #1d1411, `tertiary` or `gilt` #dcae55, `neutral` or `paper` #fcf6ea. Fonts: `font-besley`, `font-miranda-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - icon buttons: `.m-iconbtn`, `.m-iconbtn-2` (inside: `.m-iconbtn__bars`, `.m-iconbtn__cross`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
