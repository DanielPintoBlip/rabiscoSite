import Header from '@/components/layout/header';
import ConstructionHero from '@/components/sections/construction-hero';
import ConstructionGallery from '@/components/sections/construction-gallery';
import ContactSection from '@/components/sections/contact-section';
import Footer from '@/components/layout/footer';
import SectionAnimator from '@/components/animations/section-animator';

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
      <Footer />
    </div>
  );
}
