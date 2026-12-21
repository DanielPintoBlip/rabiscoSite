import type { Metadata } from 'next';
import Header from '@/components/layout/header';
import ConstructionHero from '@/components/sections/construction-hero';
import ConstructionGallery from '@/components/sections/construction-gallery';
import ContactSection from '@/components/sections/contact-section';
import Footer from '@/components/layout/footer';
import SectionAnimator from '@/components/animations/section-animator';

export const metadata: Metadata = {
  title: 'Casas Renovadas',
  description:
    'Moradias e apartamentos totalmente renovados pela Rabisco Radical, com acabamentos modernos, cozinhas equipadas e prontos a habitar.',
  alternates: {
    canonical: '/construcoes',
  },
  openGraph: {
    title: 'Casas Renovadas | Rabisco Radical',
    description:
      'Moradias e apartamentos totalmente renovados, prontos a habitar, com acabamentos modernos e cozinhas equipadas.',
    url: '/construcoes',
    images: ['/obras/pacos-ferreira/vendido.jpg'],
  },
};

export default function ConstrucoesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <ConstructionHero />
        <SectionAnimator>
          <ConstructionGallery />
        </SectionAnimator>
        <SectionAnimator>
          <ContactSection />
        </SectionAnimator>
      </main>
      <Footer variant="construcoes" />
    </div>
  );
}
