import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, ButtonLink } from '@/components/ui/organisms/Care/Care';
import { Section } from '@/components/ui/atoms/Section/Section';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { PENDING } from '@/data/CareData';
import { episodes, getEpisode } from '@/data/PodcastData';

const showName = PENDING.podcastName ?? 'The Rocket Jones Podcast';

type Props = { params: { episodeSlug: string } };

export const generateStaticParams = () => episodes.map((e) => ({ episodeSlug: e.slug }));

export const generateMetadata = ({ params }: Props): Metadata => {
  const episode = getEpisode(params.episodeSlug);
  if (!episode) return {};
  return {
    title: `${episode.title} | ${showName}`,
    description: episode.summary,
  };
};

// Episode page template (launch week, Jan 4, 2027).
export default function PodcastEpisodePage({ params }: Props) {
  const episode = getEpisode(params.episodeSlug);
  if (!episode) return notFound();

  const date = new Date(`${episode.date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <PageHero
        caption={`${showName} · Episode ${episode.number}`}
        title={episode.title}
        body={episode.summary}
      />
      <Section className={'!py-12 px-4 lg:!py-16'}>
        <div className={'w-full max-w-3xl'}>
          <div
            className={'mb-8 text-center font-heading text-sm uppercase tracking-wider text-black'}
          >
            {date} &nbsp;·&nbsp; {episode.duration}
          </div>
          {episode.embedUrl && (
            <iframe
              src={episode.embedUrl}
              title={`Listen: ${episode.title}`}
              className={'mb-10 h-[180px] w-full border-0'}
              loading={'lazy'}
              allow={'autoplay; clipboard-write; encrypted-media'}
            />
          )}
          {episode.notesHtml && (
            <div
              className={'leading-relaxed'}
              dangerouslySetInnerHTML={{ __html: episode.notesHtml }}
            />
          )}
          <div className={'mt-12 flex flex-col items-center gap-6 text-center'}>
            <ButtonLink href={'/#contact'}>Schedule a Free Consultation</ButtonLink>
            <Link href={'/podcast'} className={'text-sm text-black underline hover:text-red'}>
              &larr; All episodes
            </Link>
          </div>
        </div>
      </Section>
      <Footer />
      <ScrollToTop />
    </main>
  );
}
