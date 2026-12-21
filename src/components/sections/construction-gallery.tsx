"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Maximize2 } from "lucide-react";
import Link from "next/link";
import imagesData from "@/app/lib/placeholder-images.json";

const projectData = {
  title: "Apartamento T2+1 Renovado em Paços de Ferreira | 120m²",
  category: "Residencial",
  location: "Paços de Ferreira, Portugal",
  price: "235 000 €",
  status: "Em fase de acabamentos",
  href: "/casas-renovadas/pacos-de-ferreira",
  mainImage: imagesData.projects.pacos_ferreira.main,
  aiHint: imagesData.projects.pacos_ferreira.mainHint,
};

const ConstructionGallery = () => {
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
          <Link href={projectData.href} className="block">
            <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary bg-card">
              <div className="relative aspect-video overflow-hidden bg-background">
                <img
                  src={projectData.mainImage}
                  alt={projectData.title}
                  data-ai-hint={projectData.aiHint}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-primary p-4 rounded-full text-white transform scale-90 group-hover:scale-100 transition-transform">
                    <Maximize2 className="w-8 h-8" />
                  </div>
                </div>
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                    {projectData.category}
                  </Badge>
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                    {projectData.status}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-foreground flex items-center gap-2">
                  <Camera className="w-3 h-3" /> Clique para ver mais
                </div>
              </div>
              <CardHeader className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <CardTitle className="text-xl md:text-2xl font-headline mb-1">
                      {projectData.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{projectData.location}</p>
                  </div>
                  <div className="flex flex-col sm:items-end shrink-0">
                    <span className="text-xl md:text-2xl font-headline font-bold text-primary">
                      {projectData.price}
                    </span>
                    <span className="text-xs text-muted-foreground">{projectData.status}</span>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ConstructionGallery;
