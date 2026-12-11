'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store/app.store';
import { ListHero } from '@/components/ui/organisms/ListHero/ListHero';
import { About } from '@/components/ui/organisms/About/About';
import { WhatWeDo } from '@/components/ui/organisms/WhatWeDo/WhatWeDo';
import { Promise as RocketPromise } from '@/components/ui/organisms/Promise/Promise';
import { Process } from '@/components/ui/organisms/Process/Process';
import { Testimonials } from '@/components/ui/organisms/Testimonials/Testimonials';
import { Contact } from '@/components/ui/organisms/Contact/Contact';

// Homepage sections listed in the hero. Each item opens its section in place on click; those
// sections aren't shown anywhere else on the homepage.
const SECTION_LINKS = [
  { name: 'Who we are', id: 'about' },
  { name: 'What we do', id: 'what-we-do' },
  { name: 'The Rocket Promise', id: 'promise' },
  { name: 'The Rocket Process', id: 'process' },
  { name: 'Case Studies', id: 'case-studies' },
  { name: 'Contact Us', id: 'contact' },
];

const PANELS: Record<string, () => JSX.Element> = {
  about: () => <About compact />,
  'what-we-do': () => <WhatWeDo compact />,
  promise: () => <RocketPromise compact />,
  process: () => <Process compact />,
  'case-studies': () => <Testimonials compact />,
  contact: () => <Contact compact />,
};

export const Hero = () => {
  const { videoIsOpen } = useAppStore();

  // Lock page scroll while the video overlay (rendered on the home page) is open.
  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', videoIsOpen);
  }, [videoIsOpen]);

  return (
    <ListHero
      eyebrow={
        <>
          {/* Stacked on phones; one line with a dot from 600px up. */}
          <span className="block min-[600px]:inline">Custom Software</span>
          <span className="hidden min-[600px]:inline"> · </span>
          <span className="block min-[600px]:inline">Fort Collins, CO</span>
        </>
      }
      title={['Stop working around your software.', 'Start building it around your business.']}
      sub={
        <>
          Most software asks you to bend your business to fit it. We build software that fits your
          business exactly: your workflows, your future, your goals. With cutting edge development
          tools and a team of top-tier engineers, custom is more within reach than ever.
        </>
      }
      links={SECTION_LINKS}
      panels={PANELS}
      blueIds={['contact']}
      arrowIds={['about']}
    />
  );
};
