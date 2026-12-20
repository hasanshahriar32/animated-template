# AGENTS.md: fashion show website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One page for a fashion week that sells passes: `app/page.tsx` lists the sections, each is a component in `components/sections/`, the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-box` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The runway scene is written for five shows: its ranges are set per show (the first to the fifth list item) and the track's height comes from `--runway-steps`. Adding or removing a show means adding or removing its ranges and updating that number (`components/sections/Runway.tsx` and `styles/`).
- The street grid has six tiles placed by named grid areas (a to f), and each tile carries its own inline custom properties for the edge it slides in from; the centre photo's clip is computed from the same grid. Keep six tiles or rewrite the areas and the clip together.
- The manifesto rules are plain text split into letters (`data-8b-split="chars"`); each rule takes an equal share of the track, so rules can be added or removed. The graduate stair reads two measured positions through `data-8b-box`, one on the list and one on the second card.
- The orb mark, the lip arcs and the pass bullets are CSS shapes, not images: recolour them through `--color-8` and `--color-9` and the other colour variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff, `--color-2` #0b0b0c (text, buttons, black grounds), `--color-3` #f0f0f1, `--color-4` #66666b, `--color-5` #1a1a1c, `--color-6` #a4a4a9, `--color-7` #d4d4d8, `--color-8` #5b3cff (violet half of the orb, focus ring), `--color-9` #ff6a3d (orange half of the orb, the Free entry badge). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- The phone menu is a native popover (`popover`, `popoverTarget`) and the FAQ is native `details`: no script is involved, keep them native.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email, phone, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Get a pass buttons (navigation, opening, footer) and the Book Friday button in the graduate section: now `#passes`; owner's target: your ticket shop or booking page URL.
- Buy a day pass, Buy a week pass and Buy a student pass (`components/sections/Passes.tsx`): now `#contact`; owner's target: the checkout or ticket page URL of each pass.
- Send us your look link in the street section: now `#contact`; owner's target: an upload form, an Instagram tag or a mailto link.
- The contact form (`components/sections/Contact.tsx`, fields `name`, `email`, `topic`, `message`) and the programme letter form (`components/sections/Footer.tsx`, field `email`) send nothing: both post to `#`. Point `action` at your form handler or newsletter service, or delete them.
- Instagram, TikTok and YouTube links in the footer: now the home pages of the networks; owner's target: your own profiles.
- The name Kade Week (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (35, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Event dates and place: "8-14 March 2027 · Rotterdam", seven days from Mon 8 to Sun 14.
- Size: "Forty-one shows over seven days", "a foundation of twelve Rotterdam ateliers".
- Prices: Day pass €28, Week pass €120, Student pass €12 with a student card; the sale starts "on 2 February at noon".
- Ballot and access rules: half of every front row public, drawn "two days before" each show, one entry per day pass and one a day for a week pass, seat number by email.
- Shows and designers: Halyard, Noor Vos, Studio Eb, Oudehaven and Lyra Mensah with dates, times and venues; "Free entry" for the closing show on Crane Quay.
- Venues and capacities: Silo Hall 900 seats, The Ropewalk 400 seats, Pier 4 Cold Store 600 standing, Under the Bridge 300 seats, Crane Quay open air.
- Transport promises: a free water taxi between the five piers "every twenty minutes from noon", ten minutes on foot between Silo Hall and the Ropewalk.
- Graduates: Ines Okafor, Tomas Riedel, Mei-Lin Arts and Sanne de Wit, their fields and two invented schools, "twelve looks, ten minutes" each.
- Programme details: a talk on dead-stock fabric, fittings day, portfolio reviews, a Sunday sample sale at 11:00, a night market on the quay.
- Press and access: accreditation "closes on 22 February", step-free routes and accessible toilets at all five venues.
- Service promise: "answered within two working days"; the programme letter "one email a month until March, then one a day".
- Contact and legal: "Example Street 1, Rotterdam", "0000 AA Rotterdam", hello@kade-week.example, +31 10 000 00 00, "Kade Week Foundation".
- All photos are stock images captioned as the shows, venues and graduates; replace them with your own.

## Known limits
- The scroll motion runs in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout: the shows, manifesto lines and venues sit in normal rows, and the navigation stays at the top of the page instead of docking as a pill at the bottom.
- Both forms send nothing; a submit just posts the page to itself, so connect a form handler.
- On phones the Menu button opens a native popover overlay; the overlay does not close when a link in it is clicked unless the motion script runs.
- While the venue scroll motion runs, venue names rest in a pale grey (about 1.5:1 on white) and darken as they reach the middle, so they are decorative at rest.
- The held stages (shows, rules, street grid) make the page long; on short phone screens the runway looks and notes are smaller than on desktop.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean; `data-8b-placeholder` and Kade Week left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0b0b0c, `neutral` #f0f0f1, `secondary` #66666b, `night` #1a1a1c, `caption-dark` #a4a4a9, `hairline` #d4d4d8, `tertiary` #5b3cff, `accent-orange` #ff6a3d. Fonts: `font-radio-canada-big`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
