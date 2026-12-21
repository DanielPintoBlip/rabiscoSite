import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] mt-16 sm:mt-20 flex items-center justify-center text-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-remodelacao-1600.webp"
          srcSet="/hero-remodelacao-800.webp 800w, /hero-remodelacao-1600.webp 1600w"
          sizes="100vw"
          fetchPriority="high"
          alt="Sala de estar em remodelação"
          data-ai-hint="interior renovation"
          className="w-full h-full object-cover opacity-30 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground">
          <span className="block text-sm sm:text-base font-medium uppercase tracking-widest text-muted-foreground mb-4">
            Rabisco Radical · Remodelações e Construção em Paços de Ferreira
          </span>
          Remodelações que <span className="text-primary">Transformam</span>{" "}
          Espaços.
        </h1>
        <p className="max-w-3xl text-base sm:text-lg md:text-xl text-muted-foreground mb-8">
          Engenharia e design de interiores para projetos comerciais e
          profissionais. Cumprimos prazos, materializamos a sua visão e
          construímos confiança.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link href="/construcoes">Casas Renovadas</Link>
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
