import type { Metadata } from 'next';
import HeroSection from '@/components/home/hero-section';
import AboutSection from '@/components/home/about-section';
import AwardsSection from '@/components/home/awards-section';
import ExperienceSection from '@/components/home/experience-section';
import ContactSection from '@/components/home/contact-section';
import Footer from '@/components/site/footer';

// Set per page: a canonical in the layout would be inherited by every route.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <AwardsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
