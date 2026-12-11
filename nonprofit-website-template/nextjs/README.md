# Spare Hour: nonprofit website template for Next.js

A one-page site for a volunteering network, charity or community group: open volunteer hours, causes, group offers, a donation picker and a sign-up form. It is a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot, at desktop and phone widths, and click by click.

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
| `components/sections/` | One component per section: `Nav`, `Opening`, `Hours`, `Causes`, `Saturday`, `Voices`, `Streets`, `Groups`, `Give`, `Faq`, `Contact`, `Footer` |
| `components/ui/` | The interactive parts: `GiveForm` (donation picker) and `SignupForm` (sign-up form). The phone menu and the hide-on-scroll bar live in `components/sections/Nav.tsx` |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and the per-section scene measurements |

Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-on-primary`, `font-host-grotesk`, `font-playwrite-us-trad`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (the organisation, figures, hours, place and contact details), the photos and the Open Graph image (`data-8b-placeholder` marks the placeholders), and connect the two forms in `components/ui/` (they check or acknowledge the fields and show a line, but send nothing and take no payment). See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
