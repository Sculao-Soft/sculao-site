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
    photo: aluno,
    corner: "left",
    screen: {
      wide: notasWide,
      narrow: notasNarrow,
      alt: "Ecrã do Sculão com a pauta do 1.º trimestre da 7ª A.",
    },
  },
];
