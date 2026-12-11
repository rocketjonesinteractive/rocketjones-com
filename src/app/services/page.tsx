import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/organisms/Care/Care';
import {
  CareSupportSection,
  CustomDevelopmentSection,
  HostingSection,
  ServicesClosingCta,
  ServicesJumpLinks,
} from '@/components/ui/organisms/ServicesList/ServicesList';
import { Contact } from '@/components/ui/organisms/Contact/Contact';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';

export const metadata: Metadata = {
  title: 'Services | Rocket Jones: Custom Development, Care and Hosting',
  description:
    'From the first wireframe to the years after launch, Rocket Jones designs, builds, hosts and cares for the software your business runs on.',
};

export default function ServicesPage() {
  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <PageHero
        caption={'Services'}
        title={'Wherever your software is, we can help.'}
        body={
          "Starting something new, growing what you have, or keeping an older system running safely? Pick a starting point below, or tell us what's going on and we'll point you to the right one."
        }
      >
        <ServicesJumpLinks />
      </PageHero>
      <CustomDevelopmentSection />
      <CareSupportSection />
      <HostingSection />
      <ServicesClosingCta />
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
