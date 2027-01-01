/**
 * Textos, contactos e endereço do site: fonte única para as páginas e o SEO.
 */

/** Endereço público, ou `null` enquanto não estiver decidido. */
function readPublicUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return value ? new URL(value).origin : null;
}

const publicUrl = readPublicUrl();

export const site = {
  name: "Sculão",
  title: "Sculão | Gestão escolar feita em Angola",
  tagline: "A escola toda, em ordem.",
  description:
    "Sistema de gestão escolar para colégios e escolas de Angola. Matrículas, propinas, notas, pautas e factura electrónica num só lugar, no computador da escola.",
  locale: "pt_AO",
  lang: "pt-AO",
  /** Base das ligações absolutas. */
  url: publicUrl ?? "http://localhost:3001",
  /** Sem endereço definitivo, os motores de pesquisa ficam de fora. */
  indexable: publicUrl !== null,
  /** Secções da página inicial, pela ordem do menu. */
  nav: [
    { id: "funcionalidades", label: "Funcionalidades" },
    { id: "factura-electronica", label: "Factura electrónica" },
    { id: "como-funciona", label: "Como funciona" },
    { id: "perguntas", label: "Perguntas" },
  ],
  /**
   * Número de validação do programa na AGT. Enquanto não o tivermos, o site diz
   * o que o Sculão faz, mas não que está validado.
   */
  agtValidation: null as string | null,
  whatsapp: {
    /** Formato internacional, só algarismos. */
    number: "244952699046",
    label: "952 699 046",
  },
  social: {
    tiktok: "https://www.tiktok.com/@sculao.soft",
  },
} as const;
