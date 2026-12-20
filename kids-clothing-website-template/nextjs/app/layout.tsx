import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Tumbli — playwear for ages 1–10, Brighton",
  description: "Tumbli makes children's playwear for ages one to ten: double knees, fold-down hems, free mending for life. Shop online or visit us on Example Street, Brighton.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Tumbli — playwear for ages 1–10, Brighton",
    description: "Tumbli makes children's playwear for ages one to ten: double knees, fold-down hems, free mending for life. Shop online or visit us on Example Street, Brighton.",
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
      </head>
      <body>{children}</body>
    </html>
  );
}
