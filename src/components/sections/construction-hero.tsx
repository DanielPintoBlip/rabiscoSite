import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

const ConstructionHero = () => {
  return (
    <section
      id="construction-home"
      className="relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] mt-16 sm:mt-20 flex items-center justify-center text-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-construcao-1600.webp"
          srcSet="/hero-construcao-800.webp 800w, /hero-construcao-1600.webp 1600w"
          sizes="100vw"
          fetchPriority="high"
          alt="Moradia em construção"
          data-ai-hint="house construction"
          className="w-full h-full object-cover opacity-30 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground">
          Casas <span className="text-primary">renovadas</span> prontas a habitar.
        </h1>
        <p className="max-w-3xl text-base sm:text-lg md:text-xl text-muted-foreground mb-8">
          Moradias e apartamentos totalmente renovados com acabamentos modernos, cozinhas equipadas e em localizações convenientes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link href="#gallery">Explorar Projetos</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#contact">Solicitar Orçamento</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Link href="#gallery" aria-label="Scroll down">
          <ArrowDown className="w-6 h-6 text-muted-foreground animate-bounce" />
        </Link>
      </div>
    </section>
  );
};

export default ConstructionHero;
