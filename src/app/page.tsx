import type { Metadata, Viewport } from "next";
import { SchoolDay } from "@/components/day/SchoolDay";
import { CallToAction } from "@/components/home/CallToAction";
import { EverydayQuestions } from "@/components/home/EverydayQuestions";
import { Hero } from "@/components/home/Hero";
import { Questions } from "@/components/home/Questions";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Pricing } from "@/components/pricing/Pricing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** A barra do navegador no telemóvel continua o laranja do hero. */
export const viewport: Viewport = { themeColor: "#ffb868" };

export default function HomePage() {
  return (
    <>
      <SiteHeader tone="hero" />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <EverydayQuestions />
        <SchoolDay />
        <Pricing />
        <Questions />
        <CallToAction />
      </main>
    </>
  );
}
