import HeroSection from '@/components/home/hero-section';
import AboutSection from '@/components/home/about-section';
import AwardsSection from '@/components/home/awards-section';
import ExperienceSection from '@/components/home/experience-section';
import ProjectsSection from '@/components/home/projects-section';
import ContactSection from '@/components/home/contact-section';
import Footer from '@/components/site/footer';

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <AwardsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
