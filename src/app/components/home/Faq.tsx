import { SectionMeta } from "../brand/SectionMeta";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../ui/accordion";

const FAQS = [
  {
    q: "Como funciona o processo de compra na SELECTMOTO?",
    a: (
      <div className="space-y-300">
        <p>
          Tudo começa com uma conversa privada para entender seu perfil, preferências e o uso
          pretendido. A partir daí podemos:
        </p>
        <ul className="list-disc pl-500 space-y-100">
          <li>Apresentar opções do nosso estoque atual no showroom</li>
          <li>Buscar no mercado interno e internacional a moto exata que você procura</li>
          <li>Conduzir todo o processo: laudo técnico, diagnóstico de bateria, documentação, transferência e entrega</li>
        </ul>
      </div>
    ),
  },
  {
    q: "Vocês fazem importação de modelos específicos?",
    a: <p>Sim. Fazemos sourcing internacional com importação completa e documentação regularizada. Compartilhe o modelo desejado e conduzimos a busca ativa nos mercados europeu, americano e asiático.</p>,
  },
  {
    q: "Como funciona a consignação?",
    a: <p>Avaliamos a sua moto com laudo técnico independente, produzimos a apresentação editorial (fotografia, vídeo e ficha) e a oferecemos a compradores verificados — sempre com discrição, sem exposição em vitrine.</p>,
  },
  {
    q: "Posso financiar a compra?",
    a: <p>Sim. Trabalhamos com parceiros de financiamento e seguro. As condições são apresentadas de forma transparente durante a curadoria, sem cláusulas escondidas.</p>,
  },
  {
    q: "Vocês entregam fora de São Paulo?",
    a: <p>Sim. Organizamos entrega assistida para outros estados, com toda a documentação, histórico e orientação de recarga preparados antes do envio.</p>,
  },
  {
    q: "Como funciona a garantia da bateria?",
    a: <p>Cada moto passa por diagnóstico independente de saúde da bateria. As condições de garantia variam por modelo e são informadas na ficha e durante o atendimento privado.</p>,
  },
];

export function Faq() {
  return (
    <section id="perguntas" className="bg-paper-50 py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-500">
          <SectionMeta className="text-slate-500">— Perguntas frequentes</SectionMeta>
        </div>

        <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,4rem)] mb-700">
          Antes de agendar.
        </h2>

        <Accordion type="single" collapsible className="border-t border-[rgba(11,18,32,0.15)]">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-[rgba(11,18,32,0.15)]">
              <AccordionTrigger className="py-500 hover:no-underline text-left">
                <span className="flex gap-400 items-baseline">
                  <span className="font-mono text-[0.8rem] text-slate-500">0{i + 1}</span>
                  <span className="font-condensed uppercase text-[1.2rem] leading-tight">{f.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-slate-500 text-[0.95rem] leading-[1.65] pb-500 pl-[2.6rem]">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
