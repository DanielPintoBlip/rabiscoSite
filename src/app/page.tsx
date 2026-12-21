import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import ServicesSection from '@/components/sections/services-section';
import PortfolioSection from '@/components/sections/portfolio-section';
import ClientsSection from '@/components/sections/clients-section';
import FaqSection from '@/components/sections/faq-section';
import ContactSection from '@/components/sections/contact-section';
import SectionAnimator from '@/components/animations/section-animator';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SectionAnimator>
          <AboutSection />
        </SectionAnimator>
        <SectionAnimator>
          <ServicesSection />
        </SectionAnimator>
        {/* <SectionAnimator>
          <PortfolioSection />
        </SectionAnimator> */}
        <SectionAnimator>
          <ClientsSection />
        </SectionAnimator>
        <SectionAnimator>
          <FaqSection />
        </SectionAnimator>
        <SectionAnimator>
          <ContactSection />
        </SectionAnimator>
      </main>
      <Footer />
    </div>
  );
}
