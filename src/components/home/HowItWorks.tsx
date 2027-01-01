import { Reveal } from "@/components/motion/Reveal";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { Icon } from "@/components/ui/Icon";
import { SchoolNetwork } from "./SchoolNetwork";

const START = [
  {
    title: "Mande DEMO no WhatsApp",
    text: "Diga-nos o nome da escola, quantos alunos tem e o que usa hoje.",
  },
  {
    title: "Veja o Sculão a trabalhar",
    text: "Marcamos uma demonstração de 30 minutos, com alunos fictícios.",
  },
  {
    title: "Instalamos na sua escola",
    text: "Num computador com Windows. Os outros entram pela rede.",
  },
] as const;

/** Onde o sistema fica, o que precisa de internet e como se começa. */
export function HowItWorks() {
  return (
    <section id="como-funciona" className="section how">
      <RiseTitle text="Os dados ficam na sua escola." />
      <Reveal className="section-lead" delay={0.15}>
        <p>
          O Sculão é instalado num computador da escola, não na nuvem. Desligue a
          internet aqui em baixo e veja o que acontece.
        </p>
      </Reveal>

      <div className="how-grid">
        <Reveal className="how-network">
          <SchoolNetwork />
        </Reveal>
        <Reveal from="right" delay={0.1} className="how-tile bg-mosaic-mint">
          <Icon name="backup" size={30} />
          <h3>Cópias de segurança sozinhas</h3>
          <p>
            Todos os dias, à hora que escolher, e com uma segunda cópia noutra
            pasta ou disco.
          </p>
        </Reveal>
        <Reveal from="right" delay={0.2} className="how-tile bg-mosaic-blue">
          <Icon name="computer" size={30} />
          <h3>Instala-se uma vez</h3>
          <p>
            Os outros computadores da rede entram pelo navegador, cada pessoa com
            a sua conta.
          </p>
        </Reveal>
      </div>

      <ol className="start">
        {START.map(({ title, text }, index) => (
          <Reveal as="li" key={title} delay={index * 0.12}>
            <span aria-hidden="true">{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
