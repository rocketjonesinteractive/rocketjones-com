// Podcast episodes for /podcast/[episodeSlug]. Launches the week of Jan 4, 2027.
//
// Add one entry per episode. Episodes marked `draft: true` only show in local dev
// (`npm run dev`), so the template can be previewed before launch without going live.

export type Episode = {
  slug: string;
  number: number;
  title: string;
  date: string; // YYYY-MM-DD
  duration: string; // e.g. '32 min'
  summary: string;
  // Embed URL from the podcast host (e.g. a Spotify, Buzzsprout or Transistor iframe src).
  embedUrl?: string;
  // Episode notes; simple HTML is allowed.
  notesHtml?: string;
  draft?: boolean;
};

const allEpisodes: Episode[] = [
  {
    slug: 'example-episode',
    number: 1,
    title: 'Example episode title',
    date: '2027-01-05',
    duration: '30 min',
    summary:
      'Placeholder episode used to preview the template. Replace with the first real episode before launch.',
    notesHtml: '<p>Episode notes go here.</p>',
    draft: true,
  },
];

const showDrafts = process.env.NODE_ENV !== 'production';

export const episodes = allEpisodes.filter((e) => showDrafts || !e.draft);

export const getEpisode = (slug: string) => episodes.find((e) => e.slug === slug);
