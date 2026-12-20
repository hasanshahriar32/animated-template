import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Pellow Letters — hand-painted signs, gold leaf and calligraphy, Hastings",
  description: "Hettie Pellow paints shopfronts, gilds windows, restores old wall signs and writes calligraphy by hand from a small studio in Hastings Old Town. Commissions and Saturday classes.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Pellow Letters — hand-painted signs, gold leaf and calligraphy, Hastings",
    description: "Hettie Pellow paints shopfronts, gilds windows, restores old wall signs and writes calligraphy by hand from a small studio in Hastings Old Town. Commissions and Saturday classes.",
    // Placeholder: put your own 1200x630 preview here (or add app/opengraph-image.png).
    images: ["https://your-domain.example/preview.png"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
// (This page switches its scroll motion on in CSS, with @supports: no head script.)

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/besley/v22/PlI8FlO1MaNwaNG8XAeH.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/mirandasans/v3/aFTT7Pt8ZWk4XsiWhk7Rb_edb435.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
