# AGENTS.md: mortgage broker website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

A one-page site for a mortgage broker or adviser who compares the whole market and books free calls. The pure HTML and CSS version of the template is a separate project: edit this one, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.switch__track` (switch). The menu and the call-back form are React state in `components/ui/NavHeader.tsx` and `components/ui/ContactForm.tsx`.
- The market chart: `components/sections/Market.tsx` draws 94 lines (`COUNT`), the bank's dark line is position 31 (`BANK`, also `data-bank` and `--market-bank`). Keep the three equal and below the count, and keep the count equal to the `<data>` value in the lead paragraph. The 94 also appears as text in the opening card, the method step and chip, the ledger and the offer checks: change them all together.
- The growth of the chart lines is timed in `styles/scenes/market.css` by `:nth-child` rules written for exactly 94 lines spreading out from the 32nd. With another count or bank position, rewrite those rules, or lines past the 94th stand still and the spread starts from the wrong line.
- The method scene is CSS written for four steps (`:nth-of-type` rules for the photos, the index dots and the step timelines): keep four steps with four photos and four dots, or add the rules with them.
- The switch section turns into a sideways strip only while the motion is on: `lib/motion/scenes.js` measures it and `styles/scenes/switch.css` makes the section one screen plus `--switch-distance` high. Each new panel needs a dot with the class `switch__dot`; the number of panels can change.
- The line chart in the offer panel draws with stroke-dashoffset on a polyline with `pathLength="1"`: keep that attribute if you redraw the line.
- `@utility container` in `styles/tailwind-theme.css` is deliberately empty: Tailwind has a utility named `container` that would otherwise override the template's own `.container` rule (`styles/layout.css`) and the sections' widths. Keep it.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, nav bar, footer card, call-back form card), `--color-2` #18181b (body text, dark buttons, advisers ground, the bank's line, switch dots), `--color-3` #62626b (secondary small text), `--color-4` #f4f4f5 (alternate ledger rows, FAQ ground, form fields), `--color-5` #ffb547 (amber glow, switch final ground, adviser specialities), `--color-6` #fc5f2b (ember: chart lines, bullets, step markers, badge icon), `--color-7` #120d0a (contact and footer ground, photo frame backing, offer panel), `--color-8` #a1a1aa (muted small text), `--color-9` #e4e4e7 (hairlines, field borders), `--color-10` #ffe3b3 (the cream centre of every glow). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a free call buttons (header, menu, first screen, included, offer, footer): now `#contact`; the owner's booking calendar URL (Calendly, Cal.com) if bookings happen there, or keep them on the call-back form.
- Call links (header, menu, FAQ, contact block, footer): now a `tel:` link; the owner's own number.
- The call-back form (`components/ui/ContactForm.tsx`, fields `name`, `phone`, `email`, `plan`, `time`) sends nothing: it checks the required fields, clears itself and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` before `form.reset()`, or delete the form.
- Privacy and Complaints links in the footer legal line: now `/privacy` and `/complaints`, which do not exist yet; the owner's own pages.
- See how it works link in the first screen: now `#method`; keep it.
- The name Keylight Mortgages (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (13, Unsplash: method 4, advisers 4, stories 3, offer 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Fee model: "Brokers can charge up to £995. Our fee is £0", the lender-paid fee of 0.35% to 0.45% of the loan, and a £495 fee for complex cases (included, offer, FAQ).
- Regulation: "authorised and regulated by the Financial Conduct Authority", the repossession warning and the buy-to-let note (footer): the wording must be true for the firm; no firm reference number is on the page.
- Market claims: 94 lenders, 41 of 94 who would say yes, 3 deals out of 94 (opening, market, method, included, offer).
- Example figures: borrowing up to £312,500, deposit £35,000 at 10%, a 30 year term, £1,486 a month at 4.29% fixed, valid until 14 January 2027, a couple earning £68,000 (opening card); £1,286 against £1,412 a month (offer); 4.29% and 3.94% fixed rates, a fix ending 31 March 2031, 7.49% standard variable (switch); a valuation on Thursday 10:30 and keys released at 12:04 (method chips).
- Service promises: a 20-minute call, a written figure within a day, an agreement in principle the same week, a soft search with no footprint, a call six months before a deal ends, offers in two to four weeks.
- Hours: calls from 8am to 8pm on weekdays and 10 to 4 on Saturdays (included, offer, contact).
- People: Hannah Moorcroft, Daniel Okafor, Raj Mistry and Ellie Varga, their specialities, 900 first-time buyers, twenty-two years and "61 years" between them; the portraits are stock photos.
- Client stories: Amira and Tom of Chapel Allerton, Jess of Kirkstall and Mei of Roundhay, the £38,000 and £212 a month results and their quotes.
- Reviews: "Rated 4.9 out of 5 across 1,240 reviews" (stories).
- Advice claims in the FAQ: deposit levels of 5%, 10% and 15%, two years of accounts for the self-employed: check them against the lender panel.
- Address, phone and email in the contact block, footer and FAQ; the city name Leeds in the tagline and contact.
- Legal line: "Keylight Mortgages Ltd" with the copyright in the footer: the owner's legal name.

## Known limits
- Without JavaScript the Menu button cannot open the overlay; the header links on wide screens and the footer links stay reachable. The questions are native `details` elements and open without it.
- The call-back form is a demo: it only checks the required fields, clears itself and shows the thank-you line.
- The switch section holds the screen for the whole sideways run of its panels: about 1,300 px of scrolling at 1440 px wide and 1,270 on a 375 px phone.
- The footer links to `/privacy` and `/complaints` do not exist on a static copy: point them to real pages.
- The CSS animates fixed counts: 94 chart lines around the 32nd and four method steps. Another lender count or a fifth step needs matching rules in `styles/scenes/market.css` or `styles/scenes/method.css`.
- Without scroll-driven animation support (Firefox today) and with reduced motion, the scroll motion and the smooth wheel are off and the page shows its finished static layout. The opening load-in still plays in Firefox and stops with reduced motion; the nav bar still hides on scroll.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`).

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` #18181b, `secondary` #62626b, `surface-soft` #f4f4f5, `accent-amber` #ffb547, `tertiary` #fc5f2b, `night` #120d0a, `caption` #a1a1aa, `hairline` #e4e4e7, `glow-cream` #ffe3b3. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Footer.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-badge` (inside: `.m-badge__icon`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
