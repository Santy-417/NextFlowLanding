import { CinematicSection } from '@/components/sections/CinematicSection';
import { BlueprintSection } from '@/components/sections/BlueprintSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import PricingSection from '@/components/sections/PricingSection';
import ContactSection from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <main>
      <CinematicSection />
      <BlueprintSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      {/* ClientsSection está oculta: sus cifras y el testimonio son de ejemplo. Volver a incluirla con casos reales. */}
      <PricingSection />
      <ContactSection />
    </main>
  );
}
