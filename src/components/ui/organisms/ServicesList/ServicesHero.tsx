'use client';

import { ListHero } from '@/components/ui/organisms/ListHero/ListHero';
import { Contact } from '@/components/ui/organisms/Contact/Contact';
import {
  CareSupportSection,
  CustomDevelopmentSection,
  HostingSection,
} from '@/components/ui/organisms/ServicesList/ServicesList';

// Services page hero, set up like the homepage's: each item opens its section in place.
// Ids match the header's Services menu links (/services#custom-development etc.).
const SERVICE_LINKS = [
  { name: 'Custom Development', id: 'custom-development' },
  { name: 'Care and Support', id: 'care' },
  { name: 'Hosting', id: 'hosting' },
  { name: 'Contact Us', id: 'contact' },
];

const PANELS: Record<string, () => JSX.Element> = {
  'custom-development': () => <CustomDevelopmentSection compact />,
  care: () => <CareSupportSection compact />,
  hosting: () => <HostingSection compact />,
  contact: () => <Contact compact />,
};

export const ServicesHero = () => (
  <ListHero
    eyebrow={'Services'}
    title={['Wherever your software is, we can help.']}
    sub={
      "Starting something new, growing what you have, or keeping an older system running safely? Pick a starting point below, or tell us what's going on and we'll point you to the right one."
    }
    links={SERVICE_LINKS}
    panels={PANELS}
    blueIds={['contact']}
  />
);
