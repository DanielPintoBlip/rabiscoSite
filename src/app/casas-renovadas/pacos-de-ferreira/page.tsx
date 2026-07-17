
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
  Dialog, 
  DialogContent, 
  DialogTrigger 
} from '@/components/ui/dialog';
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
import imagesData from '@/app/lib/placeholder-images.json';

const projectImages = imagesData.projects.pacos_ferreira.gallery;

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
      
      <main className="flex-1 pt-16 md:pt-20">
        {/* Gallery Section */}
        <section className="bg-secondary/30">
          <div className="container mx-auto px-4 py-6 md:py-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-muted aspect-video flex items-center justify-center">
              <Carousel opts={{ loop: true }} className="w-full h-full">
                <CarouselContent className="h-full">
                  {projectImages.map((img, idx) => (
                   <CarouselItem key={idx}>
                   <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                     <img
                       src={img.src}
                       alt={`Gallery image ${idx + 1}`}
                       className="w-full h-full object-contain"
                     />
                   </div>
                 </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="absolute inset-0 flex items-center justify-between p-2 md:p-4 pointer-events-none">
                  <CarouselPrevious className="relative left-2 md:left-4 pointer-events-auto bg-background/50 backdrop-blur-sm border-none hover:bg-background" />
                  <CarouselNext className="relative right-2 md:right-4 pointer-events-auto bg-background/50 backdrop-blur-sm border-none hover:bg-background" />
                </div>
              </Carousel>
            </div>
          </div>
        </section>

        {/* Title & Key Specs Section */}
        <section className="py-8 md:py-12 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm md:text-base">Paços de Ferreira, Portugal</span>
                </div>
                <h1 className="font-headline text-2xl md:text-5xl font-bold leading-tight">
                  Apartamento T2+1 Renovado em Paços de Ferreira | 120m²
                </h1>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  <Badge variant="secondary" className="px-3 py-1 text-xs md:text-sm font-medium">
                    <Maximize className="w-3 h-3 mr-1" /> 120 m²
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-xs md:text-sm font-medium">
                    <BedDouble className="w-3 h-3 mr-1" /> T2+1
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-xs md:text-sm font-medium">
                    <Bath className="w-3 h-3 mr-1" /> 2 WC
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-xs md:text-sm font-medium">
                    <Car className="w-3 h-3 mr-1" /> Lugar de estacionamento
                  </Badge>
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 shrink-0 w-full md:w-auto">
                <div className="text-3xl md:text-4xl font-headline font-bold text-primary">
                  220.000€
                </div>
                <span className="text-muted-foreground text-sm">Em construção</span>
                <Button size="lg" className="mt-4 w-full md:w-auto" asChild>
                  <a href="#contact">Marcar Visita</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Detalhes Chave Section */}
        <section className="py-12 md:py-16 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-headline text-2xl md:text-3xl font-bold mb-10 inline-flex items-center gap-3">
                <div className="w-1 h-8 bg-primary rounded-full" /> Detalhes Chave
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-3xl mx-auto">
                {keyDetails.map((detail, index) => (
                  <div key={index} className="flex flex-col items-center text-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    </div>
                    <span className="text-muted-foreground leading-snug text-sm md:text-base font-medium">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Description Section */}
        <section className="py-12 md:py-24 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-headline text-2xl md:text-3xl font-bold mb-10">Descrição Detalhada</h2>
              
              <div className="space-y-8 text-muted-foreground leading-relaxed text-center text-sm md:text-base max-w-3xl mx-auto">
                <p>
                  Este apartamento T2+1 renovado em Paços de Ferreira é uma excelente oportunidade para quem procura uma casa moderna, funcional e pronta a habitar, junto de todos os serviços essenciais.
                </p>
                <p>
                  Com 120 m² de área, este imóvel destaca-se pelo seu design contemporâneo, espaços amplos e acabamentos de qualidade. Ideal para famílias, casais ou compradores que procuram uma casa renovada sem necessidade de obras.
                </p>

                <div className="space-y-4">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">Acabamentos modernos pensados para o dia a dia</h3>
                  <p>
                    Situado no primeiro andar de um edifício bem localizado perto do centro de Paços de Ferreira, este apartamento T2+1 apresenta um layout amplo com open space e janelas panorâmicas que oferecem uma abundância de luz natural.
                  </p>
                  <p>
                    A sala de convívio é espaçosa e integrada com uma cozinha em conceito open space. A cozinha é oferecida totalmente equipada e mobilada com acabamentos robustos, detalhes modernos e eletrodomésticos novos de alta qualidade.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">Espaços privados confortáveis e funcionais</h3>
                  <p>A área privada inclui dois quartos com armários embutidos, sendo o quarto principal uma suite privativa. Conta ainda com uma divisão adicional (+1) ideal para escritório ou colset, além de lavandaria independente.</p>
                  <p>
                    As janelas panorâmicas permitem uma excelente entrada de luz natural, criando ambientes mais luminosos, agradáveis e valorizando a vista exterior.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">Localização privilegiada e comodidade</h3>
                  <p>
                    O apartamento inclui lugar de estacionamento e está localizado a menos de 10 minutos do centro de Paços de Ferreira, de escolas, supermercados e todos os serviços essenciais.
                  </p>
                  <p>
                    Para quem valoriza a mobilidade, este apartamento beneficia ainda de acesso rápido à N209, com ligação facilitada à A42 e A4, permitindo deslocações rápidas para outras localidades da região.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Media / Location Toggle Section */}
        <section className="py-12 md:py-24 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center mb-10">
              <div className="inline-flex p-1 bg-muted rounded-full shadow-inner mb-8 overflow-x-auto max-w-full">
                <button
                  onClick={() => setActiveView('media')}
                  className={cn(
                    "flex items-center gap-2 px-4 md:px-6 py-2 rounded-full transition-all text-sm font-medium whitespace-nowrap",
                    activeView === 'media' ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Layout className="w-4 h-4" /> Planta e Video
                </button>
                <button
                  onClick={() => setActiveView('map')}
                  className={cn(
                    "flex items-center gap-2 px-4 md:px-6 py-2 rounded-full transition-all text-sm font-medium whitespace-nowrap",
                    activeView === 'map' ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Map className="w-4 h-4" /> Localização
                </button>
              </div>

              <div className="w-full max-w-5xl aspect-video bg-muted rounded-2xl overflow-hidden shadow-xl">
                {activeView === 'media' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    {/* Video Section */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="relative bg-black flex items-center justify-center group cursor-pointer border-b md:border-b-0 md:border-r border-background/10 h-1/2 md:h-full">
                          <img 
                            src={imagesData.projects.pacos_ferreira.main} 
                            alt="Video Thumbnail" 
                            className="absolute inset-0 w-full h-full object-cover opacity-60"
                          />
                          <div className="relative z-10 bg-primary/90 text-white p-4 md:p-6 rounded-full transform group-hover:scale-110 transition-transform">
                            <Play className="w-6 h-6 md:w-10 md:h-10 fill-current" />
                          </div>
                          <div className="absolute bottom-4 left-4 text-white text-base md:text-lg font-bold">Ver Vídeo Tour</div>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl p-0 bg-black border-none overflow-hidden aspect-video">
                        <iframe
                          width="100%"
                          height="100%"
                          src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                          title="Video Tour"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        ></iframe>
                      </DialogContent>
                    </Dialog>

                    {/* Floor Plan Placeholder */}
                    <div className="bg-white flex flex-col items-center justify-center p-4 md:p-8 h-1/2 md:h-full">
                      <div className="flex items-center gap-2 mb-2 md:mb-4 text-muted-foreground font-medium text-xs md:text-sm">
                        <Home className="w-4 h-4 md:w-5 md:h-5" /> Planta da Habitação
                      </div>
                      <img 
                        src="https://placehold.co/600x400/fff/333?text=Planta+do+Imóvel" 
                        alt="Planta do Imóvel" 
                        className="max-h-[60%] md:max-h-full w-auto object-contain"
                      />
                      <Button variant="ghost" className="mt-2 md:mt-4" size="sm">
                        <Maximize className="w-4 h-4 mr-2" /> Ampliar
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

        {/* Detailed Specs Section */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-headline text-2xl md:text-3xl font-bold mb-10 flex items-center gap-3 justify-center">
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-primary" /> Especificações Técnicas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-6 text-center md:text-left">
                  <h3 className="text-lg md:text-xl font-bold border-b md:border-b-0 md:border-l-4 border-primary pb-2 md:pb-0 md:pl-4">Zonas Sociais</h3>
                  <ul className="space-y-3 text-muted-foreground leading-relaxed text-sm md:text-base">
                    <li>• Sala em open space com 45m²</li>
                    <li>• Cozinha equipada com eletrodomésticos classe A++</li>
                    <li>• Ilha central em pedra natural</li>
                    <li>• Janelas panorâmicas com vidros duplos e corte térmico</li>
                  </ul>
                </div>
                <div className="space-y-6 text-center md:text-left">
                  <h3 className="text-lg md:text-xl font-bold border-b md:border-b-0 md:border-l-4 border-primary pb-2 md:pb-0 md:pl-4">Zonas Privadas</h3>
                  <ul className="space-y-3 text-muted-foreground leading-relaxed text-sm md:text-base">
                    <li>• Suite principal com closet embutido</li>
                    <li>• Quarto secundário com 14m²</li>
                    <li>• Divisão extra (+1) ideal para escritório ou arrumos</li>
                    <li>• Pavimento flutuante de alta resistência (AC5)</li>
                  </ul>
                </div>
              </div>
              <div className="mt-12 md:mt-16 p-6 md:p-8 bg-primary/5 rounded-xl border border-primary/10">
                <p className="italic text-center text-base md:text-lg text-muted-foreground">
                  "Este imóvel foi totalmente remodelado pela Rabisco Radical, assegurando os mais altos padrões de conforto, isolamento e design contemporâneo."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <SectionAnimator>
          <ContactSection title="Agende Já a Sua Visita" description={null} />
        </SectionAnimator>
      </main>

      <Footer />
    </div>
  );
}
