import type { Metadata } from "next";
import { Mosaic } from "@/components/brand/Mosaic";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Página de espera, até ao lançamento. */
export default function HomePage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 pt-6 pb-14 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div>
        <p className="text-[16px] font-medium text-brand-text">Brevemente</p>
        <h1 className="mt-3 text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.02]">
          {site.tagline}
        </h1>
        <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-ink-secondary">
          O Sculão é um sistema de gestão escolar feito em Angola, para o
          computador da sua escola. Quer ser dos primeiros a vê-lo?
        </p>
        <LinkButton
          className="mt-8 w-full sm:w-auto"
          href={whatsappUrl("Olá, Sculão. Quero ver a DEMO.")}
        >
          <Icon name="whatsapp" />
          Pedir demonstração
        </LinkButton>
        <p className="mt-3 text-[14px] text-ink-secondary">
          Abre o WhatsApp: {site.whatsapp.label}
        </p>
      </div>
      <Mosaic />
    </div>
  );
}
