import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Kiln Lane Tennis Club — tennis on crushed red brick in Leeds",
  description: "Kiln Lane is a members' tennis club in Leeds: eight courts of crushed red brick, two covered courts, coaching, juniors, leagues and a clubhouse in the old brickworks office.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Kiln Lane Tennis Club — tennis on crushed red brick in Leeds",
    description: "Kiln Lane is a members' tennis club in Leeds: eight courts of crushed red brick, two covered courts, coaching, juniors, leagues and a clubhouse in the old brickworks office.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/radiocanadabig/v3/LYjZdHrinEImAoQewU0hyTsPFra4SJOS8g.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
