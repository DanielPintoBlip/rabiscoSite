"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Camera } from "lucide-react";

const galleryItems = [
  {
    title: "Moradia Unifamiliar Moderna",
    type: "photo",
    category: "Residencial",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
    aiHint: "modern villa",
  },
  {
    title: "Estrutura de Pavilhão Industrial",
    type: "video",
    category: "Industrial",
    image: "https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg",
    aiHint: "industrial building",
  },
  {
    title: "Complexo de Apartamentos",
    type: "photo",
    category: "Residencial",
    image: "https://images.pexels.com/photos/1475938/pexels-photo-1475938.jpeg",
    aiHint: "apartment building",
  },
  {
    title: "Remodelação Estrutural - Edifício Histórico",
    type: "video",
    category: "Restauração",
    image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg",
    aiHint: "historic renovation",
  },
  {
    title: "Fundações e Terraplenagem",
    type: "photo",
    category: "Engenharia",
    image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg",
    aiHint: "construction site",
  },
  {
    title: "Centro de Negócios Radical",
    type: "video",
    category: "Comercial",
    image: "https://images.pexels.com/photos/313690/pexels-photo-313690.jpeg",
    aiHint: "business center",
  },
];

const ConstructionGallery = () => {
  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
            Projectos em Construção
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Acompanhe o progresso das nossas obras através de fotos e vídeos dos nossos trabalhos mais recentes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  data-ai-hint={item.aiHint}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {item.type === "video" ? (
                    <div className="bg-primary p-4 rounded-full text-white">
                      <Play className="w-8 h-8 fill-current" />
                    </div>
                  ) : (
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full text-white">
                      <Camera className="w-8 h-8" />
                    </div>
                  )}
                </div>
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                    {item.category}
                  </Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="text-lg md:text-xl font-headline flex items-center justify-between">
                  {item.title}
                  {item.type === "video" && <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-1 rounded">VÍDEO</span>}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConstructionGallery;
