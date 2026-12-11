'use client';

import Link from 'next/link';
import { ReactNode } from 'react';
import { Section } from '@/components/ui/atoms/Section/Section';
import { SectionHeading } from '@/components/ui/molecules/SectionHeading/SectionHeading';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { addDelay, animationVariants } from '@/utils/animations';
import { buttonStyles } from '@/components/ui/atoms/Button/Button';
import CloudIcon from '@/../public/img/icons/upload-cloud.svg';

// Homepage "What we do" overview: one column per service line, each pointing into /services.

const iconClass = 'h-10 w-10 text-red';

const CodeIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden className={iconClass}>
    <path
      d="M11 10l-6 6 6 6M21 10l6 6-6 6M18 6l-4 20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden className={iconClass}>
    <path
      d="M16 3l10 4v8c0 6.5-4.2 11.5-10 14-5.8-2.5-10-7.5-10-14V7l10-4z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M11.5 16l3 3 6-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type Column = {
  icon: ReactNode;
  title: string;
  sentence: string;
  items: { text: string; href: string }[];
  link: { text: string; href: string };
};

const dev = '/services#custom-development';
const hosting = '/services#hosting';

const columns: Column[] = [
  {
    icon: <CodeIcon />,
    title: 'Custom Development',
    sentence: 'Web apps, mobile apps and AI features, from a focused tool to a full platform.',
    items: [
      'UX + Product Design',
      'Custom Web Applications',
      'Mobile Apps',
      'AI Integration',
      'Legacy Modernization',
    ].map((text) => ({ text, href: dev })),
    link: { text: 'Explore custom development', href: dev },
  },
  {
    icon: <ShieldIcon />,
    title: 'Care and Support',
    sentence:
      'Updates, security checks and support that keep your website and apps safe and running.',
    items: [
      { text: 'Website Care Plans for WordPress', href: '/care/wordpress' },
      { text: 'PHP Rescue and App Care', href: '/care/php' },
      { text: 'Application Support', href: '/services#care' },
    ],
    link: { text: 'Explore care and support', href: '/services#care' },
  },
  {
    icon: <CloudIcon aria-hidden className={iconClass} />,
    title: 'Hosting',
    sentence: 'Reliable hosting on our infrastructure or yours.',
    items: [
      'Managed application hosting',
      'WordPress hosting on Kinsta',
      'Support for your current provider',
    ].map((text) => ({ text, href: hosting })),
    link: { text: 'Explore hosting', href: hosting },
  },
];

export const WhatWeDo = () => (
  // No overflow-hidden here: the seam connector reaches 160px up into "Who We Are".
  // The homepage wraps both sections in an overflow-x clip instead.
  <div className="relative w-full bg-[#EBEBEB]">
    <div
      aria-hidden="true"
      className="circuit-traces-gray pointer-events-none absolute inset-0 z-0"
    />
    {/* Its y=160 line sits exactly on the boundary with the section above. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={'/img/circuit-seam-gray.svg'}
      alt={''}
      aria-hidden="true"
      className={
        'pointer-events-none absolute left-1/2 top-[-160px] z-0 h-[340px] w-[1440px] max-w-none -translate-x-1/2'
      }
    />
    <Section id={'what-we-do'} className={'relative z-[1] !py-14 px-4 lg:!pb-24 lg:!pt-0'}>
      <SectionHeading title={'What we do'} />
      <p
        className={
          'mx-auto -mt-6 mb-12 max-w-3xl text-center leading-relaxed text-[#555555] [text-wrap:pretty]'
        }
      >
        Design, development, hosting and care, all handled by one experienced team.
      </p>

      <div className={'grid w-full max-w-6xl gap-4 md:gap-8 lg:grid-cols-3'}>
        {columns.map((col, i) => (
          <AnimateOnScrollDiv
            key={col.title}
            variants={addDelay(animationVariants.processTile, 0.15 * (i + 1))}
            className={'[&>*]:h-full'}
          >
            <div
              className={
                'flex h-full flex-col border-2 border-greyOutline bg-white p-8 transition-all duration-500 hover:border-transparent hover:shadow-2xl'
              }
            >
              {/* Fixed height keeps the three cards aligned when a heading wraps on narrower screens. */}
              <div className={'flex min-h-[48px] items-center gap-4'}>
                <span className={'shrink-0'}>{col.icon}</span>
                <h3
                  className={'font-heading text-base font-bold uppercase tracking-wide text-black'}
                >
                  {col.title}
                </h3>
              </div>
              <div className="my-4 w-[60px] border-b-2 border-b-red"></div>
              <p className={'text-sm leading-relaxed'}>{col.sentence}</p>
              <ul className={'mb-8 mt-6 flex-1 space-y-3 text-sm'}>
                {col.items.map((item) => (
                  <li key={item.text} className={'flex items-start gap-3'}>
                    <span className={'mt-[7px] h-2 w-2 shrink-0 bg-red'} aria-hidden />
                    <Link
                      href={item.href}
                      className={'text-black transition-colors hover:text-red hover:underline'}
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={col.link.href}
                className={
                  'self-start font-heading text-sm font-bold uppercase tracking-wide text-red underline-offset-4 hover:underline'
                }
              >
                {col.link.text} &rarr;
              </Link>
            </div>
          </AnimateOnScrollDiv>
        ))}
      </div>

      <Link href={'/services'} className={`${buttonStyles({ variant: 'primary' })} mt-12`}>
        See All Services
      </Link>
      <Link
        href={'/check'}
        className={'mt-6 text-center text-sm text-black underline transition-colors hover:text-red'}
      >
        Not sure what you&apos;re running? Get a free website and PHP check.
      </Link>
    </Section>
  </div>
);
