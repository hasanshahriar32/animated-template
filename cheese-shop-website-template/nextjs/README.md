# Affina: cheese shop website template for Next.js

A one-page website for a cheese shop with its own maturing cellar: a counter list, a cellar tour, three milks, farms, tastings, a monthly club and a visit form. It is a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot, at desktop and phone widths, and click by click.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Navigation`, `Opening`, `Counter`, `Cellar`, `Milks`, `Cut`, `Farms`, `Tastings`, `Club`, `Faq`, `Visit`, `Footer` (and `A`) |
| `components/ui/` | The interactive parts: `NavShell` (bar, hide on scroll, full-screen menu) and `VisitForm` (checks the name and email, shows a line) |
| `styles/` | The design as plain CSS: colours and fonts in the tokens file, then each section's layout and animation |
| `lib/motion/` | The motion kit and the per-section scene scripts (cellar, farms) |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its menu link in `components/ui/NavShell.tsx`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-geist`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (prices, ageing times, dates, farms, hours, address), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the visit form in `components/ui/VisitForm.tsx` (it checks the fields and shows a line, but sends nothing). The tasting and club buttons open a mail program until you point them at a booking or checkout page. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
