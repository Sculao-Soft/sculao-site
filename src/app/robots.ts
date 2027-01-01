import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Exigido por `output: "export"`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Sem endereço, quem trava é o `noindex` das páginas: para o lerem, os
  // motores de pesquisa têm de poder entrar.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.indexable ? `${site.url}/sitemap.xml` : undefined,
  };
}
