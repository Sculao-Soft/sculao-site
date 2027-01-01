import qr from "@/assets/images/dia/qr-exemplo.svg";
import { STUDENT } from "./periods";

interface ReceiptProps {
  number: number;
  month: string;
}

/** O talão de 80 mm que o Sculão imprime, com dados inventados e dito como tal. */
export function Receipt({ number, month }: ReceiptProps) {
  return (
    <div className="receipt">
      <p className="receipt-school">COLÉGIO EXEMPLO</p>
      <p className="receipt-center">EXEMPLO, SEM VALOR FISCAL</p>
      <hr />
      <p>Aluno(a): {STUDENT}</p>
      <p>7ª Classe - 7ª A</p>
      <p>Forma de Pagamento: Multicaixa (TPA)</p>
      <p>Meses: {month}/2027</p>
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
      <div className="receipt-fiscal">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr.src} width={104} height={104} alt="" loading="lazy" />
        <div>
          <p>Factura: FR EXEMPLO2027/{number}</p>
          <p>Processado por computador</p>
          <p className="receipt-paid">[ PAGO ]</p>
        </div>
      </div>
    </div>
  );
}
