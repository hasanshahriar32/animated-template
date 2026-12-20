# Pellbridge Rooms: auction house template for Next.js

A one-page website for an auction house or valuer, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. It has a sale calendar, lots, how to bid, free valuations, a specialist team, reader letters, questions and a contact form. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Sales`, `Lots`, `Hammer`, `Valuation`, `Results`, `Departments`, `Letters`, `Faq`, `Contact`, `Footer` |
| `components/Motion.tsx` | Starts the motion kit after the page loads |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and the per-section scene measurements |

The page has no client components of its own: the phone menu is a native `popover` and the questions are native `details`, so they work without React state. Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse the wheel scrolls smoothly; touch and keyboard scrolling are native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-roboto-serif`, `font-source-serif-4`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (sale dates, lots, fees, hours, staff, letters), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the form in `components/sections/Contact.tsx` (it sends nothing). See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Design: [8B](https://8b.com/).
