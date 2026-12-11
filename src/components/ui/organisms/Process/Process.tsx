'use client';

import { Section } from '@/components/ui/atoms/Section/Section';
import { SectionHeading } from '../../molecules/SectionHeading/SectionHeading';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { addDelay, animationVariants } from '@/utils/animations';
import { useAppStore } from '@/store/app.store';
import { scrollToElementId } from '@/utils/scroll.ts';
import { Button } from '../../atoms/Button/Button';
import Image from 'next/image';
import Link from 'next/link';

// `compact`: no heading and tighter spacing, for opening inside the hero list.
export const Process = ({ compact = false }: { compact?: boolean }) => {
  return (
    <div className={`relative w-full overflow-hidden ${compact ? '' : 'bg-white'}`}>
      <Section
        id={'process'}
        className={`relative z-[1] ${compact ? '!pb-10 !pt-6' : '!pb-10 lg:!pb-16'}`}
      >
        {!compact && (
          <SectionHeading
            caption={'Solutions at Every Stage'}
            title={
              <>
                The Rocket <span className={'font-semibold'}>Process</span>
              </>
            }
          />
        )}
        <div className="mx-4 grid gap-4 md:mx-8 md:grid-cols-2 md:gap-8 xl:grid-cols-4">
          <ProcessTile
            title={'Explore + Imagine'}
            description={
              'Some clients know exactly what they need. Most bring an idea that hasn’t taken shape yet, and that’s where we love to start. Together we explore the possibilities and define the scope. You’ll walk away with a clear direction and a ballpark estimate, with no obligation to move forward.'
            }
            stage={1}
            compact={compact}
            animDelay={0.2}
            videoId={'210969509'}
            videoTitle={'Rocket Jones: Stage 1: Explore + Imagine'}
          />
          <ProcessTile
            title={'Plan + Sketch'}
            description={
              'We turn the agreed direction into a detailed spec, like an architect’s blueprint, with wireframes or visuals if needed. We walk you through it, so before anything starts you know exactly what’s being built, why, and what it costs.'
            }
            stage={2}
            compact={compact}
            animDelay={0.4}
            videoId={'211012114'}
            videoTitle={'Rocket Jones: Stage 2: Plan + Sketch'}
          />
          <ProcessTile
            title={'Build + Test'}
            description={
              'With the plan approved, we build. Our engineers pair deep experience with AI-assisted development, so we move faster and keep costs down without cutting corners. Scheduled reviews and testing keep you involved and the product on target.'
            }
            stage={3}
            compact={compact}
            animDelay={0.6}
            videoId={'211013296'}
            videoTitle={'Rocket Jones: Stage 3: Build + Test'}
          />
          <ProcessTile
            title={'Support + Scale'}
            description={
              'Launch is the beginning, not the finish line. As technology and your business change, we stay on to monitor, adjust, and grow what we built together. Our Care Services keep your software secure, up to date, and running smoothly. It’s why our average client stays with us over eight years.'
            }
            stage={4}
            compact={compact}
            animDelay={0.8}
            link={{ text: 'Learn about care and support', href: '/services#care' }}
            videoId={'211017138'}
            videoTitle={'Rocket Jones: Stage 4: Support + Scale'}
          />
        </div>
        <AnimateOnScrollDiv variants={animationVariants.fadeInUp} className={'mt-4 w-full md:mt-8'}>
          <div
            className={`mx-4 flex flex-col items-center justify-center gap-4 border-2 border-greyOutline bg-white p-4 md:mx-8 md:gap-8 lg:flex-row ${
              compact ? 'sm:p-4' : 'sm:p-8'
            }`}
          >
            <h3
              className={`text-center font-heading text-[#006BA6] ${compact ? 'text-2xl' : 'text-3xl'}`}
            >
              Start Your Project With A <span className={'font-black'}>Free Consultation</span>
            </h3>
            <Button variant={'blueOutline'} onClick={() => scrollToElementId('contact')}>
              Schedule Now
            </Button>
          </div>
        </AnimateOnScrollDiv>
      </Section>
    </div>
  );
};

const ProcessTile = ({
  title,
  description,
  stage,
  animDelay,
  videoId,
  videoTitle,
  link,
  compact = false,
}: {
  link?: { text: string; href: string };
  compact?: boolean;
  title: string;
  description: string;
  stage: number;
  animDelay?: number;
  videoId: string;
  videoTitle: string;
}) => {
  const { toggleVideoOpen } = useAppStore();

  return (
    <AnimateOnScrollDiv variants={addDelay(animationVariants.processTile, animDelay ?? 0)}>
      <div
        className={
          'group h-full border-2 border-greyOutline bg-white shadow-none transition-all duration-500 hover:border-transparent hover:shadow-2xl'
        }
      >
        <div
          className={`flex h-full flex-col items-center justify-between text-center ${
            compact ? 'p-5' : 'p-8'
          }`}
        >
          <div className={'mb-0'}>
            <div
              className={
                'mx-auto mb-4 flex h-[48px] w-[48px] items-center justify-center rounded-[24px] border-2 border-grey font-heading text-lg font-semibold transition-all duration-500 group-hover:scale-125 group-hover:border-red group-hover:text-red'
              }
            >
              {stage}
            </div>
            <div className="mb-2 mt-1 font-heading font-semibold uppercase tracking-wider text-black">
              {title}
            </div>
            <div className="mx-auto my-4 mt-3 w-[60px] border-b-2 border-b-red"></div>
            {/*<div*/}
            {/*  className={*/}
            {/*    'relative mb-4 inline-block cursor-pointer font-heading text-xs font-semibold uppercase transition-colors hover:relative hover:text-red hover:transition-all '*/}
            {/*  }*/}
            {/*  onClick={() => toggleVideoOpen(videoId, videoTitle)}*/}
            {/*>*/}
            {/*  &#x25BA;&nbsp;&nbsp;Watch Video*/}
            {/*</div>*/}
            <div className={'text-sm leading-relaxed'}>{description}</div>
          </div>
          {link && (
            <Link
              href={link.href}
              className={
                'mt-6 text-sm font-semibold text-black underline transition-colors hover:text-red'
              }
            >
              {link.text}
            </Link>
          )}
        </div>
      </div>
    </AnimateOnScrollDiv>
  );
};
