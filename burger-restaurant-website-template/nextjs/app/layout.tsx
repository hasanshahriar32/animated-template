import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Dilly's — smash burgers and house pickles, Example Street, Glasgow",
  description: "Dilly's is a smash-burger bar on Example Street in Glasgow: thin patties pressed on a hot griddle, pickles cured upstairs every morning, booths for six and a street window open late.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Dilly's — smash burgers and house pickles, Example Street, Glasgow",
    description: "Dilly's is a smash-burger bar on Example Street in Glasgow: thin patties pressed on a hot griddle, pickles cured upstairs every morning, booths for six and a street window open late.",
    // Placeholder: put your own 1200x630 preview here (or add app/opengraph-image.png).
    images: ["https://your-domain.example/preview.png"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/astasans/v3/XoHk2Y74XaWovvhMb0cduPcs.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/besley/v22/PlI8FlO1MaNwaNG8XAeH.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9U6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpZJMnuECpwUxJBOm_OJBCaaD30YfKfjZZoLvZvl-Molsg.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
