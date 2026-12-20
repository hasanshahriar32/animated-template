# AGENTS.md: coworking space website template (Next.js)

One-page website for a coworking space or shared office building, for the freelancers, small teams and visitors who book desks, rooms and studios. Next.js (App Router, TypeScript, static export), no UI or animation libraries: the scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. It is the Next.js version of the pure HTML and CSS template, and looks and behaves the same. Every section is a server component: the phone menu is a native `popover` and the questions are `details` elements, so there are no client components of the template's own.

## Files
- `app/layout.tsx`, `app/page.tsx`: metadata, fonts, the page order.
- `components/sections/*.tsx`: one file per section (`Navigation`, `Opening`, `Rooms`, `Floors`, `Keys`, `Membership`, `Members`, `Programme`, `Around`, `Faq`, `Visit`, `Footer`, `A`).
- `styles/` and `app/globals.css`: the CSS, inside the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `lib/motion/kit.js`, `scenes.js`, `runtime.js`: the motion kit and scene scripts, started by `components/Motion.tsx`.
- `npm run build` writes the static site to `out/`.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part`, and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`, `data-8b-box`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- Motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the kit checks the same. With reduced motion the page must read in full.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `rooms` is 5, `questions` is 9, `mezzo` is 5. The wordmark in the first screen, the heading words "rooms" and "questions" and the footer wordmark carry it; update N whenever the text changes (the first screen counts the trademark sign too).
- The five floors, four plans and four members are counted by CSS: the floors' weight and meter rules are written per row (first to fifth), the plan stair uses nth-child margins (and each plan's `--membership-n` on phones) and the member pile uses each card's `--members-n` for its sticky top. Add or remove items only together with these rules. Each floor's resting weight is its inline `--vol`.
- The first screen reads its own measurements through the `data-8b-box` attributes (the strip and the stage), and the rooms track through `data-8b-box="rooms-track@section"`. The photo strip is eight panels, each with its own `--opening-i` number.
- The leaf shape (two opposite corners rounded) and the orange accent come from the `:root` variables `--radius-1`, `--radius-2` and `--color-6`; the meters and pills are CSS, so recolour them through the variables.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, and text on the ink panels), `--color-2` #1d1e22 (text, the ink second screen, the visit panel, the studio plan card and the sweep across a button on hover), `--color-3` #5a6271 (secondary text, captions and the thin giant headings), `--color-4` #eef0f6 (the nav bar, plan and member cards, feature chips and the footer band), `--color-5` #d3d9e4 (hairlines between floors, events and questions, badge outlines and the empty part of the floor meters), `--color-6` #ff5c39 (the one accent: main buttons, the filled part of the floor meters and the sweep on the white buttons of the form and the studio plan), `--color-7` #a9b1bf (secondary text on the ink grounds). Body text needs 4.5:1 contrast.
- The motion kit edits the DOM after load (`is-in`, split letters, `--i`): never render those elements from state that changes their text or `className`.
- Keep the copyright notice (the one condition of the MIT license) and the generator meta tag. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a day button in `Navigation` and Book a day pass button in `Opening`: now `#visit`; owner's target: your online booking or day pass page, or keep `#visit` once the form is connected.
- Plan buttons in `Membership` (Book a day, Buy ten days, Reserve a desk, Ask about studios): now `#visit`; owner's target: a checkout or enquiry page for each plan.
- Get directions link under the address in `Around`: now a Google Maps search for Ancoats, Manchester; owner's target: the map link of your own address.
- Book my free day button in the form in `Visit.tsx` (fields `name`, `email`, `day`, `work`) and the arrow button in the newsletter form in `Footer.tsx` (field `letter`): forms with action `#` that send nothing and show no thank-you line (the `hidden` status paragraphs carry the texts in `data-sent` and `data-error`). Connect a form service, for example Formspree (`action="https://formspree.io/f/<id>"`, or a `fetch` POST of `new FormData(form)`) or Netlify (`data-netlify="true"` and a hidden `form-name`), then show its thank-you message in a client component. Or delete the form.
- The name Mezzo (any letter case); the favicon `app/icon.svg`.
- Photos (29, Unsplash: opening 8, rooms 6, floors 5, keys 1, members 4, programme 1, around 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Prices: day pass £18 a day, ten days £150 to use in three months, resident desk £260 a month, studio from £780 a month, meeting rooms from £25 an hour, guests £5 at events (`Opening`, `Rooms`, `Membership`, `Programme`, the tax clinic badge).
- Size and capacity: four floors of an old cotton mill, a hundred and forty people from about thirty trades, twenty-two seats at the long table, forty desks on the quiet floor, nine phone booths, four meeting rooms for four to twelve people, studios for two to six, forty covered bike racks (`Opening`, `Rooms`, `Floors`, `Keys`, `Members`, `Faq`).
- Opening hours: every day 07:00 to 23:00, closed 25 December, a key for residents and studios at any hour, library rules on the quiet floor from nine to six (`Opening`, `Floors`, `Faq`, `Visit`, `Navigation`).
- Address and getting there: the placeholder 1 Example Street, Ancoats, Manchester M4 0ZZ, six minutes' walk from Piccadilly and two from the canal, a step-free entrance on Example Street, a lift to every floor and accessible toilets on the ground and second floors (`Around`, `Visit`, `Footer`, `Faq`); the phone 0161 000 0000 and hello@mezzo.example are placeholders too.
- Members named on the page: Nadia Haddad (type designer, since 2023), Omar Ruiz (app studio), Lena Kowalczyk (translator) and Sam Adeyemi (architect, since 2022) with their quotes and photo alt texts (`Members`).
- Events: the five November dates and times, titles and entry rules, including an accountant from the second floor and the terrace closing for winter on 27 November (`Programme`).
- Inclusions and rules: fast Wi-Fi, coffee, showers and towels, lockers, printing, Thursday lunch talks, dogs on Fridays (one per floor, never on the quiet floor), the roof terrace from April to November (`Keys`, `Floors`, `Faq`).
- Offers: "Your first day is on us" with photo ID and a show-round at nine, a guest once a month on ten days, four and eight hours of meeting rooms with a resident desk and a studio (`Visit`, `Faq`, `Membership`).
- Events hire: the ground floor seats sixty after 6pm, the roof forty in season, members pay what it costs to open up (`Faq`).
- Neighbourhood: the canal towpath, Cutting Room Square, Piccadilly and the Northern Quarter with their walking times (`Around`).
- Company and brand: "Mezzo Coworking Ltd" and "© 2026" in the footer, "The Mezzo letter, once a month" and the line about the first Monday (`Footer`).

## Known limits
- Without scroll-driven animation support (older browsers), with reduced motion or with JavaScript off, the page shows its finished layout without the scroll motion: the rooms become a grid, the plans stand as a finished stair, the member cards pile straight, the clips are open. The menu button, the questions and the CSS hovers still work (the nav's hide on scroll also keeps running with reduced motion); without JavaScript the nav never hides and the menu overlay stays open after a link is tapped until Close is pressed.
- The visit form and the footer letter form send nothing and show no thank-you line. Connect a form service before publishing.
- The giant thin headings (weight 200) are decorative and set in the secondary grey; they lose clarity on small screens, so keep them to one short word.
- The members cards pile on sticky tops; on very short screens the stack can cover the text of the card below until it is scrolled into place.

## Check
`npm run build` must pass. Test at 375 and 1440 px, with reduced motion on, and in a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout); console clean; `data-8b-placeholder` and Mezzo left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #1d1e22, `secondary` or `caption` #5a6271, `neutral` #eef0f6, `hairline` #d3d9e4, `tertiary` or `accent-orange` #ff5c39, `on-ink-muted` #a9b1bf. Fonts: `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Membership.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
