import { Paintbrush, KeyRound, Grid3x3, Ruler } from 'lucide-react';

const services = [
  {
    icon: Paintbrush,
    title: 'Remodelações de Interiores',
    description: 'Transformamos espaços comerciais e corporativos com soluções modernas e funcionais.',
  },
  {
    icon: KeyRound,
    title: 'Obras Chave na Mão',
    description: 'Gerimos o seu projeto do início ao fim, garantindo qualidade e cumprimento de prazos.',
  },
  {
    icon: Grid3x3,
    title: 'Tetos Falsos e Divisórias',
    description: 'Soluções versáteis para otimização de espaços, com foco em estética e acústica.',
  },
  {
    icon: Ruler,
    title: 'Consultoria de Projeto',
    description: 'Colaboramos com arquitetos e engenheiros para garantir a execução perfeita dos seus planos.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">Os Nossos Serviços</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Da concepção à execução, oferecemos um leque completo de serviços para dar vida ao seu projeto.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.title} className="group p-6 rounded-lg transition-all duration-300 text-center">
              <div className="mb-4 inline-block p-4 rounded-full bg-secondary group-hover:bg-primary/10 transition-colors duration-300">
                <service.icon className="w-10 h-10 text-primary transition-colors duration-300" />
              </div>
              <h3 className="font-headline text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
