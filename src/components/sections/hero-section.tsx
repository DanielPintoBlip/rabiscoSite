'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] mt-16 sm:mt-20 flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/4792479/pexels-photo-4792479.jpeg"
          alt="Modern living room under renovation"
          data-ai-hint="interior renovation"
          fill
          priority
          style={{ objectFit: 'cover' }}
          className="opacity-20 dark:opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="mb-6 md:mb-8">
          <Image src="/logo1.svg" alt="Rabisco Radical Logo" width={224} height={224} className="h-40 w-40 sm:h-48 sm:w-48 md:h-56 md:w-56" />
        </div>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground">
          Remodelações que <span className="text-primary">Transformam</span> Espaços.
        </h1>
        <p className="max-w-3xl text-base sm:text-lg md:text-xl text-muted-foreground mb-8">
          Engenharia e design de interiores para projetos comerciais e profissionais. Cumprimos prazos, materializamos a sua visão e construímos confiança.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#portfolio">Ver os Nossos Projetos</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#services">Os Nossos Serviços</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Link href="#about" aria-label="Scroll down">
            <ArrowDown className="w-6 h-6 text-muted-foreground animate-bounce" />
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
