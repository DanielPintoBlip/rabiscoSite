import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CalendarCheck, Lightbulb, HeartHandshake } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const valueProps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: CalendarCheck,
    title: 'Prazos Cumpridos',
    description: 'Compromisso rigoroso com os prazos estipulados. A sua obra, entregue no tempo certo, sem surpresas.',
  },
  {
    icon: Lightbulb,
    title: 'Visão do Cliente',
    description: 'Auscultamos cada detalhe da sua ideia para criar soluções que materializam a sua visão com precisão e criatividade.',
  },
  {
    icon: HeartHandshake,
    title: 'Fidelização e Confiança',
    description: 'Construímos relações duradouras baseadas na qualidade do nosso trabalho, gerando confiança para futuros projetos.',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">A Nossa Proposta de Valor</h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Fundada na confiança, precisão e parceria. Estes são os pilares que sustentam cada projeto da Rabisco Radical.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueProps.map((prop) => (
            <Card key={prop.title} className="text-center border-2 border-transparent hover:border-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="p-6">
                <div className="mx-auto bg-primary/10 text-primary rounded-full p-4 w-fit mb-4">
                  <prop.icon className="w-8 h-8" />
                </div>
                <CardTitle className="font-headline text-xl md:text-2xl">{prop.title}</CardTitle>
                <CardDescription className="text-sm md:text-base text-muted-foreground pt-2">
                  {prop.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
