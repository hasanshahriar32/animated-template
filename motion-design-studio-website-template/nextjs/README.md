# Inertia: motion design studio website template (Next.js)

A one-page website for a motion design studio: an opening statement, practice cards, a work index, three looping tempos, a sticky method timeline, quotes, the team, a lab, engagement plans, an FAQ and a brief form. It is the Next.js version of the pure HTML and CSS version of the same template, and looks and behaves the same.

Next.js 16 (App Router), TypeScript, static export. The scroll motion is CSS scroll-driven animation plus a small motion kit; there are no animation libraries.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and writes the static site to out/
```
Upload the contents of `out/` to any static host.

## Where things are
- `app/page.tsx`: the page, one component per section from `components/sections/`.
- `components/ui/`: the interactive parts (`IdleSection.tsx` pauses the tempo loops while off screen, `ContactForm.tsx` is the brief form).
- `components/sections/Nav.tsx`: the header, which hides on scroll down and holds the phone menu.
- `styles/` and `app/globals.css`: the template's CSS; colours and fonts are variables in `styles/tokens.css`.
- `lib/motion/`: the motion kit and the scene scripts, started by `components/Motion.tsx`.
- `app/layout.tsx`: metadata, fonts and the motion switch. `app/icon.svg`: the favicon.

## Make it yours
Change the text in the section components, the name Inertia, the title and description in `app/layout.tsx`, and the photos (credits are in `CREDITS.md`). The contact form sends nothing until you post it to your own service in `components/ui/ContactForm.tsx`. `AGENTS.md` lists what to keep, what to replace and what to ask the site owner.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-geist`, `font-tiktok-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License
See `LICENSE` and `CREDITS.md`.
