import qr from "@/assets/images/hero/qr-exemplo.svg";

const LINES = [
  "Aluno(a): Ana Pedro Ngola",
  "7ª Classe - 7ª A",
  "Forma de Pagamento: Multicaixa (TPA)",
  "Meses: Janeiro/2027",
];

/** O talão de 80 mm que o Sculão imprime, com dados inventados e dito como tal. */
export function Receipt() {
  return (
    <div className="receipt">
      <p className="receipt-school">COLÉGIO EXEMPLO</p>
      <p className="receipt-center">EXEMPLO, SEM VALOR FISCAL</p>
      <hr />
      {LINES.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <hr />
      <p className="receipt-row">
        <span>Propina</span>
        <span>25.000,00</span>
      </p>
      <p className="receipt-row">
        <span>IVA: Isento (M21)</span>
        <span>0,00</span>
      </p>
      <p className="receipt-row receipt-total">
        <span>Total Pago (Kz)</span>
        <span>25.000,00</span>
      </p>
      <hr />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qr.src} width={104} height={104} alt="" loading="lazy" />
      <p className="receipt-center">Factura: FR EXEMPLO2027/1</p>
      <p className="receipt-center">Processado por computador</p>
      <p className="receipt-paid">[ PAGO ]</p>
    </div>
  );
}
