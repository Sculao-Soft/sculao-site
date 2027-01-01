import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import { site } from "@/config/site";
import "@/assets/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** A letra da escola primária, para o que é escrito à mão. */
const playwrite = localFont({
  src: "../assets/fonts/playwrite-pt.woff2",
  variable: "--font-playwrite",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: site.indexable, follow: site.indexable },
  // Os números no texto já têm a sua ligação para o WhatsApp.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={site.lang}
      className={`${inter.variable} ${playwrite.variable} antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="relative flex min-h-dvh flex-col font-sans">
        {/* Sem JavaScript, o que entra com animação tem de estar à vista. */}
        <noscript>
          <style>
            {
              "[data-reveal]{opacity:1!important;transform:none!important}.cta-ball{visibility:visible!important}.asks-notes{--order:1!important}"
            }
          </style>
        </noscript>
        <MotionProvider>
          {children}
          <SiteFooter />
        </MotionProvider>
        <StructuredData />
      </body>
    </html>
  );
}
