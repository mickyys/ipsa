import type { Metadata, Viewport } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Instituto del Puerto · Escolapios San Antonio", template: "%s · Instituto del Puerto" },
  description:
    "Colegio Instituto del Puerto de los Padres Escolapios en San Antonio, Chile. Admisión, novedades, documentos y vida escolar.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: { siteName: SITE.name, locale: "es_CL", type: "website", images: ["/images/comunidad-ipsa.jpg"] },
};

export const viewport: Viewport = { themeColor: "#07398d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body className="font-sans">
        <div className="min-h-screen overflow-x-clip bg-[#f8fafc] text-ink">
          <a
            href="#contenido"
            className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-md bg-white px-4 py-2 font-bold shadow-lg focus:translate-y-0"
          >
            Ir al contenido
          </a>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
