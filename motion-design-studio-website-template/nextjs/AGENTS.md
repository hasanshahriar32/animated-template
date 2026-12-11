# AGENTS.md: motion design studio website template (Next.js)

One-page website for a motion design studio that sells films, motion systems and social content to brands. Next.js 16 App Router, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animation plus a small motion kit in `lib/motion/`; no JavaScript libraries. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, word spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The client components: `components/sections/Nav.tsx` (solid and hidden header on scroll, phone menu overlay, Escape), `components/ui/IdleSection.tsx` (the tempo section, class `is-idle` while off screen) and `components/ui/ContactForm.tsx` (submit, thank-you line). Their ids and classes (`#site-nav`, `#menu`, `.nav__menu`, `.nav__close`, `.ct-form`, `.ct-status`) are what the CSS styles.
- Selectors the scene scripts use: `.pr-card` (practice), `.wk-title` (work), `.mt-step` (method), `.st-room` (studio).
- `style={{ '--len': 7 }}` = characters in that display line, spaces included: `inertia` is 7. The brand name appears as a wordmark in the footer (`.ft-word`): set `--len` to the length of your name.
- Headings, quote cards, the quote's picture pill and the photos carry `data-8b-motion` values (brake, streak, drift); the scene CSS and scripts find elements by classes such as `.pr-card`, `.wk-row`, `.wk-title`, `.wk-shot`, `.mt-step`, `.en-plan` and `.en-runner`. Keep them when you add or remove items.
- The method steps must stay `.mt-step` items inside `.mt-track` (any number works); the scene measures their positions and sets `--mt-run` on the section itself. The engagement rows read `data-pace`: sprint crosses early and waits, season follows the scroll evenly and laps runs three laps; the engage scene CSS has a rule for each of these three values only, so a runner with any other value stays at rest.
- The logo, the starburst, the orange dots, the runners and the plus signs are CSS or inline SVG, not images: recolour them through the CSS variables (`--color-5` is the orange). The orange light streaks in the statement pills, the buttons and the contact band are photos.
- Colours and fonts are variables in `:root` (`styles/tokens.css`): `--color-1` #f4f4f5 (page ground, and the nav bar once you scroll), `--color-2` #e3e3e5 (the two light cards, contact ground, photo placeholders, footer wordmark), `--color-3` #0c0c0d (text, dark cards, the tempo, lab and footer bands, the menu overlay, hairlines), `--color-4` #5f5f64 (small secondary text), `--color-5` #ff4d1a (the accent), `--color-6` #ffffff (the white pill button and text on dark surfaces), `--color-7` #7b7b80 (the quiet half of the opening statement and of the main quote), `--color-8` #a3a3a8 (small text on black cards, the dark bands and the footer). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Start a project button in the opening: now `#contact`; owner's target: your booking page (Calendly, Cal.com) or keep it on the brief form.
- See the work link in the opening: now `#work`; owner's target: keep it, or your showreel or portfolio page.
- Get in touch button in the header (`components/sections/Nav.tsx`): now `#contact`; owner's target: keep it, or your booking page.
- Book a sprint, Plan a season and Start a retainer links in the engagement plans (`components/sections/Engage.tsx`): now `#contact` for all three; owner's target: a booking page per plan, or keep them on the brief form.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `message`) sends nothing: it validates, shows the thank-you line and resets. Post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()` and keep the thank-you line, or delete the form.
- Instagram, Vimeo and LinkedIn links in `components/sections/Footer.tsx`: now the networks' home pages; owner's target: your own profile addresses.
- The name Inertia (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (26, Unsplash: opening 2, contact 1, practice 2, work 5, method 4, voices 3, studio 5, lab 6): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Studio profile: "Rotterdam, since 2017" (footer), "Fourteen designers, animators and editors in one Rotterdam room" (opening note), "Four of the fourteen who will work on yours" (studio).
- Services: motion systems, launch films, social content and the "one room" claim (practice cards, FAQ "What is a motion system?"), and the three tempos Glide, Snap and Pulse (tempo).
- Clients and projects: Kestrel Rail, Sable Audio, Offgrid Skate Co., Lumen Dance Company and Harbor & Vale Law with their project names, kinds and years 2025 and 2026 (work); the photos are stock images, not their work.
- Method and timing: "about six weeks for a launch film", two workshops, storyboards and motion tests, weekly reviews, masters, cutdowns and motion rules (method).
- Prices and durations: Sprint two weeks from €12,000, Season twelve weeks from €48,000, Always on from €9,500 a month (engage).
- Start times: "A sprint usually starts within three weeks of the first call, a season within six" (FAQ).
- Ownership and reach: files are yours "from the final invoice on"; most clients are elsewhere in Europe and in North America; workshops in person or remote, reviews always remote (FAQ).
- Team: Noor Visser, Joris de Wit, Lena Okafor and Tomas Brandt with their roles; the portraits are stock photos (studio).
- Reviews: Mara Lindqvist, brand director at Kestrel Rail; Ilse Brouwer, Sable Audio; Ruben Hale, Offgrid Skate Co. and the quotes themselves (voices).
- Lab: the six experiments and their claims, such as "forty seconds of shutter" and "Tail lights at a hundred and twenty" (lab).
- Reply time: "We reply within two working days" (thank-you line of the form).
- Contact: email, phone, street address and postcode in Rotterdam (contact).
- Legal: "© 2026 Inertia Studio B.V." and the company number "KvK 00000000" (footer): put in your legal name and registration number.
- Social profiles: Instagram, Vimeo and LinkedIn point to the networks' home pages (footer).

## Known limits
- Without JavaScript the Menu button on phones cannot open the overlay and the header links are hidden up to 860 px wide; the section links in the footer stay reachable.
- The contact form is a placeholder: it validates and shows a thank-you line but sends nothing until you connect a service.
- Without CSS scroll-driven animation support (Firefox today) every section shows its finished layout with ordinary scrolling: the opening statement, pills and starburst stand still, the method steps form a two-column grid without the playhead, and the runners of the plans rest at the end of their lines; only the opening buttons' rise and the tempo loops still play. With reduced motion on, those stop too; the bar still hides on scroll.
- Counts are fixed in the scene CSS: four practice cards and their dots, five work rows, four team portraits and the four crew columns (nth-of-type rules); an extra item stays still unless its rules are added.
- The method section is a sticky full-screen stage; on very short screens the photos and text of a step can be cropped by the stage.
- Fonts load from Google Fonts and all photos are hotlinked from Unsplash; swap in your own images for production.
- The quiet half of the opening statement and of the main quote use #7b7b80 (about 3.8:1 on the page ground), fine for large display text only; do not reuse it for small text.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Inertia left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #f4f4f5, `surface-alt` #e3e3e5, `primary` or `on-surface` or `night` #0c0c0d, `secondary` or `caption` #5f5f64, `tertiary` or `accent-orange` #ff4d1a, `white` #ffffff, `quiet` #7b7b80, `caption-on-dark` #a3a3a8. Fonts: `font-geist`, `font-tiktok-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__streak`, `.m-btn__label`, `.m-btn-2__streak`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3` (inside: `.m-surface-3__img`, `.m-surface-3__body`);
  - badges and tags: `.m-badge`, `.m-badge-2`, `.m-pill`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
