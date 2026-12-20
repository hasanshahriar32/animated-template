# Moonbite: food market website template for Next.js

A one-page site for a street food night market, food hall or weekend food festival: stalls, zones, entry and tokens, house rules and a trader application. It is a Next.js project (App Router, TypeScript, React 19) with no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the menu, the questions and the trader form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host or deploy the project to Vercel. For server features (a form handler, API routes), remove `output: 'export'` and use a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Nav`, `Opening`, `Lineup`, `Table`, `Zones`, `Passes`, `Graduates`, `Voices`, `Code`, `Faq`, `Visit`, `Footer` |
| `components/Motion.tsx` | Starts the motion script once after hydration |
| `styles/` | Colours, fonts and sizes in the tokens, then each section's layout and scroll animation |
| `lib/motion/` | The motion kit and runtime (smooth wheel, hiding bar, word splitting, measurements) |

The menu is a native `popover` and the questions are `details` elements, so they need no React state. Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` and its menu link in `Nav`.

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (recent Chrome, Edge, Safari and Firefox) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-primary`, `font-savate`, `font-asta-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (hours, prices, stalls, zones, stories, quotes), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the trader form in `components/sections/Visit.tsx`: it has no action address and sends nothing. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
