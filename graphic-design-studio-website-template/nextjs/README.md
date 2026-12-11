# Misprint: graphic design studio website, Next.js version

One-page website for a graphic design studio with its own risograph print room, as a Next.js project (App Router, TypeScript, static export). It looks and behaves like the pure HTML and CSS version of the template.

## Run it
```bash
npm install
npm run dev      # development server
npm run build    # static export into out/
```
Upload the contents of `out/` to any static host.

## Where things are
- `app/layout.tsx`, `app/page.tsx`: the page shell (title, meta tags, fonts) and the order of the sections.
- `components/sections/*.tsx`: one server component per section (nav, opening, work, method, make, process, print room, studio, voices, faq, contact, footer). All text lives here.
- `components/ui/NavBar.tsx`: the navigation as a client component: hide on scroll down, phone menu overlay, Escape to close.
- `components/ui/ContactForm.tsx`: the contact form as a client component: browser validation, thank-you line, reset.
- `styles/`, `app/globals.css`: the CSS of the pure HTML and CSS version, in a cascade layer. Colours and fonts are variables in the tokens file.
- `lib/motion/kit.js`, `lib/motion/scenes.js`: the scroll motion and the scene scripts (opening, work row, process, studio). `components/Motion.tsx` starts them after hydration.
- `.checks/`: step files and screenshots for comparing this build with the original.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-schibsted-grotesk`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish
- Replace the placeholders (email, phone, form action, favicon, og image) and the twelve stock photos; update `CREDITS.md`.
- The form sends nothing yet: connect a service in `components/ui/ContactForm.tsx` (its submit handler) or delete it.
- Keep the motion attributes (`data-8b-*`) and the `--len` values on the giant words: the CSS and the motion scripts read them.

## Known limits
- Without scroll-driven animation support (Firefox today) or with reduced motion the page stays in its static layout, and scrolling is the browser's own.
- Without JavaScript the phone menu and the form do not work.
