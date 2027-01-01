import type { StaticImageData } from "next/image";
import aluna from "@/assets/images/hero/aluna.webp";
import aluno from "@/assets/images/hero/aluno.webp";
import professor from "@/assets/images/hero/professor.webp";
import secretaria from "@/assets/images/hero/secretaria.webp";
import alunosWide from "@/assets/images/hero/ecra-alunos-largo.webp";
import alunosNarrow from "@/assets/images/hero/ecra-alunos-estreito.webp";
import notasWide from "@/assets/images/hero/ecra-notas-largo.webp";
import notasNarrow from "@/assets/images/hero/ecra-notas-estreito.webp";
import professoresWide from "@/assets/images/hero/ecra-professores-largo.webp";
import professoresNarrow from "@/assets/images/hero/ecra-professores-estreito.webp";
import propinasWide from "@/assets/images/hero/ecra-propinas-largo.webp";
import propinasNarrow from "@/assets/images/hero/ecra-propinas-estreito.webp";

export interface RollEntry {
  id: string;
  name: string;
  /** O que a pessoa responde quando é chamada. */
  answer: string;
  /** O que o sistema faz por ela. */
  work: { title: string; text: string; points: readonly string[] };
  photo: StaticImageData;
  /** Canto redondo da peça do mosaico de onde vem a fotografia. */
  corner: "left" | "right";
  screen: { wide: StaticImageData; narrow: StaticImageData; alt: string };
}

/** A chamada: os quatro pontos do símbolo, pela ordem em que são chamados. */
export const ROLL: readonly RollEntry[] = [
  {
    id: "alunos",
    name: "Alunos",
    answer: "Presente!",
    work: {
      title: "Uma ficha por aluno",
      text: "Dados, encarregados, fotografia e percurso no mesmo sítio, desde a matrícula até à saída.",
      points: [
        "Matrículas, confirmações e transferências",
        "Pesquisa pelo nome ou pelo número",
        "Listas de turma em PDF ou Word",
      ],
    },
    photo: aluna,
    corner: "left",
    screen: {
      wide: alunosWide,
      narrow: alunosNarrow,
      alt: "Ecrã do Sculão com a lista de alunos, a turma, o encarregado e a situação de cada um.",
    },
  },
  {
    id: "professores",
    name: "Professores",
    answer: "Estou a lançar as notas.",
    work: {
      title: "O professor lança, o sistema faz as contas",
      text: "Cada professor entra com a sua conta e vê só as suas turmas e disciplinas.",
      points: [
        "Prazos de lançamento por trimestre",
        "Médias e faltas calculadas pelas regras da escola",
        "A direcção vê quem já entregou as notas",
      ],
    },
    photo: professor,
    corner: "right",
    screen: {
      wide: professoresWide,
      narrow: professoresNarrow,
      alt: "Ecrã do Sculão onde o professor lança as notas da 7ª A em Biologia.",
    },
  },
  {
    id: "propinas",
    name: "Propinas",
    answer: "Sei quem falta pagar.",
    work: {
      title: "Sabe quem pagou e quem falta",
      text: "Da cobrança do mês ao fecho de caixa, com a conta de cada aluno à vista.",
      points: [
        "Cobranças por classe, curso ou turma",
        "Multas por atraso calculadas sozinhas",
        "Lista de quem está fora do prazo",
      ],
    },
    photo: secretaria,
    corner: "right",
    screen: {
      wide: propinasWide,
      narrow: propinasNarrow,
      alt: "Ecrã do Sculão com o dinheiro recebido este mês e o que está fora do prazo.",
    },
  },
  {
    id: "notas",
    name: "Notas",
    answer: "Passei!",
    work: {
      title: "Da nota à pauta, sem passar a limpo",
      text: "As notas lançadas chegam à pauta e ao boletim. Ninguém volta a copiar nada.",
      points: [
        "Mini-pautas, pautas e boletins",
        "Apuramento dos resultados no fim do ano",
        "Tudo em PDF ou Word, pronto a imprimir",
      ],
    },
    photo: aluno,
    corner: "left",
    screen: {
      wide: notasWide,
      narrow: notasNarrow,
      alt: "Ecrã do Sculão com a pauta do 1.º trimestre da 7ª A.",
    },
  },
];
