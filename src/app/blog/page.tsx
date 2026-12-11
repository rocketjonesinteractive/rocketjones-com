import type { Metadata } from 'next';
import { Blog } from '@/components/ui/organisms/Blog/Blog';
import { Contact } from '@/components/ui/organisms/Contact/Contact';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';

export const metadata: Metadata = {
  title: 'Rocket Blog | Rocket Jones',
  description:
    'Articles from the Rocket Jones team on custom software, websites, care and keeping your technology running.',
};

export default function BlogPage() {
  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <Blog />
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
