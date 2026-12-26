import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/data/site";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

const socialImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Moeid Ghiady, Product Engineer — portfolio preview",
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name}  ${site.title}`,
  description: site.description,
  openGraph: {
    title: `${site.name}  ${site.title}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}  ${site.title}`,
    description: site.description,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}