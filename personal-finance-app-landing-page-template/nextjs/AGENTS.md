# AGENTS.md: personal finance app landing page template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-box` and `data-8b-copies`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children, copies of the weekday strip. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `allot` is 5. The footer wordmark is sized from it; update it with the name.
- The lane bars, goal progress lines and income bars are CSS, not images. Each lane reads its share from an inline `--share`, each goal its saved fraction from `--fill`, each month bar its height from `--v` against the plot's `--a` (the average). Change the numbers and these together.
- The sweep scene needs the `charge--idle` class on the rows that get struck and the `data-8b-box` attributes on the list and each row, which the script measures.
- The weekday strips of the check-in are built from the single strip in the markup (`data-8b-copies`); the seven weekday labels match the seven strips. The opening has four lane bands and the contact section four bars: the scene styles address them by position.
- Colours and fonts are variables in the tokens CSS in `styles/`: `--color-1` #040706 (near-black grounds, text on light grounds, lane fills and chips), `--color-2` #ffffff, `--color-3` #eef1ef (page background), `--color-4` #0d2520 (deep green grounds), `--color-5` #6bff9e (the one bright accent), `--color-6` #565e59 (secondary text), `--color-7` #1c7a4a (the Free lane fill and amount chip outlines). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- The phone menu is a native `popover` (`#nav-overlay`) and the questions are native `details`; `lib/motion/runtime.js` closes the menu when a link in it is tapped.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email): real value in, attribute out; no value, remove it.
- Start free button (opening), Get the app link (`SiteNav`, phone menu): now `#contact`; owner's target: the sign-up page or app store page, or keep `#contact`.
- Download for iPhone (`Contact.tsx`): now https://apps.apple.com/; Get it on Android: now https://play.google.com/store; owner's targets: the App Store and Google Play pages.
- The form in `components/sections/Contact.tsx` (fields `email`, `message`) posts to `#contact` and sends nothing, and its thank-you line stays hidden. Connect Formspree or similar (a client component with a submit handler), or delete the form.
- Write to us link (`Faq.tsx`) and the email link under the form: now `#contact` and a mailto link to a placeholder address; owner's target: the support address.
- The name Allot (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (11, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: "Plus is $4 a month" (opening, contact) and "$4 a month or $36 a year" (faq); "Free on iPhone and Android"; lanes and rules stay free.
- Lane example: a $3,240 paycheck split into Bills 48% $1,555, Everyday 27% $875, Goals 15% $486 and Free 10% $324.
- Safe to spend: "$46.80", "9 days to payday", "Shared with Maya", "Rent paid in full" and the October chart days.
- Rules: $1,555 to Bills, a Friday top-up to $220, round-ups of about $38 a month, "Fridays at 6 am".
- Subscriptions: nine named charges with prices and usage lines, "flags the ones you haven't touched in 60 days", "$863 a year", totals $118.93 and $46.95.
- Income chart: twelve monthly amounts from $1.6k to $6.8k, $48,000 in a year, $4,000 paid out on the first of every month.
- Reviews: Theo Marsh, Amara Jones, Lena Kowalski and their quotes and places. The portraits are stock photos of real people.
- Goals: Lisbon in May $1,240 of $1,800, a road bike $760 of $900, three months of rent $6,300 of $9,000.
- Privacy claims: read-only bank access that can be revoked, no ads and no data brokers, account data deleted within 30 days, backups included.
- Coverage: "More than 11,000 banks and credit unions in the US".
- Support and company: a person answers "within a day"; "made in Chicago" and "Allot Money, Inc." (footer); hello@allot.example is a placeholder.
- Plus features: steady pay, the subscription sweep, shared lanes for two and unlimited goals.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout without it; hover effects and the questions keep working.
- Without JavaScript the smooth wheel scrolling, the bar that hides on scroll, the word splitting and the weekday strips stop; the phone menu still opens, but tapping one of its links no longer closes it.
- The question form sends nothing and its status line stays hidden until you connect your own handler.
- In the sweep section the stage holds for 110vh on screens at least 901 px wide and 700 px tall; on shorter screens the scan runs while the list crosses the screen.
- The four bars at the bottom of the download section and the large footer wordmark are decorative and hidden from screen readers, so the name must stay in the copyright line.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138, Safari 26.2 or Firefox 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Allot left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #040706, `surface` #ffffff, `neutral` #eef1ef, `forest` #0d2520, `tertiary` #6bff9e, `secondary` #565e59, `moss` #1c7a4a. Fonts: `font-golos-text`, `font-stack-sans-notch`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-chip`, `.m-chip-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
