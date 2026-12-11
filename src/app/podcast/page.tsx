import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/organisms/Care/Care';
import { NetlifyForm } from '@/components/ui/organisms/NetlifyForm/NetlifyForm';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { PENDING, podcastComingSoon as copy } from '@/data/CareData';

const showName = PENDING.podcastName ?? 'The Rocket Jones Podcast';

export const metadata: Metadata = {
  title: `${showName} | Coming January 2027`,
  description: copy.body,
};

// Wave 1 "coming soon" page. Replaced by the full hub in Wave 2.
export default function PodcastPage() {
  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <PageHero
        caption={PENDING.podcastName ?? 'New Podcast'}
        title={copy.title}
        body={copy.body}
      />
      <div className={'grid md:grid-cols-2'}>
        <div className={'bg-gradient-to-r from-gray-100 to-gray-300 px-8 py-16 lg:px-16'}>
          <h2 className={'mb-8 text-center font-heading text-2xl text-black [text-wrap:balance]'}>
            {copy.notifyTitle}
          </h2>
          <NetlifyForm
            formName={'podcastNotify'}
            submitLabel={'Notify Me'}
            successMessage={"You're on the list. We'll email you when the first episode drops."}
            fields={[{ name: 'email', placeholder: 'Email:', type: 'email', required: true }]}
          />
        </div>
        <div className={'bg-gray-100 px-8 py-16 lg:px-16'}>
          <h2 className={'mb-8 text-center font-heading text-2xl text-black [text-wrap:balance]'}>
            {copy.topicTitle}
          </h2>
          <NetlifyForm
            formName={'podcastTopic'}
            submitLabel={'Suggest a Topic'}
            successMessage={'Thanks for the idea. We read every suggestion.'}
            fields={[
              { name: 'name', placeholder: 'Your Name (optional):' },
              { name: 'email', placeholder: 'Email (optional):', type: 'email' },
              { name: 'topic', placeholder: 'Your question or topic:', type: 'textarea', required: true },
            ]}
          />
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </main>
  );
}
