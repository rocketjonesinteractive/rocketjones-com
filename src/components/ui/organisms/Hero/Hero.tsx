'use client';

import { MouseEvent, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { scrollToElementId } from '@/utils/scroll';
import { useAppStore } from '@/store/app.store';

export const Hero = () => {
  const { videoIsOpen } = useAppStore();

  // Lock page scroll while the video overlay (rendered on the home page) is open.
  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', videoIsOpen);
  }, [videoIsOpen]);

  return (
    <section className="relative mt-[var(--header-height)] flex w-full flex-col overflow-hidden bg-white lg:min-h-[730px] lg:flex-row">
      <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 z-0" />
      <HeroCopy />
      <HeroPhoto />
    </section>
  );
};

// Shared size/shape for the hero CTAs: 18px bold, 56px tall (grows to fit two lines below 600px).
// On desktop (lg+) they drop to 14px / 48px so both fit side by side in the 440px copy column.
const heroButton =
  'flex min-h-[56px] w-full items-center justify-center rounded border-2 px-7 py-3 text-center font-heading text-lg font-bold leading-tight transition-colors min-[600px]:inline-flex min-[600px]:h-14 min-[600px]:w-auto min-[600px]:py-0 lg:h-12 lg:min-h-0 lg:whitespace-nowrap lg:px-4 lg:text-sm';

const HeroCopy = () => {
  const goToContact = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToElementId('contact');
  };

  return (
    <div className="relative z-[1] flex flex-col justify-center gap-6 px-6 py-8 lg:w-[560px] lg:shrink-0 lg:py-14 lg:pl-16 lg:pr-14">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="block h-[3px] w-8 shrink-0 bg-red" />
        <span className="font-heading text-xs font-bold uppercase leading-4 tracking-[0.12em] text-black">
          Custom Software · Fort Collins, CO
        </span>
      </div>

      <h1 className="m-0 font-heading text-[32px] font-extrabold leading-[38px] tracking-[-0.01em] text-black min-[600px]:text-[44px] min-[600px]:leading-[50px]">
        Stop working around your software. Start building it around you.
      </h1>

      <p className="m-0 font-body text-base leading-[25px] text-[#555555]">
        Most software asks you to bend your business to fit it. We build software that fits your
        business exactly, your workflows, your future, your goals. And with AI-assisted development
        and a team of top-tier engineers, custom is more within reach than it&apos;s ever been.
      </p>

      <div className="mt-2 flex flex-col gap-3 min-[600px]:flex-row min-[600px]:flex-wrap">
        <a
          href="#contact"
          onClick={goToContact}
          className={`${heroButton} border-red bg-red text-white hover:bg-white hover:text-red`}
        >
          Tell us what&apos;s holding you back
        </a>
        <Link
          href="/services"
          className={`${heroButton} border-black bg-black text-white hover:bg-white hover:text-black`}
        >
          Explore services
        </Link>
      </div>
    </div>
  );
};

const HeroPhoto = () => {
  return (
    <div className="relative z-[1] order-first w-full lg:order-none lg:flex lg:flex-1 lg:items-center lg:pb-12 lg:pr-16 lg:pt-12">
      {/* Border sits on this wrapper so the inner box keeps the photo's exact aspect ratio. */}
      <div className="w-full border-b-[6px] border-red lg:border-b-0 lg:border-l-[6px]">
        <div className="relative aspect-[5486/2968] w-full">
          <Image
            src="/img/hero-team-conference.jpg"
            alt="The Rocket Jones team laughing together around a conference table"
            fill
            priority
            sizes="(min-width: 1024px) calc(100vw - 624px), 100vw"
            className="object-cover"
            style={{ objectPosition: '30% 50%' }}
          />
        </div>
      </div>
    </div>
  );
};
