import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="conteudo"
        tabIndex={-1}
        className="flex flex-1 flex-col justify-center px-(--page-gutter) py-16"
      >
        <h1 className="text-[clamp(2rem,6vw,3.25rem)] leading-tight">
          Esta página faltou à chamada.
        </h1>
        <p className="mt-4 text-[18px] text-ink-secondary">
          O endereço pode estar errado, ou a página mudou de sítio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center self-start font-medium text-brand-text underline underline-offset-4"
        >
          Voltar ao início
        </Link>
      </main>
    </>
  );
}
