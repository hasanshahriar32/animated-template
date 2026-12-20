# Winch: towing company website template for Next.js

A one-page website for a towing and breakdown recovery company, for drivers who need a crew on the road and fleets that need cover. Next.js App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot, at desktop and phone widths, and step by step for the menu and the questions.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Callout`, `Services`, `Coverage`, `Recovery`, `Plans`, `Crew`, `Fleets`, `Voices`, `Faq`, `Contact`, `Footer` |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and its scene script |

There is no client component to maintain: the top bar menu is a native `popover` and the questions are `details` elements. Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. The motion kit changes the DOM after the page loads (`is-in` classes, letter spans, `--i` numbers), so keep those elements in server components.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-primary`, `font-matangi`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (towns, arrival times, prices, plans, crew, quotes, address, phone), the contact details and the Open Graph image (`data-8b-placeholder` marks them). The postcode checker and the contact form send nothing, as in the pure HTML and CSS version. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
