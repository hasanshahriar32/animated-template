# Kickstand: bike rental website template for Next.js

A one-page website for an e-bike or bike hire business with several pick-up stands and guided rides, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the menu and the booking form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel. To add server features (a booking handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Nav`, `Start`, `Fleet`, `Stands`, `Routes`, `Hire`, `Kit`, `Rides`, `Prices`, `Reviews`, `Faq`, `Contact`, `Footer` |
| `components/sections/Nav.tsx` | Also interactive: the full-screen menu and the bar that hides on scroll down |
| `components/ui/ContactForm.tsx` | The booking form: checks the fields and shows the thank-you line |
| `styles/` | Colours, fonts and sizes in the tokens file: start here to restyle; each section's layout and scroll animation in its own file |
| `lib/motion/` | The motion kit and the per-section scene scripts |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its menu links in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere each section shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text and numbers `data-8b-items` groups. Keep those elements in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-stack-sans-headline`, `font-stack-sans-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (bikes, prices, stands, routes, rides, hours), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the booking form in `components/ui/ContactForm.tsx` (it checks the fields and shows a line, but sends nothing). See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
