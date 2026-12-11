# AGENTS.md: fitness app landing page template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`) of a one-page site for a fitness training app that sells adaptive plans and coaching. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template is the reference for how the page must look.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - the top bar and menu (`components/ui/NavBar.tsx`): `#nav` `#menu` `.nav-menu` `.menu__close` `.op-hero`
  - `scene:app` in `lib/motion/scenes.js`: `.ap-stage` `.ap-notes` `.ap-note` `.ap-view`
  - `scene:challenge`: `.ch-map` `.ch-dot` `.ch-points` `.ch-route` `.ch-svg--wide` `.ch-svg--tall`
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Strength` is 8, `Cycling` is 7, `HIIT` is 4, `Yoga` is 4, `Kurvo` is 5.
- The week chart (`components/sections/Curve.tsx`) is set by hand in two places: each day's bar height is its `--cv-h` (minutes divided by the longest day's 75), and the line over the bars is an SVG polyline with seven points (x = 50 + 100 per day, y = 400 × (1 minus --cv-h)). Change the minutes, --cv-h and the points together; the grid has seven columns.
- The five challenge checkpoints (`components/sections/Challenge.tsx`) are tied to the route: each label sits on it by `--ch-x` and `--ch-y` (percent of the 700 × 360 drawing), and the dot's rest place is the route's end. A moved checkpoint needs its --ch-x and --ch-y on the path.
- The app phone (`components/sections/App.tsx`) holds three views and three notes stand beside it: the app scene script spaces the view wipes and lights the notes by their counts, so keep three of each. The phone, the recovery ring, the corner tabs and the contact shade are CSS and SVG: recolour them through the variables in `styles/`.
- The four coach portraits overlap through nth-child rules written for four items.
- Colours and fonts are variables in the tokens file in `styles/`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social): real value in, attribute out; no value, remove it.
- Get the app buttons (top bar, phone menu, contact panel in `components/ui/NavBar.tsx` and `components/sections/Contact.tsx`): now `#get-app`, which scrolls to the plans in pricing; owner's target: App Store and Google Play links, or one page that sends each phone to its store.
- Start free, Try Pro free and Try Duo free (`components/sections/Pricing.tsx`): now `#get-app`; owner's target: the sign-up or checkout URL of each plan.
- Find my coach (coaches): now `#get-app`; owner's target: the coach directory or sign-up step. Join the hundred (challenge): now `#get-app`; owner's target: the challenge sign-up page.
- Bend my week (first screen) and the Coaching is in every paid plan link (coaches): now `#pricing`; keep, or point to the sign-up page.
- Write to us corner tab in contact: now a mailto to the placeholder email; owner's target: the support email or help-desk form.
- The name Kurvo (any letter case), the favicon, title and description in `app/layout.tsx` and `app/icon.svg`.
- Photos (13, Unsplash: coaches 4, app 1, disciplines 4, member-stories 3, monthly-challenge 1, run-clubs 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Size and reach: "Two hundred certified coaches" and "18,000 members".
- Product claims: the plan is reshaped every morning from sleep, soreness and the calendar; a coach "answers within hours"; sessions written for any equipment, every change shown and undoable.
- Disciplines: running, strength, cycling, HIIT and yoga in the description and "all five disciplines" in Pro, but four rows and a Pilates coach; 36, 28, 40 and 22 classes a week and "Six classes a week" on Starter.
- The demo week (Mon to Sun minutes), the Wednesday session "6 × 800 m", and the app figures in the phone (recovery 82, sleep 7 h 40, resting heart rate 52 bpm, the chat with "Coach Ama").
- Coaches: Marcus Hale, Ama Boateng, Lena Ortiz, Dev Malik, with stock photos. Member stories: Tomás Reyes, Nadia Karim, Ruth Miller, invented people with stock photos.
- The challenge: "The October hundred", 100 km in a month, rewards at 20, 40, 60, 80 and 100 km. Change the month and the rewards.
- Run clubs: free Sunday runs in London, Berlin, Lisbon, Toronto, Melbourne and Austin with meeting points and times.
- Prices: Starter $0, Pro $12 a month, Duo $19 a month for two, the 30 day free start, the tax note, cancel "in two taps"; plan contents.
- Contact: hello@kurvo.example, +44 20 0000 0000 and "1 Example Street, London EC2A 0ZZ" are placeholders; "A real person answers within one working day".
- Company: "© 2026 Kurvo Labs Ltd." in the footer.

## Known limits
- Without JavaScript the menu button (up to 900 px) cannot open the overlay; the footer links reach every section. The questions are native `<details>`.
- The page has no app store buttons or QR code: those buttons scroll to the plans until you add your links.
- The two crossed-out rows of the free plan are at 55% opacity, about 3.2:1 on the mint card.
- While the motion runs, on desktop windows shorter than about 660 px the held phone in the app section does not fit; on phones it takes about a screen of scrolling of its own.
- Without scroll-driven animation support (Firefox today) or with reduced motion, nothing animates and each section shows its finished layout. Hover effects and the hiding top bar stay.
- Four groups carry `data-8b-fixed`: the seven chart days, the four discipline rows, the five checkpoints and the three plans. Change those counts only with the matching CSS and drawing.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Kurvo left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #232323, `tertiary` #c5d8d8, `surface` #f2f4f5, `secondary` #8d91e6, `accent-lime` #d8f45f, `graphite` #444444, `sage` #a4c3bd, `mist` #c2c2c2, `caption` #4f5552. Fonts: `font-tiktok-sans`, `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/App.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-3__icon`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link` (inside: `.m-link__label`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`;
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-badge-3`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
