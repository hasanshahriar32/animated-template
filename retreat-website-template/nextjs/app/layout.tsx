import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Tarn — meditation and retreat house on Hollin Tarn",
  description: "Tarn is a meditation and retreat house above a mountain lake in Cumbria: plain-language sitting and walking practice, retreats from a weekend to ten days, simple rooms and food.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Tarn — meditation and retreat house on Hollin Tarn",
    description: "Tarn is a meditation and retreat house above a mountain lake in Cumbria: plain-language sitting and walking practice, retreats from a weekend to ten days, simple rooms and food.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/kalnia/v6/11hdGpPCwUbbYwZZP0RBuDY62BQZhgnO4N8XQQ.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
