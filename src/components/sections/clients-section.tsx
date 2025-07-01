import Image from 'next/image';

const clients: { name: string; hint: string; src?: string }[] = [
  { name: 'ACP', src: '/acplogo.png', hint: 'ACP Logo' },
  { name: 'Mr. Blue', src: '/mrbluelogo.png', hint: 'Mr Blue Logo' },
  { name: 'Alpha Corp', hint: 'modern logo' },
  { name: 'Quantum Innovations', hint: 'tech logo' },
  { name: 'Zenith Group', hint: 'minimalist logo' },
  { name: 'Pinnacle Enterprises', hint: 'corporate logo' },
  { name: 'Starlight Solutions', hint: 'creative logo' },
  { name: 'Vertex Holdings', hint: 'geometric logo' },
];

const ClientsSection = () => {
  return (
    <section id="clients" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">Clientes de Destaque</h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Temos o orgulho de colaborar com empresas líderes em diversas indústrias.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 items-center">
          {clients.map((client) => (
            <div key={client.name} className="flex justify-center" title={client.name}>
              <Image
                src={client.src || `https://placehold.co/150x75.png`}
                alt={client.name}
                data-ai-hint={client.hint}
                width={150}
                height={75}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
