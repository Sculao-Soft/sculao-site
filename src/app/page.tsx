import type { Metadata, Viewport } from "next";
import { CallToAction } from "@/components/home/CallToAction";
import { DirectionPanel } from "@/components/home/DirectionPanel";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Invoicing } from "@/components/home/Invoicing";
import { Questions } from "@/components/home/Questions";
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
        <Features />
        <DirectionPanel />
        <Invoicing />
        <HowItWorks />
        <Questions />
        <CallToAction />
      </main>
    </>
  );
}
