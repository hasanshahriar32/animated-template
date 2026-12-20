import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Key Change — karaoke bar on Call Lane, Leeds",
  description: "Key Change is a karaoke bar in Leeds: eight private rooms, a main stage with live band nights and sixty thousand songs in any key. Book a room tonight.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Key Change — karaoke bar on Call Lane, Leeds",
    description: "Key Change is a karaoke bar in Leeds: eight private rooms, a main stage with live band nights and sixty thousand songs in any key. Book a room tonight.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpYfMnuECoAsyJBOm_OJ2iCwA1Xp.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/radiocanadabig/v3/LYjZdHrinEImAoQewU0hyTsPFra4SJOS8g.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
