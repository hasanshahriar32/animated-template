# Kurvo: fitness app landing page (Next.js)

A one-page site for a fitness training app with adaptive plans and coaching. Next.js App Router, TypeScript, static export, no runtime dependencies beyond React. Converted from the pure HTML and CSS version of the template, which it matches in look and behaviour.

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # type-checks and writes the static site to out/
```
Upload the contents of `out/` to any static host.

## Where things are
- `app/page.tsx`: the page, one component per section from `components/sections/`.
- `components/ui/NavBar.tsx`: the top bar (hides on scroll down, turns solid below the first screen) and the phone menu.
- `styles/` and `app/globals.css`: the CSS, in a fixed order. Colours and fonts are variables in the tokens file.
- `lib/motion/kit.js`, `lib/motion/scenes.js`: the scroll motion, started by `components/Motion.tsx`.
- `app/layout.tsx`: metadata and the motion switch.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-primary`, `font-tiktok-sans`, `font-geist`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish
Replace the placeholder email, phone, address, store links, prices, names and photos, and the name Kurvo. `AGENTS.md` lists what to keep, what to replace and what to ask the site owner for.

Photo credits are in `CREDITS.md`; the licence is in `LICENSE`. Design: 8B.
