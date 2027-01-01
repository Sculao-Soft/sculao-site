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

Não há servidor: nada de cookies, redireccionamentos ou `next/image` com optimização. O formulário do fecho não envia nada: escreve a mensagem e abre o WhatsApp.

## Pastas

```
src/
  app/                 páginas, ícones, imagem de partilha, robots e sitemap
  assets/fonts/        a letra de quem escreve à mão (Playwrite PT, só os caracteres usados)
  assets/images/hero/  o aluno do hero
  assets/images/dia/   as pessoas do dia de aulas e o painel, com dados fictícios
  assets/styles/       cores e letra (`globals`) e um ficheiro por parte da página
  components/brand/    símbolo, logótipo, lápis e relógio
  components/day/      o dia de aulas: a barra, as folhas e a parte viva de cada uma
  components/home/     as outras secções da página inicial
  components/layout/   cabeçalho e rodapé
  components/motion/   a entrada dos títulos
  components/pricing/  os preços: o cartão e a linha dos alunos
  components/seo/      dados para os motores de pesquisa
  components/ui/       ícones, botões e pessoas
  config/pricing.ts    os preços
  config/site.ts       contactos, endereço e menu
  lib/                 funções de apoio
```

## Identidade

- **Cores** e Inter são as da aplicação. Se mudarem lá, mudam em `globals.css`.
- **Duas letras, duas vozes:** Inter é o que o sistema escreve; Playwrite (`--font-written`) é o que uma pessoa escreve à mão. Não troque uma pela outra.
- **Laranja:** texto escuro por cima; branco só no título grande do hero, como nos posts. Para texto laranja sobre branco use `text-brand-text`.
- **Ícones:** Hugeicons, sempre através de `Icon`.
- **Uma página nova** precisa de `title`, `description` e `alternates.canonical`, e de entrar em `sitemap.ts`.

## Página inicial

É uma conversa: cada secção abre com a pergunta de quem visita, num recado, e o título é a resposta.

| Secção | O que responde |
| :--- | :--- |
| `Hero` | O que é, e as três certezas: AGT, sem internet, feito em Angola |
| `EverydayQuestions` | O problema: as perguntas de todos os dias, espalhadas pela papelada |
| `SchoolDay` | O que faz por cada pessoa: um dossier com uma folha por tempo (textos em `periods.ts`) |
| `Pricing` | Quanto custa (valores em `config/pricing.ts`) |
| `Questions` | As dúvidas que travam a decisão |
| `CallToAction` | O que acontece a seguir, e a ficha da escola |

- **O menu** vem de `site.nav`: cada `id` é o de uma secção. O cabeçalho não tem fundo: `tone="hero"` põe-no por cima do laranja.
- **Dois recados** começam colados no hero e descem com a página até à secretária. Onde começam está em `.hero-pin` (`hero.css`); a descida, em `usePinnedNotes`.
- **As folhas do dia** prendem ao alto do ecrã e a seguinte tapa-as, só a partir de 64rem de largura e 42rem de altura. O relógio lê a posição da página em `useSchoolClock`.
- **As pessoas** são inventadas, geradas por IA. Cada secção diz onde ficam, nas variáveis de `.person` (`day.css`). O corte de baixo tem de ficar sempre atrás de alguma coisa.
- **Preços:** mudam só em `config/pricing.ts`. A secção, as perguntas e os dados para os motores de pesquisa lêem-nos daí.
- **Animação:** [Motion](https://motion.dev). Cada peça mexe-se por uma razão: o lápis escreve, a factura sai, o carimbo cai. Não há entradas genéricas. A entrada do hero é toda em CSS, para não esperar pelo JavaScript; os tempos estão no topo de `hero.css`. Com menos movimento pedido no aparelho, as coisas só aparecem; sem JavaScript, está tudo à vista.
- **A folha do hero** é uma só, em L. `--sheet` é a largura à direita e `--strip` a altura em baixo.
- **O aluno do hero** (`menino.webp`) é inventado, gerado por IA. A folha tapa sempre os cortes da imagem, à direita e em baixo. Se a trocar por outra de largura diferente, acerte `.hero-answer` e o voo em `PaperPlane`.
- **O gráfico do painel** é desenhado por cima do ecrã capturado, a partir de `painel-colunas.json`.
- **AGT:** quando houver número de validação, escreva-o em `site.agtValidation` e ele aparece na secção da factura.

## O que não escrever


- "Certificado pela AGT", sem o número de validação confirmado e à vista.
- Nomes de escolas clientes sem autorização escrita, ou dados reais de alunos.
- "Certificados oficiais" ou "pautas oficiais".
