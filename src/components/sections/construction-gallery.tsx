"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Camera, Info, Maximize2 } from "lucide-react";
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
import { Button } from "@/components/ui/button";

const projectData = {
  title: "Apartamento T2+1 Renovado em Paços de Ferreira | 120m² com Estacionamento",
  category: "Residencial",
  location: "Paços de Ferreira, Portugal",
  mainImage: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
  aiHint: "modern apartment",
  description: "Este apartamento foi submetido a uma renovação total, transformando um espaço antigo numa habitação moderna e funcional. Com acabamentos de excelência, cozinha totalmente equipada e áreas amplas, é a escolha ideal para quem procura conforto e centralidade.",
  details: [
    "Área Total: 120m²",
    "Tipologia: T2+1",
    "Estacionamento Privativo",
    "Cozinha Equipada",
    "Varanda Generosa"
  ],
  gallery: [
    { src: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg", hint: "apartment exterior" },
    { src: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg", hint: "modern living room" },
    { src: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg", hint: "modern kitchen" },
    { src: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg", hint: "luxury bathroom" }
  ]
};

const ConstructionGallery = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
            Projectos em Construção
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça em detalhe a nossa obra de destaque actual.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={projectData.mainImage}
                    alt={projectData.title}
                    data-ai-hint={projectData.aiHint}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-primary p-4 rounded-full text-white transform scale-90 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      {projectData.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-foreground flex items-center gap-2">
                    <Camera className="w-3 h-3" /> Clique para ver mais
                  </div>
                </div>
                <CardHeader className="p-6">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <CardTitle className="text-xl md:text-2xl font-headline mb-1">
                        {projectData.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">{projectData.location}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </DialogTrigger>

            <DialogContent className="max-w-4xl w-[95vw] sm:w-[90vw] p-0 overflow-hidden bg-background rounded-lg">
              <div className="flex flex-col h-[90vh] sm:h-auto max-h-[90vh]">
                <div className="p-4 sm:p-6 border-b">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-2xl">
                      {projectData.title}
                    </DialogTitle>
                  </DialogHeader>
                </div>

                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Gallery Carousel */}
                    <div className="w-full">
                      <Carousel opts={{ loop: true }} className="w-full">
                        <CarouselContent>
                          {projectData.gallery.map((item, index) => (
                            <CarouselItem key={index}>
                              <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
                                <img
                                  src={item.src}
                                  alt={`${projectData.title} - ${index + 1}`}
                                  data-ai-hint={item.hint}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <div className="flex items-center justify-center gap-4 mt-4">
                          <CarouselPrevious className="relative left-0 translate-y-0" />
                          <CarouselNext className="relative right-0 translate-y-0" />
                        </div>
                      </Carousel>
                    </div>

                    {/* Info */}
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                          <Info className="w-5 h-5 text-primary" /> Sobre a Obra
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {projectData.description}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Especificações Técnicas:</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {projectData.details.map((detail, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 flex flex-col sm:flex-row gap-4">
                        <Button className="flex-1" asChild>
                          <a 
                            href="/brochure-placeholder.pdf" 
                            download="apartamento-pacos-ferreira-rabisco-radical.pdf"
                            className="flex items-center justify-center"
                          >
                            <Download className="mr-2 h-4 w-4" /> Descarregar Dossier
                          </a>
                        </Button>
                        <Button 
                          variant="outline" 
                          className="flex-1" 
                          asChild
                          onClick={() => setIsOpen(false)}
                        >
                          <a href="#contact">Saber Mais</a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default ConstructionGallery;