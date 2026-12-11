import type { Metadata } from 'next';
import { ServicesHero } from '@/components/ui/organisms/ServicesList/ServicesHero';
import { DotGrid } from '@/components/ui/molecules/DotGrid/DotGrid';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';

export const metadata: Metadata = {
  title: 'Services | Rocket Jones: Custom Development, Care and Hosting',
  description:
    'From the first wireframe to the years after launch, Rocket Jones designs, builds, hosts and cares for the software your business runs on.',
};

// Mirrors the homepage: a hero with a list whose items open each service section in place.
export default function ServicesPage() {
  return (
    <main id={'top'}>
      <DotGrid>
        <ServicesHero />
      </DotGrid>
      <Footer plain />
      <ScrollToTop />
    </main>
  );
}
