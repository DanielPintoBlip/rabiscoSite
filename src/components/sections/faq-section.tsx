import { ChevronDown } from "lucide-react";

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Fazem obras chave na mão? O que inclui?",
    answer:
      "Sim. Tratamos da obra do início ao fim, com um único interlocutor: planeamento, coordenação das equipas e de todas as especialidades, materiais, acabamentos e entrega pronta a usar.",
  },
  {
    question: "Quanto tempo demora remodelar uma casa inteira?",
    answer:
      "Depende do tipo e da dimensão da obra. Depois de visitarmos o espaço, damos um prazo concreto no orçamento e cumprimos o que fica acordado.",
  },
  {
    question: "Trabalham com lojas, espaços comerciais e stands de automóveis?",
    answer:
      "Sim, é uma parte importante do nosso trabalho. Fizemos a maioria das lojas ACP e Mr. Blue nos centros comerciais de Portugal. Também fazemos escritórios e stands de automóveis.",
  },
  {
    question: "Em que zonas trabalham?",
    answer:
      "Em todo o país. A sede é na Maia, e já fizemos obras de norte a sul de Portugal continental e nas ilhas.",
  },
  {
    question: "Como funciona o orçamento? É gratuito?",
    answer:
      "Sim, o orçamento é gratuito. Basta contactar-nos e combinamos a visita ao local.",
  },
  {
    question: "Fazem pequenas reparações?",
    answer:
      "O nosso foco são obras completas: casas inteiras, lojas, escritórios e stands de automóveis. Pequenas reparações isoladas não são a nossa especialidade.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const FaqSection = () => {
  return (
    <section id="faq" className="py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            O que nos perguntam mais vezes antes de começar uma obra.
          </p>
        </div>
        <div className="max-w-3xl mx-auto divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <details key={f.question} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-foreground hover:text-primary [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-lg">{f.question}</h3>
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="pb-4 text-muted-foreground leading-relaxed">
                {f.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
