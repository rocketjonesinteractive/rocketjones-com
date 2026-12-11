'use client';

import Quote from '@/../public/img/icons/quote.svg';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { animationVariants } from '@/utils/animations';
import Image from 'next/image';
import { Button } from '@/components/ui/atoms/Button/Button.tsx';
import ChevronDown from '../../../../../public/img/icons/chevron-down.svg';
import { IconButton } from '@/components/ui/atoms/IconButton/IconButton.tsx';
import { useCallback, useEffect, useState } from 'react';
import { slugify } from '@/utils/string.ts';
import Link from 'next/link';
import projectEntries from '@/data/ProjectData.ts';

const testimonials = projectEntries.filter((x) => x.hasTestimonial);

// `compact`: a small top gap and no fixed minimum height, for opening inside the hero list.
export const Testimonials = ({ compact = false }: { compact?: boolean }) => {
  const [curIndex, setCurIndex] = useState(0);
  const [animationVariant, setAnimationVariant] = useState(animationVariants.testimonialNext);
  const [isPaused, setIsPaused] = useState(false);

  const testimonial = testimonials[curIndex];

  const goNext = useCallback(() => {
    let index = curIndex + 1;
    if (index > testimonials.length - 1) index = 0;
    setCurIndex(index);
    setAnimationVariant(animationVariants.testimonialNext);
  }, [curIndex]);

  const goPrev = () => {
    let index = curIndex - 1;
    if (index < 0) index = testimonials.length - 1;
    setCurIndex(index);
    setAnimationVariant(animationVariants.testimonialPrev);
  };

  const gotoIndex = (i: number) => {
    setCurIndex(i);
    setAnimationVariant(
      i < curIndex ? animationVariants.testimonialPrev : animationVariants.testimonialNext,
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPaused) return;
      goNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [goNext, isPaused]);

  return (
    <>
      <div
        id={'case-studies'}
        key={testimonial.company}
        className={`grid grid-cols-6 overflow-hidden ${compact ? 'pt-6' : ''}`}
      >
        <div
          className={`relative col-span-6 flex flex-col items-center justify-center md:col-span-3 ${
            compact ? '' : 'bg-white'
          } ${compact ? 'min-h-[360px] px-12 pb-16 pt-6' : 'min-h-[400px] p-12 lg:min-h-[462px]'}`}
        >
          <AnimateOnScrollDiv
            variants={animationVariant}
            className={'flex select-none flex-col items-center justify-center text-black'}
          >
            <Image
              src={testimonial.logoUrl}
              alt={`${testimonial.company} Logo`}
              width={testimonial.logoWidth}
              height={testimonial.logoHeight}
              style={{
                width: testimonial.logoWidth,
                height: testimonial.logoHeight,
                // Client logos are white artwork; render them black on the white background.
                filter: 'brightness(0)',
              }}
            />
            <div className={'mt-8 px-8 text-center text-black [text-wrap:balance] md:px-12'}>
              {testimonial.caption}
            </div>
            <Link href={`/projects/${slugify(testimonial.key)}`}>
              <Button
                variant={compact ? 'blueOutline' : 'tertiary'}
                className={'relative z-20 mt-8'}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                View Case Study
              </Button>
            </Link>
          </AnimateOnScrollDiv>
          <IconButton
            IconComponent={<ChevronDown className={'rotate-90'} />}
            className={
              'absolute left-4 z-20 !bg-black/10 !text-black hover:!bg-red hover:!text-white md:left-8'
            }
            onClick={goPrev}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          />
          <IconButton
            IconComponent={<ChevronDown className={'rotate-[270deg]'} />}
            className={
              'absolute right-4 z-20 !bg-black/10 !text-black hover:!bg-red hover:!text-white md:right-8'
            }
            onClick={goNext}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          />
          <div className="absolute bottom-8 flex gap-2">
            {testimonials.map((t, i) => (
              <div
                key={t.key}
                className={`h-[20px] w-[20px] cursor-pointer rounded-full border-2 border-black opacity-30 hover:opacity-100 ${
                  i === curIndex ? 'bg-black' : 'bg-transparent'
                }`}
                onClick={() => gotoIndex(i)}
              ></div>
            ))}
          </div>
        </div>
        <div
          className={`col-span-6 flex items-center border-t border-[#E2E2E2] uppercase md:col-span-3 md:border-l md:border-t-0 ${
            compact ? '' : 'bg-white'
          } ${compact ? 'px-12 py-10' : 'p-12'}`}
        >
          <AnimateOnScrollDiv variants={animationVariants.fadeIn}>
            <Quote className={'mb-2 text-red'} />
            <div
              className={'font-heading font-medium leading-tight text-black'}
              style={{ fontSize: testimonial.testimonialQuoteFontSize + 'px' }}
            >
              {testimonial.testimonialQuote}
            </div>
            <div className={'ml-[60px]'}>
              <div
                className={
                  'relative mt-4 font-heading font-bold leading-none ' +
                  "before:absolute before:left-[-35px] before:top-1/2 before:h-[2px] before:w-[20px] before:bg-red before:content-['']"
                }
              >
                {testimonial.testimonialAuthorName}
              </div>
              <div className={'font-heading text-sm font-medium'}>
                {testimonial.testimonialAuthorTitle}, {testimonial.company}
              </div>
            </div>
          </AnimateOnScrollDiv>
        </div>
      </div>
    </>
  );
};
