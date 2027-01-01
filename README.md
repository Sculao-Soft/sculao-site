# Sculão: site público

Página pública do Sculão. O sistema e a demonstração estão noutro repositório, o `sculao2`.

## Começar

```bash
npm install
npm run dev     # http://localhost:3001 (a 3000 é do sculao2)
```

| Comando | O que faz |
| :--- | :--- |
| `npm run build` | Gera o site estático em `out/` |
| `npm run typecheck` | Verifica os tipos |
| `npm run lint` | Verifica o código |

## Publicar

1. Defina `NEXT_PUBLIC_SITE_URL` no alojamento (ver `.env.example`). Sem ela, as páginas saem com `noindex`.
2. Corra `npm run build` e publique a pasta `out/`.

Não há servidor: nada de formulários, cookies, redireccionamentos ou `next/image` com optimização.

## Pastas

```
src/
  app/                 páginas, ícones, imagem de partilha, robots e sitemap
  assets/images/hero/  pessoas e ecrãs do sistema, com alunos fictícios
  assets/styles/       cores, letra e animações do hero
  components/brand/    símbolo e logótipo
  components/home/     hero da página inicial
  components/layout/   cabeçalho e rodapé
  components/seo/      dados para os motores de pesquisa
  components/ui/       ícones e botões
  config/site.ts       textos, contactos e endereço
  lib/                 funções de apoio
```

## Identidade

- **Cores e letra** (Inter) são as da aplicação. Se mudarem lá, mudam em `globals.css`.
- **Laranja:** texto escuro por cima; branco só no título grande do hero, como nos posts. Para texto laranja sobre branco use `text-brand-text`.
- **Ícones:** Hugeicons, sempre através de `Icon`.
- **Uma página nova** precisa de `title`, `description` e `alternates.canonical`, e de entrar em `sitemap.ts`.

## Hero

É uma chamada, como no motion de Ano Novo: cada pessoa levanta-se, responde e mostra o seu ecrã. Os nomes, as respostas e as imagens estão em `components/home/roll.ts`; os tempos, em `useRollCall.ts` e `hero.css`.

## O que não escrever

- "Certificado pela AGT", sem o número de validação confirmado e à vista.
- Nomes de escolas clientes sem autorização escrita, ou dados reais de alunos.
- "Certificados oficiais" ou "pautas oficiais".
