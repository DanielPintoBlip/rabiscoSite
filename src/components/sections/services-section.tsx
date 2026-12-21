
"use client";

import { Paintbrush, KeyRound, Grid3x3, Ruler, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const servicesData = [
  {
    icon: Paintbrush,
    title: "Remodelações de Interiores",
    description:
      "Transformamos espaços particulares, comerciais e corporativos com soluções modernas e funcionais.",
    images: [
      {
        src: "/interiores1.jpeg",
        alt: "Remodelação de Interiores 1",
        aiHint: "modern interior",
      },
      {
        src: "/interiores2.jpeg",
        alt: "Remodelação de Interiores 2",
        aiHint: "renovated space",
      },
      {
        src: "/interiores3.jpeg",
        alt: "Remodelação de Interiores 3",
        aiHint: "office design",
      },
      {
        src: "/interiores4.jpeg",
        alt: "Remodelação de Interiores 4",
        aiHint: "commercial interior",
      },
      {
        src: "/interiores5.jpeg",
        alt: "Remodelação de Interiores 5",
        aiHint: "modern living",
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
        src: "/chavenamao1.jpeg",
        alt: "Obras Chave na Mão 1",
        aiHint: "construction project",
      },
      {
        src: "/chavenamao2.jpeg",
        alt: "Obras Chave na Mão 2",
        aiHint: "renovated kitchen",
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
        src: "/pladur1.jpeg",
        alt: "Teto falso em pladur",
        aiHint: "drywall ceiling",
      },
      {
        src: "/pladur2.jpeg",
        alt: "Construção de teto falso",
        aiHint: "ceiling construction",
      },
      {
        src: "/pladur3.jpeg",
        alt: "Teto falso com iluminação",
        aiHint: "ceiling lighting",
      },
      {
        src: "/divisorias1.jpeg",
        alt: "Divisória em pladur",
        aiHint: "drywall partition",
      },
      {
        src: "/divisorias2.jpeg",
        alt: "Divisória de escritório",
        aiHint: "office partition",
      },
      {
        src: "/divisorias3.jpeg",
        alt: "Instalação de divisória",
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
        src: "https://placehold.co/800x600.png",
        alt: "Consultoria de projeto 1",
        aiHint: "blueprint review",
      },
      {
        src: "https://placehold.co/800x600.png",
        alt: "Consultoria de projeto 2",
        aiHint: "team meeting",
      },
      {
        src: "https://placehold.co/800x600.png",
        alt: "Consultoria de projeto 3",
        aiHint: "site inspection",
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
          {servicesData.map((service) => (
            <Dialog key={service.title}>
              <div className="group p-6 rounded-lg transition-all duration-300 text-center bg-card shadow-sm border flex flex-col items-center justify-between hover:shadow-xl hover:-translate-y-1">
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
                <DialogTrigger
                  asChild
                  className="mt-6"
                  disabled={service.images.every(img => img.src.includes('placehold.co'))}
                >
                  <Button
                    variant="outline"
                     className={cn(
                      service.images.every(img => img.src.includes('placehold.co')) && "invisible"
                    )}
                  >
                    <Eye className="mr-2 h-4 w-4" /> Ver Galeria
                  </Button>
                </DialogTrigger>
              </div>

              <DialogContent className="max-w-4xl w-[95vw] sm:w-[90vw] p-0 rounded-lg">
                <div className="p-4 md:p-6 w-full max-h-[85vh] flex flex-col">
                  <DialogHeader className="mb-4 pr-6 sm:pr-0">
                    <DialogTitle className="font-headline text-2xl pt-2">
                      {service.title}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="w-full flex-1 flex items-center justify-center">
                    <Carousel
                      opts={{
                        align: "start",
                        loop: true,
                      }}
                      className="w-full"
                    >
                      <CarouselContent>
                        {service.images.map((image, index) => (
                          <CarouselItem key={index}>
                            <div className="w-full aspect-video flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
                              <img
                                src={image.src}
                                alt={image.alt}
                                data-ai-hint={image.aiHint}
                                className="w-full h-full object-contain max-h-[70vh]"
                                loading="lazy"
                              />
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="hidden sm:flex" />
                      <CarouselNext className="hidden sm:flex" />
                    </Carousel>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
