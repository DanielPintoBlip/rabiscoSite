import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Escritório de Advocacia",
    category: "Corporativo",
    description:
      '"A Rabisco Radical transformou nosso antigo escritório num espaço moderno e funcional que impressiona nossos clientes. O profissionalismo e cumprimento de prazo foram impecáveis." - CEO, Martins & Associados',
    image: "https://placehold.co/800x600.png",
    aiHint: "modern office",
  },
  {
    title: "Clínica Dentária Smile+",
    category: "Saúde",
    description:
      '"O projeto da nossa nova clínica foi um sucesso. A equipa compreendeu as necessidades específicas do setor da saúde e entregou um espaço acolhedor e altamente eficiente." - Dr. Ana Costa',
    image: "https://placehold.co/800x600.png",
    aiHint: "dental clinic",
  },
  {
    title: "Mr. Blue Maia Shopping",
    category: "Retalho",
    description: "PARABÉNS pelo excelente trabalho. Um Orgulho!",
    image: "/mrBlue.jpeg?v=1",
    aiHint: "retail store",
  },
  {
    title: "Restaurante Sabor & Arte",
    category: "Restauração",
    description:
      '"A atmosfera do nosso restaurante é agora um dos nossos maiores trunfos, graças à Rabisco Radical. Cada detalhe foi pensado para o conforto dos nossos clientes."',
    image: "https://placehold.co/800x600.png",
    aiHint: "modern restaurant",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
            O Nosso Trabalho
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Projetos que falam por si. Explore alguns dos espaços que tivemos o
            prazer de transformar.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {projects.map((project, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <Card className="overflow-hidden h-full flex flex-col">
                    <div className="relative w-full h-64">
                      <img
                        src={project.image}
                        alt={project.title}
                        data-ai-hint={project.aiHint}
                        fill
                        style={{ objectFit: "cover" }}
                        className="w-full h-full"
                      />
                    </div>
                    <CardHeader>
                      <Badge
                        variant="outline"
                        className="w-fit mb-2 border-primary text-primary"
                      >
                        {project.category}
                      </Badge>
                      <CardTitle className="font-headline text-xl">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm md:text-base flex-grow italic">
                        {project.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default PortfolioSection;
