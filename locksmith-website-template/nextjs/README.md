# Bow & Bit: locksmith website template for Next.js

A one-page site for a family locksmith or key and security business: services, a night call-out line, house rules, reviews, a FAQ and a contact form. It is a Next.js project (App Router, TypeScript, React 19) with no UI or animation libraries. The scroll motion is CSS scroll-driven animation plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the menu, the FAQ and the form.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Services`, `Quote`, `Rules`, `Promises`, `Callout`, `Rekey`, `Reviews`, `Family`, `Faq`, `Contact`, `Footer` |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and the per-section scene measurements |

This template has no script of its own for the sections: the phone menu is a native `popover` and the FAQ is native `details`, so there are no client components besides `components/Motion.tsx`, which starts the motion kit. Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its menu link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome or Edge 138, Safari 26.2, Firefox 159 or later) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-beiruti`, `font-golos-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (founding story, people, prices, hours, reviews), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the form in `components/sections/Contact.tsx` (it posts to `#` and sends nothing). Fonts load from Google Fonts and photos are hotlinked from Unsplash: host your own files for production. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
