import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "https://portafolio-stl.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "STL — Soluciones Tecnológicas Lautaro | Desarrollo Web & IT",
  description:
    "Soluciones Tecnológicas Lautaro (STL). Webs de alto rendimiento, sistemas con stock y soporte IT bajo modelo SaaS con hosting, seguridad y mejoras continuas, más tarjetas interactivas de pago único.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "96x96" },
      { url: "/logo-stl-v2.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: "STL — Soluciones Tecnológicas Lautaro",
    title: "STL — Soluciones Tecnológicas Lautaro | Desarrollo Web & IT",
    description:
      "Webs de alto rendimiento, catálogos con stock y soluciones IT en modelo SaaS (hosting, SSL, soporte y mejoras incluidas), además de tarjetas interactivas de pago único.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "STL — Soluciones Tecnológicas Lautaro",
      },
      {
        url: "/logo-stl-v2.png",
        width: 512,
        height: 512,
        alt: "Logo STL",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "STL — Soluciones Tecnológicas Lautaro | Desarrollo Web & IT",
    description:
      "Páginas web de ultra alto rendimiento, ciberseguridad y tecnología a medida para tu negocio.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`scroll-smooth ${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body className="bg-[#F6F4EF] text-[#141412] font-sans antialiased selection:bg-[#EA580C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
