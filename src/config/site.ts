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
    "Sistema de gestão escolar para escolas angolanas. Matrículas, propinas, notas e pautas num só sítio, no computador da escola.",
  locale: "pt_AO",
  lang: "pt-AO",
  /** Base das ligações absolutas. */
  url: publicUrl ?? "http://localhost:3001",
  /** Sem endereço definitivo, os motores de pesquisa ficam de fora. */
  indexable: publicUrl !== null,
  whatsapp: {
    /** Formato internacional, só algarismos. */
    number: "244952699046",
    label: "952 699 046",
  },
  social: {
    tiktok: "https://www.tiktok.com/@sculao.soft",
  },
} as const;
