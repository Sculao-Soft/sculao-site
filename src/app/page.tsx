import type { Metadata, Viewport } from "next";
import { Hero } from "@/components/home/Hero";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** A barra do navegador no telemóvel continua o laranja do hero. */
export const viewport: Viewport = { themeColor: "#ffb868" };

export default function HomePage() {
  return (
    <>
      <SiteHeader tone="hero" />
      <main>
        <Hero />
      </main>
    </>
  );
}
