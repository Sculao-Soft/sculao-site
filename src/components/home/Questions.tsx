import { RiseTitle } from "@/components/motion/RiseTitle";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { kwanzas, LAST_TIER, pricing, thousands } from "@/config/pricing";
import { whatsappUrl } from "@/lib/whatsapp";

const QUESTIONS = [
  {
    question: "O Sculão serve para que escolas?",
    answer:
      "Para colégios e escolas de Angola, da iniciação à 13ª classe, com um ou vários cursos. As classes, os cursos, as turmas e os preços são os da sua escola.",
  },
  {
    question: "Precisa de internet para trabalhar?",
    answer:
      "Não para o dia-a-dia: o sistema está no computador da escola e os outros entram pela rede interna. A internet só é precisa para comunicar com a AGT.",
  },
  {
    question: "A minha escola é obrigada a ter factura electrónica?",
    answer:
      "Desde 1 de Janeiro de 2027, é obrigatória para quem está nos regimes geral e simplificado do IVA. No regime de exclusão é opcional. Não cobrar IVA nas propinas não quer dizer que a escola esteja no regime de exclusão: confirme com o contabilista.",
  },
  {
    question: "Quanto custa?",
    answer: `De ${thousands(pricing.tiers[0].monthly)} a ${kwanzas(LAST_TIER.monthly)} por mês, conforme o número de alunos, com tudo incluído. A instalação, a formação e a passagem dos dados antigos são à parte e combinam-se antes de começar.`,
  },
  {
    question: "Já uso outro sistema. Tenho de começar do zero?",
    answer:
      "Fale connosco antes de decidir. Vemos consigo o que o seu sistema actual guarda e dizemos o que é possível trazer.",
  },
  {
    question: "Que computador é preciso?",
    answer:
      "Um computador com Windows 10 ou 11, de 64 bits, para guardar o sistema. Nos outros basta um navegador e a rede da escola.",
  },
  {
    question: "E se esse computador avariar?",
    answer:
      "Todos os dias, à hora que a escola escolher, o Sculão faz uma cópia de segurança e pode guardar outra num segundo sítio, como um disco externo. Com ela, a escola continua noutro computador.",
  },
  {
    question: "Quem vê os dados dos alunos?",
    answer:
      "Só quem a escola autorizar. Cada pessoa tem a sua conta, um professor vê apenas as suas turmas, e as alterações ficam registadas.",
  },
  {
    question: "Os encarregados têm acesso?",
    answer:
      "Ainda não. Hoje o Sculão é para quem trabalha na escola. O encarregado recebe os documentos impressos ou em PDF.",
  },
] as const;

const askUrl = whatsappUrl("Olá, Sculão. Tenho uma dúvida: ");

/** As dúvidas que travam uma decisão, respondidas antes de as perguntarem. */
export function Questions() {
  return (
    <section id="perguntas" className="section questions">
      <div className="questions-intro">
        <p className="note">Tenho uma dúvida.</p>
        <RiseTitle text="Pergunte antes de decidir." />
        <p className="section-lead">
          Se a sua não estiver aqui, mande mensagem. Responde uma pessoa.
        </p>
        <LinkButton href={askUrl} variant="outline" className="mt-6">
          <Icon name="whatsapp" />
          Fazer uma pergunta
        </LinkButton>
      </div>
      <div>
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className="question">
            <summary>
              {question}
              <Icon name="plus" size={22} strokeWidth={2} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
