# AGENTS.md: kids clothing website template (Next.js)

One-page website for a children's clothing shop or small kidswear label that sells online and from a shop. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of the template is the reference for how the page looks and behaves.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-split`, `data-8b-items`, `data-8b-copies`, `data-8b-box`, `data-8b-bar`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with no reduced-motion preference and scripting on, and where `animation-timeline: view()` and `sibling-index()` exist.
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children, clones of the parade and the footer band (hidden from screen readers). Edit text and photos in the originals, never in the clones, and do not move those elements into components whose state changes their text or className.
- The menu is a native `popover` on `#navigation` with a `popoverTarget` button, and the questions are native `details`: keep them native.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Tumbli` is 6, `Bundles` is 7, `Say hello` is 9. Change the number whenever you change one of those words. The small name next to the logo mark is plain text, and the mark is three SVG capsules coloured by `--color-4`.
- Several animations are written for fixed counts: eight pieces in the opening heap, five sizes (each carries inline `--size-h`, `--size-focus` and `--sizes-div-size-bar-clippath-from`), five review cards (each with an inline rotate-from and a keyframe), three bundle cards and three coat names. Add or remove one and its animation CSS in `styles/scenes/` needs a matching rule; the four days of the drop, the parade and the three mending steps follow their lists.
- The capsule photo frames are CSS shapes (`m-capsule`, `m-capsule-2`) and the red bands, marker and line and the white dashed ring in the size, coat and mending sections are empty spans: recolour them through the `--color` variables in `styles/tokens.css`, not by editing the animation CSS.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, text on the red and dark panels), `--color-2` #141414 (text, primary buttons, dark panels), `--color-3` #5e5e5e (secondary text), `--color-4` #dd3019 (the one accent), `--color-5` #f2f2f2 (quiet surfaces), `--color-6` #e2e2e2 (hairlines), `--color-7` #a8a8a8 (secondary text on dark). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep the copyright notice in `LICENSE`, `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, phone, email, social, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`), in the section components and `app/layout.tsx`.
- Shop the drop button in the first screen (`Opening.tsx`): now `#drop`; the owner's online shop or new-arrivals collection URL.
- The four Shop links under the autumn drop days (`Drop.tsx`): now `#contact`; the collection page of each kind of day.
- The three Choose buttons on the bundle cards (`Bundles.tsx`): now `#contact`; the product or checkout page of each bundle.
- Get directions link in `Visit.tsx`: now a Google Maps search for Brighton; the Google Maps link of the shop.
- Instagram link in the contact details (`Contact.tsx`): now https://www.instagram.com/ (the handle shown is a placeholder); the owner's profile URL and handle.
- Delivery and returns, Gift cards and Free repairs links in the `Footer.tsx` Help column: now the FAQ and mending sections; the owner's own policy, gift card and repair pages if they exist.
- The form in `Contact.tsx` (fields `name`, `email`, `age`, `message`) sends nothing and posts to `#contact`. Formspree: `action="https://formspree.io/f/<id>"` and a `fetch` POST of `new FormData(form)`. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Tumbli (any letter case) and the favicon `app/icon.svg`.
- Photos (32, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Place and shop: "Brighton", "The shop on Example Street", a yellow shop in the North Laine with a fitting room and a height chart (metadata, shop, footer, FAQ).
- Ages and sizes: "ages one to ten" and five size bands with heights from 80 cm to 140 cm (opening, size line-up).
- Autumn drop: new pieces landing "on the third of October" and twelve priced pieces from £8 to £44.
- Bundles: First steps £58 for seven pieces, Nursery kit £96 for ten, Big school £128 for twelve, with their contents; "Swap any size free within sixty days" (bundles, FAQ).
- Fold-down hems: "four extra centimetres" held by one loose stitch, "most pieces last two summers" (size line-up, FAQ).
- Mending promise: free for life on anything with the label, "within a week", posted home at no cost, £5 credit for clothes brought back, the Brighton baby bank (mending, FAQ).
- Delivery and gift cards: orders before two leave the same day, free tracked delivery over £40, next-day for £5, gift cards from £10 that never expire (FAQ).
- Materials: organic cotton jersey washed at sixty degrees, needle cord, a shell "spun from used bottles" with taped seams, lambswool "knitted in the Scottish Borders".
- The coat story: Isla, Arlo and Wren with their winters, "Preston Park" and "a label for three names".
- Opening hours: Monday to Friday 9:30 to 17:30, Saturday 9:00 to 18:00 with "story morning at half past ten, with juice", Sunday 11:00 to 16:00.
- Reviews: Hannah (Hove), Tom (Lewes), Priya (Kemptown), Jo (Worthing) and Callum (Brighton) with their children's names and quotes.
- Address, phone, email and Instagram handle of the demo shop.
- Legal name "Tumbli Ltd" in the footer and the copyright line.
- Promise of a reply: "we answer within a day" and the thank-you line "We will write back within a day" (contact).

## Known limits
- Older browsers, reduced motion and switched-off JavaScript show the finished layout without the scroll motion: the days sit in a grid, the sizes and bundles at rest, the review cards tilted in a row (two columns under 1024px, one under 600px). The parade, the footer band and the turning logo mark stand still too. With motion allowed in an older browser or without JavaScript, the two dividers of the opening band stay hidden under their white cover from 760px up.
- Without JavaScript the bar does not hide on scroll and the parade and footer band are not cloned; the phone menu opens but stays open after a link is tapped until the button or Escape closes it. The menu button keeps the label "Open the menu" while open. The wheel smoothing runs only with a mouse or trackpad, motion on and a browser that plays the scroll motion.
- The message form sends nothing, and it shows no thank-you line (the `hello-form__done` paragraph stays hidden).
- The autumn drop, the coat stage and, from 760px, the mending stage are pinned and take the full screen height, and the pale grey start of the inkFill text is low contrast until it fills; check both on short landscape phone screens.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138, Safari 26.2 or Firefox 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Tumbli left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #141414, `secondary` #5e5e5e, `tertiary` or `accent-red` #dd3019, `neutral` #f2f2f2, `hairline` #e2e2e2, `caption-dark` #a8a8a8. Fonts: `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__chip`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-chip`, `.m-chip-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
