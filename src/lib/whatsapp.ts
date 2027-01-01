import { site } from "@/config/site";

/** Abre uma conversa com a mensagem já escrita. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const demoUrl = whatsappUrl("Olá, Sculão. Quero ver a DEMO.");
