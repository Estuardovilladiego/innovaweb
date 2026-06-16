import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${SITE.brandName} | Desarrollo Web y Sistemas en Barranquilla`;
const description = `${SITE.brandName} — desarrollo web, sistemas a medida y clases de bases de datos para cualquier persona. Next.js, JavaScript y SQL. Solicita tu cotización.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: title,
    template: `%s | ${SITE.brandName}`,
  },
  description,
  keywords: [
    "clases bases de datos",
    "curso SQL",
    "análisis y desarrollo de software",
    SITE.brandName,
    "desarrollo web Barranquilla",
    "Next.js developer",
    "tiendas online Colombia",
    "sistemas administrativos",
    "landing pages",
    "desarrollador JavaScript",
    "freelance Colombia",
  ],
  authors: [{ name: SITE.brandName, url: SITE.url }],
  creator: SITE.brandName,
  publisher: SITE.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE.url,
    siteName: SITE.brandName,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: {
    canonical: SITE.url,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <head>
        <JsonLd />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
