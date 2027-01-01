import type { StaticImageData } from "next/image";
import directora from "@/assets/images/dia/directora.webp";
import professor from "@/assets/images/dia/professor.webp";
import secretaria from "@/assets/images/dia/secretaria.webp";
import tesoureiro from "@/assets/images/dia/tesoureiro.webp";
import { site } from "@/config/site";

/** A aluna inventada que atravessa o dia, da matrícula à saída. */
export const STUDENT = "Ana Pedro Ngola";

export interface Period {
  /** Cor e desenho da folha (`day.css`). */
  key: "secretaria" | "tesouraria" | "intervalo" | "sala" | "direccao";
  /** Âncora da folha; algumas estão no menu (`site.nav`). */
  id: string;
  /** Como vem no horário da escola; vazio no intervalo. */
  slot: string;
  /** O mesmo, no separador do telemóvel. */
  short: string;
  place: string;
  /** Hora de começo, em minutos desde a meia-noite. */
  starts: number;
  /** O recado que aparece na secção de cima e que esta folha responde. */
  question: string;
  title: string;
  text: string;
  points: readonly string[];
  /** Letra pequena, quando há lei pelo meio. */
  legal?: string;
  /** Quem responde, e o que diz. */
  person?: { photo: StaticImageData; alt: string; answer: string; face: Face };
}

/** Onde está a cara na fotografia: centro e lado do quadrado, em píxeis. */
export interface Face {
  x: number;
  y: number;
  side: number;
}

const at = (hours: number, minutes = 0) => hours * 60 + minutes;

/** O dia de aulas: cada pergunta da manhã tem o seu tempo. */
export const PERIODS: readonly Period[] = [
  {
    key: "secretaria",
    id: "secretaria",
    slot: "1.º tempo",
    short: "1.º",
    place: "Secretaria",
    starts: at(8),
    question: "Onde está a ficha deste aluno?",
    title: "O nome escreve‑se uma vez.",
    text: "Da ficha da matrícula segue para a turma, as propinas, a pauta e a declaração. Ninguém volta a copiá-lo.",
    points: [
      "Matrículas, confirmações e transferências",
      "Pesquisa pelo nome ou pelo número",
      "Listas, guias e declarações em PDF ou Word",
    ],
    person: {
      photo: secretaria,
      alt: "Secretária da escola a sorrir, com uma só pasta debaixo do braço e o indicador levantado.",
      answer: "Está aqui.",
      face: { x: 342, y: 217, side: 300 },
    },
  },
  {
    key: "tesouraria",
    id: "factura-electronica",
    slot: "2.º tempo",
    short: "2.º",
    place: "Tesouraria",
    starts: at(9),
    question: "Quem já pagou Janeiro?",
    title: "A propina entra, a factura sai.",
    text: "No mesmo ecrã em que recebe, emite a factura-recibo e comunica-a à AGT.",
    points: [
      "Numerário, Multicaixa, transferência ou depósito",
      "Multas por atraso calculadas sozinhas",
      "Fecho de caixa por operador e SAF-T do mês",
    ],
    legal: `${site.agtValidation ? `Programa validado pela AGT com o n.º ${site.agtValidation}. ` : ""}A factura electrónica é obrigatória desde 1 de Janeiro de 2027 nos regimes geral e simplificado do IVA.`,
    person: {
      photo: tesoureiro,
      alt: "Tesoureiro da escola atrás do balcão, a apontar para a factura que sai da impressora.",
      answer: "A Ana já pagou.",
      face: { x: 318, y: 140, side: 272 },
    },
  },
  {
    key: "intervalo",
    id: "sem-internet",
    slot: "",
    short: "Int.",
    place: "Intervalo",
    starts: at(10),
    question: "E se a internet cair?",
    title: "A internet cai, a escola não pára.",
    text: "O Sculão está instalado num computador da escola, não na nuvem. Desligue a internet e veja o que acontece.",
    points: [
      "Os outros computadores entram pela rede da escola",
      "Cópia de segurança todos os dias, à hora que escolher",
      "Cada pessoa com a sua conta e as suas permissões",
    ],
  },
  {
    key: "sala",
    id: "notas",
    slot: "3.º tempo",
    short: "3.º",
    place: "Sala de aula",
    starts: at(10, 30),
    question: "Quem ainda não lançou as notas?",
    title: "O professor lança, o Sculão faz a conta.",
    text: "Mude uma nota da Ana e veja a média. As regras de avaliação do Decreto Executivo 106/26 já vêm preenchidas, e a escola pode ajustá-las.",
    points: [
      "Cada professor vê só as suas turmas",
      "Prazos de lançamento por trimestre",
      "Mini-pautas, pautas e boletins sem passar a limpo",
    ],
    person: {
      photo: professor,
      alt: "Professor de bata branca, com um giz na mão, a apontar para a mini-pauta.",
      answer: "Já lancei.",
      face: { x: 412, y: 124, side: 240 },
    },
  },
  {
    key: "direccao",
    id: "painel",
    slot: "4.º tempo",
    short: "4.º",
    place: "Direcção",
    starts: at(11, 30),
    question: "Quanto falta receber?",
    title: "A direcção abre o painel e sabe.",
    text: "O que entrou, o que está fora do prazo e os últimos 12 meses. Sem pedir contas a ninguém.",
    points: [
      "A lista de quem está em atraso",
      "Quem já entregou as notas e quem falta",
      "Quem mudou o quê, e quando",
    ],
    person: {
      photo: directora,
      alt: "Directora da escola de braços cruzados, tranquila, atrás do computador.",
      answer: "Já sei.",
      face: { x: 268, y: 168, side: 322 },
    },
  },
];

/** A saída: depois do último tempo, o relógio pára aqui. */
export const DAY_ENDS = at(12, 30);
