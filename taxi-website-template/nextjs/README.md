# Landside: taxi and airport transfer website template for Next.js

A one-page website for a taxi firm that quotes fixed fares, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. It has a fare table, arrivals meeting points, three cars, drivers, regional trips, reviews, an FAQ and a booking form, in red and white with a checker motif. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Fares`, `Meet`, `Fleet`, `Hours`, `Drivers`, `Accounts`, `Regional`, `Reviews`, `Faq`, `Contact`, `Footer` |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/` | Each section's layout and its scroll animation, in the cascade layer `template` |
| `lib/motion/` | The motion kit and the runtime that starts it |

There is no client component to maintain: the phone menu is a native `popover`, the FAQ is native `details`, and the booking form posts to `#`. Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159 or later) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into spans and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-stack-sans-notch`, `font-stack-sans-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (fares, meeting points, cars, drivers, reviews, depot address), the phone, text and email, and the Open Graph image (`data-8b-placeholder` marks them), and connect the booking form in `components/sections/Contact.tsx`: it sends nothing. See AGENTS.md for the full list. The 15 photos load from Unsplash by address: host your own before launch.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
