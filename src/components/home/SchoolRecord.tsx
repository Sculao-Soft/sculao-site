"use client";

import type { SubmitEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

const TODAY = ["Papel e Excel", "Outro sistema", "Nada ainda"] as const;

/** Escreve a mensagem com o que a escola preencheu e abre o WhatsApp. */
function send(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  const answers = new FormData(event.currentTarget);
  const line = (label: string, field: string) => {
    const answer = String(answers.get(field) ?? "").trim();
    return answer && `${label}: ${answer}`;
  };
  const message = [
    "Olá, Sculão. Quero ver a DEMO.",
    line("Escola", "escola"),
    line("Alunos", "alunos"),
    line("Hoje usamos", "hoje"),
  ];
  window.location.assign(whatsappUrl(message.filter(Boolean).join("\n")));
}

/**
 * A ficha da escola, igual à ficha da aluna do primeiro tempo. Não guarda nada:
 * só compõe a mensagem. Sem JavaScript, abre a conversa com a palavra DEMO.
 */
export function SchoolRecord() {
  return (
    <form
      className="enrol"
      action={`https://wa.me/${site.whatsapp.number}`}
      method="get"
      onSubmit={send}
    >
      <input type="hidden" name="text" value="DEMO" />
      <p className="record-title">Ficha da escola</p>
      <label>
        Nome da escola
        <input name="escola" required maxLength={80} autoComplete="organization" />
      </label>
      <label>
        Número de alunos
        <input name="alunos" inputMode="numeric" maxLength={6} autoComplete="off" />
      </label>
      <fieldset>
        <legend>O que usam hoje</legend>
        {TODAY.map((option) => (
          <label key={option}>
            <input type="radio" name="hoje" value={option} />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      <button type="submit" className="desk-button">
        <Icon name="whatsapp" />
        Enviar pelo WhatsApp
      </button>
      <p className="enrol-note">
        Nada fica guardado aqui: abre-se o WhatsApp com a mensagem já escrita.
      </p>
    </form>
  );
}
