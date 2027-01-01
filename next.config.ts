import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site estático: `npm run build` deixa tudo em `out/`, pronto para qualquer
  // alojamento. O Next ainda não aceita `cacheComponents` nem
  // `partialPrefetching` com esta opção, por isso não estão ligados.
  output: "export",
  // Sem servidor não há optimização de imagens: entram já no tamanho certo.
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    // Esta pasta pode estar dentro da do `sculao2`, que tem o seu package-lock.
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
