import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/ui/organisms/Care/Care';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { CheckForm } from './CheckForm';

export const metadata: Metadata = {
  title: 'Free Website and PHP Check | Rocket Jones',
  description:
    "Send us a URL and we'll tell you what WordPress or PHP version you're likely running and what it would take to bring it current. Free, and no obligation.",
};

export default function CheckPage() {
  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <PageHero
        caption={'Free Website and PHP Check'}
        title={'Find out where your site stands.'}
        body={
          "Send us a URL and we'll tell you what you're likely running and what it would take to bring it current. Free, no obligation, no jargon."
        }
      />
      <div className={'bg-gradient-to-r from-gray-100 to-gray-300 px-8 py-16'}>
        <div className={'mx-auto max-w-xl'}>
          <Suspense>
            <CheckForm />
          </Suspense>
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </main>
  );
}
