import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Grist — cookery school in Dundee since 1924",
  description: "Grist is a cookery school of four kitchens on Exchange Street, Dundee: bread, pastry, fire and larder classes for home cooks, taught in small groups since 1924.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Grist — cookery school in Dundee since 1924",
    description: "Grist is a cookery school of four kitchens on Exchange Street, Dundee: bread, pastry, fire and larder classes for home cooks, taught in small groups since 1924.",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/hedviglettersserif/v7/OD5cuN2I2mekHmyoU1Kj2AXOd5_7v7gIDn_wghc.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/kalnia/v6/11hqGpPCwUbbYwZZP0RBuDY62BQZhgnOytM_sLzi-TFWAW9illxWEtY.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
