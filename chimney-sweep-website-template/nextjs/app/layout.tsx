import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Updraft Chimney Co. — chimney sweeps of the Hudson Valley",
  description: "Certified chimney sweeping, stove service, flue liners and masonry repair across the Hudson Valley. One visit, one signed report, and a free return if it still smokes.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Updraft Chimney Co. — chimney sweeps of the Hudson Valley",
    description: "Certified chimney sweeping, stove service, flue liners and masonry repair across the Hudson Valley. One visit, one signed report, and a free return if it still smokes.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/nationalpark/v4/GftD7vJOtg4NO-gmoY4nmcqP01oVTw.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
