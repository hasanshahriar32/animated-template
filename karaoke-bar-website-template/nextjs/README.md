# Key Change: karaoke bar website (Next.js)

A one-page website for a karaoke bar: private rooms, a main stage, a songbook, a drinks menu and party packages, with scroll-driven motion. It is the Next.js version (App Router, TypeScript, static export) of the pure HTML and CSS template, and looks and behaves the same.

## Run
```bash
npm install
npm run dev      # development server
npm run build    # static site in out/
```

## Where things are
- `components/sections/`: one component per section, the markup you edit for text and photos.
- `app/layout.tsx`: title, meta description and og tags.
- `styles/` and `app/globals.css`: the CSS. Colours and fonts are variables at the top.
- `lib/motion/runtime.js`: the scroll motion. The phone menu is a native popover and the questions are native details, so there is no other script.

## Before launch
- Replace the demo text, photos, address, phone and emails (see `AGENTS.md`).
- Connect the booking form and the newsletter form: they send nothing yet.
- Keep `LICENSE`, `CREDITS.md` and the footer design link unless the owner asks otherwise.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-bricolage-grotesque`, `font-radio-canada-big`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.
