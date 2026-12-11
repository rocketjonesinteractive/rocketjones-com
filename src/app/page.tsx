import { Hero } from '@/components/ui/organisms/Hero/Hero';
import { DotGrid } from '@/components/ui/molecules/DotGrid/DotGrid';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { VideoOverlay } from '@/components/ui/organisms/VideoOverlay/VideoOverlay';

export default function Home() {
  return (
    <main id={'top'}>
      <DotGrid>
        <Hero />
      </DotGrid>
      <Footer plain />
      <ScrollToTop />
      <VideoOverlay />
    </main>
  );
}
