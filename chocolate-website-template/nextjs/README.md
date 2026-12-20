# Merle Cacao: chocolate website template for Next.js

A one-page website for a bean-to-bar chocolate maker or chocolate shop with a counter, seasonal boxes and classes, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the phone menu and the questions.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Nav`, `Opening`, `Origins`, `Seasons`, `Rooms`, `Counter`, `Letters`, `Classes`, `Journal`, `Questions`, `Visit`, `Footer` |
| `styles/` | The template CSS, imported by `app/globals.css` in a fixed order |
| `lib/motion/` | The motion kit (`kit.js`, `runtime.js`) and the scene scripts |

Text lives in the section components as plain JSX: edit it there. This page has no section scripts: the phone menu is a native `popover` and the questions are native `details` elements, so they need no React state. To drop a section, remove it from `app/page.tsx` (and its menu link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. The motion kit changes the DOM after load: it adds `is-in` to revealed elements, splits `data-8b-split` text into spans and sets `--i` on `data-8b-items` children. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-kalnia`, `font-reddit-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (founding year, farms, box names and prices, counter menu, class details, reviews, address, phone, email), the photos and the Open Graph image (`data-8b-placeholder` marks the placeholders), and connect the contact form in `components/sections/Visit.tsx` and the newsletter form in `components/sections/Footer.tsx`: both use a `mailto:` action and store nothing. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
