import { CinematicSection } from '@/components/sections/CinematicSection';
import { BlueprintSection } from '@/components/sections/BlueprintSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import PricingSection from '@/components/sections/PricingSection';
import CTASection from '@/components/sections/CTASection';
import ContactSection from '@/components/sections/ContactSection';
import { ClientOnly } from '@/components/ui/ClientOnly';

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
      <CTASection />
      {/* ClientOnly evita hydration mismatch por extensiones de browser (ej. LastPass)
          que inyectan divs dentro de inputs de MUI antes de que React hidrate */}
      <ClientOnly>
        <ContactSection />
      </ClientOnly>
    </main>
  );
}
