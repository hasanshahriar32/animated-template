# Creaseworks: custom packaging website, Next.js version

A one-page site for a custom packaging printer that makes boxes, mailers and tissue for small brands. This is the Next.js (App Router, TypeScript, static export) build of the pure HTML and CSS version of the same template. It looks and behaves the same.

## Run it
```bash
npm install
npm run dev      # local development
npm run build    # writes the static site into out/
```
Upload the contents of `out/` to any static host.

## Where things are
- `components/sections/*.tsx`: one file per section (navigation, opening, parcels, process, workshop, inside, materials, prices, samples, FAQ, contact, footer). Edit copy and photos here.
- `app/layout.tsx`: `<title>`, meta description and Open Graph tags. `app/icon.svg`: the favicon.
- `styles/` and `app/globals.css`: the original CSS, in its original order, inside the cascade layer `template`. Colours and fonts are variables in `styles/tokens.css`.
- `lib/motion/runtime.js`: the small motion kit and scroll scenes, started by `components/Motion.tsx` after hydration. There are no other page scripts: the phone menu is a native `popover` and the FAQ uses `details`.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-golos-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish
- Replace the demo text, prices, clients, address, social links, email and phone with your own (see AGENTS.md).
- The enquiry form sends nothing yet: point its `action` at your form handler.
- Replace the stock photos and update CREDITS.md.
- Keep the MIT license notice and the "Design: 8B" footer link unless you are asked to remove it.
