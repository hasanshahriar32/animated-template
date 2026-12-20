# Velmont: car rental website template for Next.js

A one-page site for a premium car rental desk that delivers cars to the airport, hotels and homes, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot, at desktop and phone widths, and step by step through the menu, the rates switch, the questions and the booking form.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Fleet`, `Handover`, `Drives`, `Seasons`, `Included`, `Rates`, `Desk`, `Faq`, `Notes`, `Contact`, `Footer` |
| `styles/tokens.css` | Colours and fonts: start here to restyle |
| `styles/sections/`, `styles/scenes/` | Each section's layout and its scroll animation |
| `lib/motion/runtime.js` | The motion kit and the scene scripts |

The menu is a native `popover`, the rates switch is a radio group styled by CSS and the questions are `details` elements, so none of them needs React state. Text lives in the section components as plain JSX: edit it there. The three rate cards in `components/sections/Rates.tsx` come from the `PLANS` list at the top of the file. To drop a section, remove it from `app/page.tsx` (and its menu link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into spans and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-golos-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (fleet, prices, hours, address, team, reviews), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the booking form in `components/sections/Opening.tsx` (it checks the fields but sends nothing and shows no thank-you line). The day field also has a fixed earliest date (`min`): update or remove it. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts. Design: [8B](https://8b.com/).
