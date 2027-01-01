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

**Antes de publicar:** a fotografia do aluno do hero (`menino.webp`) foi recortada de um modelo cuja licença não inclui a imagem. Compre a licença dessa fotografia ou troque o ficheiro por uma nossa, com fundo transparente. O corte à direita e em baixo fica sempre tapado pela folha.

Não há servidor: nada de formulários, cookies, redireccionamentos ou `next/image` com optimização.

## Pastas

```
src/
  app/                 páginas, ícones, imagem de partilha, robots e sitemap
  assets/images/hero/  pessoas e ecrãs do sistema, com alunos fictícios
  assets/styles/       cores e letra (`globals`) e um ficheiro por parte da página
  components/brand/    símbolo e logótipo
  components/home/     secções da página inicial, pela ordem de `app/page.tsx`
  components/layout/   cabeçalho e rodapé
  components/motion/   entradas ao descer a página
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

## Página inicial

| Secção | O que responde |
| :--- | :--- |
| `Hero` | O que é, e as três certezas: AGT, sem internet, feito em Angola |
| `Features` | O que faz para cada pessoa da escola (a chamada; textos em `roll.ts`) |
| `DirectionPanel` | O que a direcção vê: o painel verdadeiro, com o gráfico |
| `Invoicing` | Como sai a factura electrónica |
| `HowItWorks` | Onde ficam os dados, o que precisa de internet e como se começa |
| `Questions` | As dúvidas que travam a decisão |
| `CallToAction` | Mandar DEMO no WhatsApp |

- **O menu** vem de `site.nav`: cada `id` é o de uma secção. O cabeçalho não tem fundo: `tone="hero"` põe-no por cima do laranja.
- **Animação:** [Motion](https://motion.dev), com `Reveal` e `RiseTitle`. A entrada do hero é toda em CSS, para não esperar pelo JavaScript; os tempos estão no topo de `hero.css`. Com menos movimento pedido no aparelho, as coisas só aparecem; sem JavaScript, está tudo à vista.
- **A folha do hero** é uma só, em L. `--sheet` é a largura à direita e `--strip` a altura em baixo.
- **O gráfico do painel** é desenhado por cima do ecrã capturado, a partir de `painel-colunas.json`.
- **AGT:** quando houver número de validação, escreva-o em `site.agtValidation` e ele aparece na secção da factura.

## O que não escrever

- "Certificado pela AGT", sem o número de validação confirmado e à vista.
- Nomes de escolas clientes sem autorização escrita, ou dados reais de alunos.
- "Certificados oficiais" ou "pautas oficiais".
