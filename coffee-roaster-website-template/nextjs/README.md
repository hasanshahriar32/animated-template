# Little Drum: coffee roaster website template (Next.js)

A one-page website for a small coffee roastery: an opening with the batch ticket, this week's beans, roast days, the counter, refills, cupping dates, the owners, a FAQ and the visit details. This is the Next.js version (App Router, TypeScript, static export) of the pure HTML and CSS template of the same name.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type check and static export to out/
```

## Where things are
- `app/page.tsx`: the page, one component per section from `components/sections/`.
- `app/layout.tsx`: title, description, Open Graph tags and the motion switch.
- `components/ui/NavHeader.tsx`: the top bar and its Menu button (the only interactive component).
- `styles/`: the CSS, imported in a fixed order by `app/globals.css`. Colours and fonts are variables in `styles/tokens.css`.
- `lib/motion/`: the motion kit and the scroll scenes, started once by `components/Motion.tsx`.

## Make it yours
Replace the demo text, the name Little Drum Coffee Roasters, the phone, email, map and social links (look for `data-8b-placeholder`), the Open Graph image and the 12 photos (add credits to CREDITS.md). The shop buttons link to the visit section until you connect a checkout. See AGENTS.md for the full list of what to keep, replace and ask the owner for.

## Licence
See LICENSE and CREDITS.md.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-brygada-1918`, `font-radio-canada-big`, `font-instrument-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.
