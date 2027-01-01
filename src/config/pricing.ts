/**
 * Os preços do Sculão, em kwanzas e sem IVA: fonte única para a secção dos
 * preços, as perguntas e os motores de pesquisa.
 */
export const pricing = {
  /** A mensalidade vai pelo número de alunos; acima do último escalão, combina-se. */
  tiers: [
    { upTo: 300, monthly: 5_000 },
    { upTo: 800, monthly: 10_000 },
    { upTo: 2_000, monthly: 15_000 },
  ],
  /** Quem paga o ano de uma vez paga estes meses e usa os doze. */
  monthsPaidYearly: 10,
  /** Meses em que quem entra agora mantém o preço de lançamento. */
  launchMonths: 12,
} as const;

export const LAST_TIER = pricing.tiers[pricing.tiers.length - 1];

/** A mensalidade de uma escola, ou `null` quando o preço é por proposta. */
export function monthlyPrice(students: number): number | null {
  return pricing.tiers.find(({ upTo }) => students <= upTo)?.monthly ?? null;
}

/** «10.000», como nos ecrãs e nos talões da aplicação. */
export const thousands = (value: number) =>
  String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, ".");

/** O espaço não parte: o valor e a moeda ficam sempre na mesma linha. */
export const kwanzas = (value: number) => `${thousands(value)}\u00a0Kz`;
