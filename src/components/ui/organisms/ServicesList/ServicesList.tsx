'use client';

import Link from 'next/link';
import { ReactNode } from 'react';
import { Section } from '@/components/ui/atoms/Section/Section';
import { SectionHeading } from '@/components/ui/molecules/SectionHeading/SectionHeading';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { addDelay, animationVariants } from '@/utils/animations';
import { buttonStyles } from '@/components/ui/atoms/Button/Button';
import { scrollToElementId } from '@/utils/scroll';

// Sections of the /services page, opened from its hero list. "#contact" is the contact form,
// also opened from that list.

type Card = {
  title: string;
  body: string;
  button?: { text: string; href: string };
  smallLink?: { text: string; href: string };
};

const customDevelopment: Card[] = [
  {
    title: 'UX + Product Design',
    body: 'Wireframes, prototypes and polished interfaces that make complex software feel simple to use.',
  },
  {
    title: 'Custom Web Applications',
    body: 'Purpose-built web platforms, portals and internal tools designed around how your business actually works.',
  },
  {
    title: 'Mobile Apps',
    body: 'Native and cross-platform apps for iOS and Android, from first prototype to App Store launch.',
  },
  {
    title: 'AI Integration',
    body: 'Practical AI features that save your team time, like smart search, document processing, assistants and automation.',
  },
  {
    title: 'Legacy Modernization',
    body: 'We untangle aging systems and move them to modern, maintainable technology without disrupting your operations.',
    smallLink: {
      text: 'Just need an older PHP app brought current? See PHP Rescue.',
      href: '/care/php',
    },
  },
];

const careAndSupport: Card[] = [
  {
    title: 'Website Care Plans',
    body: 'WordPress hosting, updates and security checks for one flat monthly rate. We keep your site fast, secure and current.',
    button: { text: 'See Care Plans', href: '/care/wordpress' },
  },
  {
    title: 'PHP Rescue and App Care',
    body: "Don't rebuild it. Rescue it. We bring older PHP apps up to date for a fixed price, then keep them there with a simple monthly plan.",
    button: { text: 'Rescue My App', href: '/care/php' },
  },
  {
    title: 'Application Support',
    body: 'Monitoring, maintenance and new features for the software we build, so it keeps working as your business grows.',
    button: { text: 'Talk to Us', href: '#contact' },
  },
];

// Page links use next/link; same-page anchors (#contact) go through scrollToElementId, so the
// hero list opens that section instead of the browser jumping to it while it's closed.
const SmartLink = ({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) =>
  href.startsWith('#') ? (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollToElementId(href.slice(1));
      }}
    >
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );

const smallLinkClass = 'text-sm text-black underline transition-colors hover:text-red';

const CardGrid = ({ cards }: { cards: Card[] }) => (
  // Flex-wrap so a short last row (5 cards in rows of 3) stays centered.
  <div className="mx-4 flex flex-wrap justify-center gap-4 md:mx-8 md:gap-8">
    {cards.map((card, i) => (
      <AnimateOnScrollDiv
        key={card.title}
        variants={addDelay(animationVariants.processTile, 0.1 * (i + 1))}
        className={'w-full md:w-[calc(50%-1rem)] xl:w-[calc(33.333%-1.334rem)] [&>*]:h-full'}
      >
        <div className="group flex h-full flex-col items-center border-2 border-greyOutline bg-white p-8 text-center shadow-none transition-all duration-500 hover:border-transparent hover:shadow-2xl">
          <h3 className="mb-2 mt-1 font-heading font-semibold uppercase tracking-wider text-black transition-colors duration-500 group-hover:text-red">
            {card.title}
          </h3>
          <div className="mx-auto my-4 mt-3 w-[60px] border-b-2 border-b-red"></div>
          <p className={'flex-1 text-sm leading-relaxed'}>{card.body}</p>
          {card.button && (
            <SmartLink
              href={card.button.href}
              className={`${buttonStyles({ variant: 'blueOutline' })} mt-8`}
            >
              {card.button.text}
            </SmartLink>
          )}
          {card.smallLink && (
            <Link href={card.smallLink.href} className={`${smallLinkClass} mt-6 text-xs`}>
              {card.smallLink.text}
            </Link>
          )}
        </div>
      </AnimateOnScrollDiv>
    ))}
  </div>
);

const Intro = ({ children, compact }: { children: ReactNode; compact: boolean }) => (
  <p
    className={`mx-auto max-w-3xl px-4 text-center leading-relaxed [text-wrap:pretty] ${
      compact ? 'mb-6' : '-mt-6 mb-12'
    }`}
  >
    {children}
  </p>
);

// `compact` (all three sections): no heading and tighter spacing, for opening inside the
// services page hero list.
export const CustomDevelopmentSection = ({ compact = false }: { compact?: boolean }) => (
  <Section id={'custom-development'} className={compact ? '!pb-10 !pt-6' : '!pb-10 lg:!pb-16'}>
    {!compact && <SectionHeading caption={'Services'} title={'Custom Development'} />}
    <Intro compact={compact}>
      Senior engineers working with AI-assisted tools, so custom software gets built faster and for
      less than you might expect.
    </Intro>
    <CardGrid cards={customDevelopment} />
  </Section>
);

export const CareSupportSection = ({ compact = false }: { compact?: boolean }) => (
  <Section id={'care'} className={compact ? '!pb-10 !pt-6' : '!py-10 lg:!py-16'}>
    {!compact && (
      <SectionHeading caption={'Care and Support'} title={'Your website and apps, looked after.'} />
    )}
    <Intro compact={compact}>
      Most software doesn&apos;t fail all at once. It drifts out of date until it becomes an easy
      target. We keep it safe, current and working, so you don&apos;t have to think about it.
    </Intro>
    <CardGrid cards={careAndSupport} />
    <Link href={'/check'} className={`${smallLinkClass} mt-8 px-4 text-center`}>
      Not sure what you&apos;re running? Get a free website and PHP check.
    </Link>
  </Section>
);

export const HostingSection = ({ compact = false }: { compact?: boolean }) => (
  <Section id={'hosting'} className={compact ? 'px-4 !pb-10 !pt-6' : '!py-10 px-4 lg:!py-16'}>
    <AnimateOnScrollDiv
      variants={animationVariants.fadeInUp}
      className={
        'mx-4 flex w-full max-w-5xl flex-col items-center gap-6 border-2 border-greyOutline p-8 text-center md:mx-8 md:p-12'
      }
    >
      {!compact && <div className={'font-heading uppercase text-red'}>Hosting</div>}
      <p className={'max-w-3xl text-lg leading-relaxed [text-wrap:pretty]'}>
        White-glove hosting for your application, or we&apos;ll work with the hosting provider you
        already use and build a plan around your requirements. WordPress sites are hosted on Kinsta
        as part of our{' '}
        <Link href={'/care/wordpress'} className={'underline hover:text-red'}>
          Website Care Plans
        </Link>
        .
      </p>
      <SmartLink href={'#contact'} className={buttonStyles({ variant: 'blueOutline' })}>
        Ask About Hosting
      </SmartLink>
    </AnimateOnScrollDiv>
  </Section>
);
