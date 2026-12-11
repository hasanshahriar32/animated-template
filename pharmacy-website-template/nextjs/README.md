# Hale: one-page site for an independent pharmacy, in Next.js

A single-page website for an independent pharmacy with weekly medicine packs, a walk-in clinic, vaccinations, a small shop and bike delivery, laid out as a stack of coloured file folders under a row of tabs. It is built with Next.js (App Router), TypeScript and React 19, with no UI or animation libraries. It matches the pure HTML and CSS version of the template in looks and behaviour; the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the shop shelves, the header tabs and the repeat form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

The project is set to `output: 'export'` in `next.config.mjs`, so `npm run build` writes plain files to `out/` for any static host. For server features such as a form endpoint or API routes, remove that setting and deploy to Vercel or a Node host.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph tags, the motion switch |
| `app/page.tsx` | The folders in page order |
| `components/sections/` | One component per section (`Nav`, `Packs`, `Clinic`, `Jabs`, `Shop`, `Delivery`, `People`, `Story`, `Faq`, `Contact`, `Footer`) |
| `components/ui/` | Interactive parts: `NavTabs` (raises the tab of the folder under the header), `ShopShelves` (the four shelves and their buttons), `OrderForm` (the repeat order form) |
| `styles/tokens.css` | Eight colours (grey, white, black, four folder tints, dark grey), two fonts and spacing: the place to start a restyle |
| `styles/sections/`, `styles/scenes/` | Layout and scroll animation per section |
| `lib/motion/` | The motion kit and the scene scripts |

Copy is plain JSX inside the section components. Each folder carries `data-tab` with the position of its header tab; a new folder needs its tab in the list at the top of `components/ui/NavTabs.tsx` and that number. To remove a section, delete it from `app/page.tsx` and its tab from `NavTabs.tsx`.

## Motion

Scroll animation uses CSS scroll-driven animations, so it runs in browsers that support them and when the visitor has not asked for reduced motion. Everywhere else each folder shows its finished layout. The bike delivery stage is held under the header while the route fills. Mouse wheel scrolling is smoothed; touch scrolling stays native.

After load, the motion kit edits the DOM: it adds `is-in` to revealed elements and numbers the children of `data-8b-items` groups. Do not render those elements from state that changes their text or class.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-gabarito`, `font-geist`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Swap the demo pharmacy (name, Leeds address, phone, email, hours, prices, services, staff and delivery round), the 20 stock photos and the Open Graph image; `data-8b-placeholder` marks the contact details. The repeat form in `components/ui/OrderForm.tsx` asks for health-related data but sends nothing: connect it to a secure endpoint and add a privacy notice first. AGENTS.md has the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
