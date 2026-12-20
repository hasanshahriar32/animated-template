# Marram: riding school and livery yard template for Next.js

A one-page website for an equestrian riding school and livery yard, for riders, parents and horse owners, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and step by step for the menu, the FAQ and the form.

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
| `components/sections/` | One component per section: `Top`, `Opening`, `Statement`, `Grounds`, `Method`, `Herd`, `Rides`, `Livery`, `Clinics`, `Faq`, `Contact`, `Footer` (and `A`) |
| `styles/tokens.css` | Colours and fonts: start here to restyle |
| `styles/` | Each section's layout and scroll animation |
| `lib/motion/` | The motion kit, the scene scripts and the runtime |

The page has no custom script of its own besides the motion kit: the menu is a native `popover`, the FAQ uses `details`, and the enquiry form is a plain HTML form. Text lives in the section components as plain JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Top`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into spans and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface-dark`, `font-asta-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (prices, clinic dates, hours, address), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and the photos. The enquiry form in `components/sections/Contact.tsx` posts to the page itself and sends nothing: connect it to your form service. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
