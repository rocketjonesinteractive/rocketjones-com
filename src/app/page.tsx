import { Hero } from '@/components/ui/organisms/Hero/Hero';
import { About } from '@/components/ui/organisms/About/About';
import { Testimonials } from '@/components/ui/organisms/Testimonials/Testimonials.tsx';
import { Process } from '@/components/ui/organisms/Process/Process';
import { Contact } from '@/components/ui/organisms/Contact/Contact';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { VideoOverlay } from '@/components/ui/organisms/VideoOverlay/VideoOverlay';
import { Promise } from '@/components/ui/organisms/Promise/Promise';
import { Blog } from '@/components/ui/organisms/Blog/Blog';
import { WhatWeDo } from '@/components/ui/organisms/WhatWeDo/WhatWeDo';

export default function Home() {
  return (
    <main id={'top'}>
      <Hero />
      <Testimonials />
      {/* Shared parent so the 1440px circuit seam between these two never scrolls sideways. */}
      <div className={'overflow-x-clip'}>
        <About />
        <WhatWeDo />
      </div>
      <Promise />
      <Process />
      <Blog />
      <Contact />
      <Footer />
      <ScrollToTop />
      <VideoOverlay />
    </main>
  );
}
