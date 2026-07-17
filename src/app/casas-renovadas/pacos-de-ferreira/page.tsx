
'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ContactSection from '@/components/sections/contact-section';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { 
  MapPin, 
  Maximize, 
  BedDouble, 
  Bath, 
  Car, 
  Play, 
  Layout, 
  Map, 
  ChevronRight,
  Home,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import SectionAnimator from '@/components/animations/section-animator';

const projectImages = [
  { src: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg", hint: "apartment exterior" },
  { src: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg", hint: "modern living room" },
  { src: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg", hint: "modern kitchen" },
  { src: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg", hint: "luxury bathroom" },
  { src: "https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg", hint: "bedroom design" }
];

const keyDetails = [
  "Primeiro andar com lugar de estacionamento",
  "Duas casas-de-banho, uma delas ensuite",
  "Cozinha totalmente equipada e mobilada",
  "Sala de convívio e cozinha em layout open space",
  "Quartos com armários embutidos",
  "Divisão para lavandaria e arrumos",
  "Janelas panorâmicas",
  "A menos de 5 minutos de carro do centro de Paços de Ferreira"
];

export default function HouseDetailPage() {
  const [activeView, setActiveView] = useState<'media' | 'map'>('media');

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <Header />
      
      <main className="flex-1 pt-20">
        {/* Gallery Section */}
        <section className="bg-secondary/30">
          <div className="container mx-auto px-4 py-8">
            <div className="relative group rounded-2xl overflow-hidden shadow-2xl bg-muted aspect-[21/9]">
              <Carousel opts={{ loop: true }} className="w-full h-full">
                <CarouselContent>
                  {projectImages.map((img, idx) => (
                    <CarouselItem key={idx}>
                      <div className="relative w-full h-full aspect-[21/9]">
                        <img
                          src={img.src}
                          alt={`Gallery image ${idx + 1}`}
                          data-ai-hint={img.hint}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none">
                  <CarouselPrevious className="relative left-4 pointer-events-auto bg-background/50 backdrop-blur-sm border-none hover:bg-background" />
                  <CarouselNext className="relative right-4 pointer-events-auto bg-background/50 backdrop-blur-sm border-none hover:bg-background" />
                </div>
              </Carousel>
            </div>
          </div>
        </section>

        {/* Title & Key Specs Section */}
        <section className="py-12 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <MapPin className="w-4 h-4" />
                  <span>Paços de Ferreira, Portugal</span>
                </div>
                <h1 className="font-headline text-3xl md:text-5xl font-bold leading-tight">
                  Apartamento T2+1 Renovado em Paços de Ferreira | 120m²
                </h1>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                    <Maximize className="w-3 h-3 mr-1" /> 120 m²
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                    <BedDouble className="w-3 h-3 mr-1" /> T2+1
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                    <Bath className="w-3 h-3 mr-1" /> 2 WC
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                    <Car className="w-3 h-3 mr-1" /> Lugar de estacionamento
                  </Badge>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <div className="text-4xl font-headline font-bold text-primary">
                  185.000€
                </div>
                <span className="text-muted-foreground text-sm">Disponível para entrada imediata</span>
                <Button size="lg" className="mt-4 w-full md:w-auto" asChild>
                  <a href="#contact">Marcar Visita</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Detalhes Chave Section */}
        <section className="py-16 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <h2 className="font-headline text-2xl font-bold mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-primary rounded-full" /> Detalhes Chave
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {keyDetails.map((detail, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-snug">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Media / Location Toggle Section */}
        <section className="py-16 md:py-24 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center mb-10">
              <div className="inline-flex p-1 bg-muted rounded-full shadow-inner mb-8">
                <button
                  onClick={() => setActiveView('media')}
                  className={cn(
                    "flex items-center gap-2 px-6 py-2 rounded-full transition-all text-sm font-medium",
                    activeView === 'media' ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Layout className="w-4 h-4" /> Planta e Video
                </button>
                <button
                  onClick={() => setActiveView('map')}
                  className={cn(
                    "flex items-center gap-2 px-6 py-2 rounded-full transition-all text-sm font-medium",
                    activeView === 'map' ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Map className="w-4 h-4" /> Localização
                </button>
              </div>

              <div className="w-full max-w-5xl aspect-video bg-muted rounded-2xl overflow-hidden shadow-xl">
                {activeView === 'media' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    {/* Video Placeholder */}
                    <div className="relative bg-black flex items-center justify-center group cursor-pointer border-r border-background/10">
                      <img 
                        src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg" 
                        alt="Video Thumbnail" 
                        className="absolute inset-0 w-full h-full object-cover opacity-60"
                      />
                      <div className="relative z-10 bg-primary/90 text-white p-6 rounded-full transform group-hover:scale-110 transition-transform">
                        <Play className="w-10 h-10 fill-current" />
                      </div>
                      <div className="absolute bottom-6 left-6 text-white text-lg font-bold">Ver Vídeo Tour</div>
                    </div>
                    {/* Floor Plan Placeholder */}
                    <div className="bg-white flex flex-col items-center justify-center p-8">
                      <div className="flex items-center gap-2 mb-4 text-muted-foreground font-medium">
                        <Home className="w-5 h-5" /> Planta da Habitação
                      </div>
                      <img 
                        src="https://placehold.co/600x400/fff/333?text=Planta+do+Imóvel" 
                        alt="Planta do Imóvel" 
                        className="max-w-full h-auto"
                      />
                      <Button variant="ghost" className="mt-4" size="sm">
                        <Maximize className="w-4 h-4 mr-2" /> Ampliar Planta
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full relative">
                    <iframe
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      scrolling="no"
                      marginHeight={0}
                      marginWidth={0}
                      src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Pa%C3%A7os%20de%20Ferreira,Portugal+(Rabisco%20Radical)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                      title="Location Map"
                    ></iframe>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Specs Section (Placeholder) */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-headline text-3xl font-bold mb-10 flex items-center gap-3">
                <ChevronRight className="w-8 h-8 text-primary" /> Especificações Técnicas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-l-4 border-primary pl-4">Zonas Sociais</h3>
                  <ul className="space-y-3 text-muted-foreground leading-relaxed">
                    <li>• Sala em open space com 45m²</li>
                    <li>• Cozinha equipada com eletrodomésticos classe A++</li>
                    <li>• Ilha central em pedra natural</li>
                    <li>• Janelas panorâmicas com vidros duplos e corte térmico</li>
                  </ul>
                </div>
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-l-4 border-primary pl-4">Zonas Privadas</h3>
                  <ul className="space-y-3 text-muted-foreground leading-relaxed">
                    <li>• Suite principal com closet embutido</li>
                    <li>• Quarto secundário com 14m²</li>
                    <li>• Divisão extra (+1) ideal para escritório ou arrumos</li>
                    <li>• Pavimento flutuante de alta resistência (AC5)</li>
                  </ul>
                </div>
              </div>
              <div className="mt-16 p-8 bg-primary/5 rounded-xl border border-primary/10">
                <p className="italic text-center text-lg text-muted-foreground">
                  "Este imóvel foi totalmente remodelado pela Rabisco Radical, assegurando os mais altos padrões de conforto, isolamento e design contemporâneo."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <SectionAnimator>
          <ContactSection />
        </SectionAnimator>
      </main>

      <Footer />
    </div>
  );
}
