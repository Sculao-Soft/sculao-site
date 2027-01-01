import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Exigido por `output: "export"`.
export const dynamic = "force-static";

/** Acrescente aqui cada página nova. */
const PATHS = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, site.url).href }));
}
