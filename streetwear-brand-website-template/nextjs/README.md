# Scrawl: streetwear brand website template for Next.js

A one-page site for a streetwear or print-on-fabric label that sells limited drops and credits its artists, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the phone menu.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Nav`, `Process`, `Crew`, `Heavy`, `Fund`, `Drops`, `Faq`, `Contact`, `Footer` (`A` is the skip link) |
| `components/sections/Nav.tsx` | Also the only client component: phone menu sheet, bar that hides on scroll down |
| `styles/tokens.css` | Colours and fonts: start here to restyle |
| `styles/sections/`, `styles/scenes/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and the scene scripts (process strip, crew wall, hoodie tour, drop marker) |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` and its links in `Nav`.

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. The motion kit changes the DOM after load (`is-in` classes, letter spans, `--i` numbering), so keep those elements out of components that re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-playpen-sans`, `font-host-grotesk`, `font-playwrite-us-modern`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (drop calendar, artist credits, product claims, studio address and hours, contact details), the shop, sign-up and social links, and the Open Graph image (`data-8b-placeholder` marks them). The page has no form: doodles go to an email address. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Design: [8B](https://8b.com/).
