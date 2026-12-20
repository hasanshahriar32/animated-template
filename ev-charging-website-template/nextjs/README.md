# Plugstop: EV charging network website template for Next.js

A one-page website for an electric vehicle charging network that builds rapid chargers at shops, gyms and depots, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion runtime. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the menu, the FAQ and the driver tabs.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Hubs`, `How`, `Network`, `Plans`, `Hosts`, `Drivers`, `Towns`, `Faq`, `Contact`, `Footer` |
| `components/Motion.tsx` | Starts the motion runtime once, after hydration |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/` and `app/globals.css` | Each section's layout and its scroll animation, in a fixed cascade order |
| `lib/motion/runtime.js` | The motion runtime: smooth wheel, reveal marks, bay dot copies, nav hiding |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Nav`).

The menu on phones is a native `popover`, the FAQ uses `details`, and the driver tabs are radio inputs switched by CSS, so none of them needs client components.

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The runtime changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters, numbers `data-8b-items` groups and copies the bay dots. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-national-park`, `font-mozilla-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (network size, prices, hub names, contacts), the Open Graph image and the favicon (`data-8b-placeholder` marks them). The three forms (town finder, contact, newsletter) have no handler: the browser checks the fields and then reloads the page with the entries in the address bar, and nothing is sent. Connect them to your own form service. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
