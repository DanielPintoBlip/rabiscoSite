
import { Paintbrush, KeyRound, Grid3x3, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import ServiceGallery from "./service-gallery";

const servicesData = [
  {
    icon: Paintbrush,
    title: "Remodelações de Interiores",
    description:
      "Transformamos espaços particulares, comerciais e corporativos com soluções modernas e funcionais.",
    images: [
      {
        src: "/obras/lojas/acp-loja.webp",
        alt: "Loja ACP num centro comercial, obra concluída",
        aiHint: "retail store",
      },
      {
        src: "/obras/lojas/mrblue-loja.webp",
        alt: "Loja Mr. Blue num centro comercial, obra concluída",
        aiHint: "clothing store",
      },
      {
        src: "/obras/pacos-ferreira/sala-open-space.webp",
        alt: "Sala e cozinha em open space depois da remodelação",
        aiHint: "open space living room",
      },
      {
        src: "/obras/pacos-ferreira/cozinha.webp",
        alt: "Cozinha remodelada com armários em madeira",
        aiHint: "renovated kitchen",
      },
      {
        src: "/obras/pacos-ferreira/suite.webp",
        alt: "Suite com armários embutidos",
        aiHint: "bedroom built-in wardrobes",
      },
      {
        src: "/obras/pacos-ferreira/quarto.webp",
        alt: "Quarto remodelado com piso em madeira",
        aiHint: "renovated bedroom",
      },
      {
        src: "/obras/pacos-ferreira/casa-de-banho.webp",
        alt: "Casa de banho remodelada com base de duche",
        aiHint: "renovated bathroom",
      },
      {
        src: "/obras/pacos-ferreira/escritorio.webp",
        alt: "Escritório com janela panorâmica",
        aiHint: "home office",
      },
      {
        src: "/obras/lojas/escritorio-armarios.webp",
        alt: "Gabinete de escritório com armários",
        aiHint: "office storage",
      },
    ],
  },
  {
    icon: KeyRound,
    title: "Obras Chave na Mão",
    description:
      "Gerimos o seu projeto do início ao fim, garantindo qualidade e cumprimento de prazos.",
    images: [
      {
        src: "/obras/lojas/acp-obra-mobiliario.webp",
        alt: "Loja ACP em obra: montagem do mobiliário",
        aiHint: "store fit-out",
      },
      {
        src: "/obras/pacos-ferreira/obra-estrutura-divisorias.webp",
        alt: "Início da obra: estrutura metálica das novas divisões",
        aiHint: "construction framing",
      },
      {
        src: "/obras/pacos-ferreira/obra-caixilharia.webp",
        alt: "Obra em curso: instalação de caixilharia",
        aiHint: "window installation",
      },
      {
        src: "/obras/pacos-ferreira/obra-montagem-cozinha.webp",
        alt: "Obra em curso: montagem da cozinha",
        aiHint: "kitchen installation",
      },
      {
        src: "/obras/pacos-ferreira/obra-casa-de-banho.webp",
        alt: "Obra em curso: acabamentos da casa de banho",
        aiHint: "bathroom finishing",
      },
      {
        src: "/obras/pacos-ferreira/obra-estante.webp",
        alt: "Obra em curso: estante embutida em pladur",
        aiHint: "built-in shelving",
      },
      {
        src: "/obras/pacos-ferreira/cozinha.webp",
        alt: "Resultado final: cozinha concluída",
        aiHint: "finished kitchen",
      },
      {
        src: "/obras/pacos-ferreira/sala-janela-panoramica.webp",
        alt: "Resultado final: sala com janela panorâmica",
        aiHint: "finished living room",
      },
      {
        src: "/obras/pacos-ferreira/casa-de-banho-suite.webp",
        alt: "Resultado final: casa de banho concluída",
        aiHint: "finished bathroom",
      },
      {
        src: "/obras/lojas/acp-loja.webp",
        alt: "Resultado final: loja ACP concluída",
        aiHint: "finished store",
      },
    ],
  },
  {
    icon: Grid3x3,
    title: "Tetos Falsos e Divisórias",
    description:
      "Soluções versáteis para otimização de espaços, com foco em estética e acústica.",
    images: [
      {
        src: "/obras/lojas/divisorias-vidro-sanca-led.webp",
        alt: "Divisórias em vidro e sanca em pladur com iluminação LED numa loja",
        aiHint: "glass partitions led",
      },
      {
        src: "/obras/lojas/teto-estrutura-condutas.webp",
        alt: "Estrutura de teto falso com condutas de climatização",
        aiHint: "ceiling framing",
      },
      {
        src: "/obras/lojas/teto-estrutura-vidro.webp",
        alt: "Estrutura metálica de teto falso sobre divisórias em vidro",
        aiHint: "ceiling structure",
      },
      {
        src: "/obras/lojas/teto-pladur-barrado.webp",
        alt: "Teto falso em pladur pronto para pintura",
        aiHint: "drywall ceiling",
      },
      {
        src: "/pladur3.jpeg",
        alt: "Teto falso curvo em pladur",
        aiHint: "curved drywall ceiling",
      },
      {
        src: "/obras/pacos-ferreira/obra-estrutura-divisorias.webp",
        alt: "Estrutura metálica de divisórias em pladur",
        aiHint: "drywall framing",
      },
      {
        src: "/obras/pacos-ferreira/corredor.webp",
        alt: "Corredor com teto falso e iluminação embutida",
        aiHint: "ceiling lighting",
      },
      {
        src: "/divisorias3.jpeg",
        alt: "Divisórias em vidro num open space",
        aiHint: "partition installation",
      },
    ],
  },
  {
    icon: Ruler,
    title: "Consultoria de Projeto",
    description:
      "Colaboramos com arquitetos e engenheiros para garantir a execução perfeita dos seus planos.",
    images: [
      {
        src: "/obras/pacos-ferreira/maquete-sala.webp",
        alt: "Proposta de design: sala mobilada",
        aiHint: "living room design",
      },
      {
        src: "/obras/pacos-ferreira/maquete-cozinha-jantar.webp",
        alt: "Proposta de design: cozinha e sala de jantar",
        aiHint: "kitchen dining design",
      },
      {
        src: "/obras/pacos-ferreira/maquete-suite.webp",
        alt: "Proposta de design: suite",
        aiHint: "bedroom design",
      },
      {
        src: "/obras/pacos-ferreira/maquete-quarto.webp",
        alt: "Proposta de design: quarto",
        aiHint: "bedroom design",
      },
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
            Os Nossos Serviços
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Da conceção à execução, oferecemos um leque completo de serviços
            para dar vida ao seu projeto.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => {
            const hasGallery = !service.images.every((img) =>
              img.src.includes("placehold.co")
            );
            return (
              <div
                key={service.title}
                className="group p-6 rounded-lg transition-all duration-300 text-center bg-card shadow-sm border flex flex-col items-center justify-between hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex-grow flex flex-col items-center">
                  <div className="mb-4 inline-block p-4 rounded-full bg-secondary group-hover:bg-primary/10 transition-colors duration-300">
                    <service.icon className="w-10 h-10 text-primary transition-colors duration-300" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base">
                    {service.description}
                  </p>
                </div>
                {hasGallery ? (
                  <ServiceGallery
                    title={service.title}
                    images={service.images.map(({ src, alt }) => ({ src, alt }))}
                  />
                ) : (
                  // Keeps the card heights aligned when there is no gallery yet.
                  <Button variant="outline" className="mt-6 invisible" disabled aria-hidden tabIndex={-1}>
                    Ver Galeria
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
