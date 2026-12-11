import { ReactNode } from 'react';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { animationVariants } from '@/utils/animations';

/**
 * "Who We Are" with the partnership stats. On desktop the black stat block starts at ~56% of
 * the section and bleeds off the right edge of the viewport; below 1024px the two parts stack.
 */
// `compact`: no top padding, no minimum height, a smaller stats box and type sized to match the
// hero (30px heading, 16px body), for opening inside the hero list.
export const About = ({ compact = false }: { compact?: boolean }) => {
  return (
    <section
      id={'about'}
      className={`relative w-full overflow-hidden ${compact ? '' : 'bg-white'} lg:grid lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] lg:pl-16 ${
        compact
          ? 'pb-10 lg:items-start lg:pb-16 lg:pt-6'
          : 'lg:min-h-[640px] lg:items-center lg:py-24'
      }`}
    >
      <AboutCopy compact={compact} />
      <AboutStats compact={compact} />
    </section>
  );
};

const AboutCopy = ({ compact }: { compact: boolean }) => {
  return (
    <AnimateOnScrollDiv
      variants={animationVariants.fadeInLeft}
      className={`relative z-[1] flex flex-col justify-center gap-6 px-6 lg:max-w-[640px] lg:py-0 lg:pl-0 lg:pr-10 ${
        compact ? 'pb-10 pt-6 lg:pt-0' : 'py-16'
      }`}
    >
      {/* The hero list's "Who we are" already labels the opened section. */}
      {!compact && (
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="block h-[3px] w-8 shrink-0 bg-red" />
          <span className="font-heading text-sm font-bold uppercase leading-[18px] tracking-[0.12em] text-black">
            Who We Are
          </span>
        </div>
      )}

      <p
        className={`m-0 font-body text-base font-normal text-[#555555] ${
          compact ? 'leading-[25px]' : 'leading-[26px] min-[600px]:text-lg min-[600px]:leading-7'
        }`}
      >
        For over 22 years, Rocket Jones has built custom software for growing businesses. From
        small, targeted applications and integrations to large-scale platforms, we&apos;ve seen it
        and done it.
      </p>

      <h2
        className={`m-0 font-heading font-extrabold tracking-[-0.01em] text-black ${
          compact
            ? 'text-[30px] leading-9'
            : 'text-[26px] leading-[34px] min-[600px]:text-[32px] min-[600px]:leading-10'
        }`}
      >
        Custom doesn&apos;t mean big or expensive. It means built around you.
      </h2>
    </AnimateOnScrollDiv>
  );
};

const AboutStats = ({ compact }: { compact: boolean }) => {
  return (
    <AnimateOnScrollDiv
      variants={animationVariants.fadeInRight}
      className={`relative z-[1] flex flex-col justify-center border-2 border-greyOutline bg-white ${
        compact
          ? 'mx-6 px-6 py-6 min-[600px]:w-fit min-[600px]:px-10 lg:mx-0 lg:py-8'
          : 'px-6 py-10 lg:h-[368px] lg:px-16 lg:py-14'
      }`}
    >
      <div className={`relative flex flex-col ${compact ? 'gap-5' : 'gap-8'}`}>
        <StatRow
          compact={compact}
          value={'22'}
          label={
            <>
              Years building
              <br />
              custom software
            </>
          }
        />
        <div aria-hidden="true" className="h-px w-full bg-[#E2E2E2]" />
        <StatRow
          compact={compact}
          value={
            <>
              8<span className="text-red">+</span>
            </>
          }
          label={
            <>
              Year average
              <br />
              client partnership
            </>
          }
        />
      </div>
    </AnimateOnScrollDiv>
  );
};

const StatRow = ({
  value,
  label,
  compact,
}: {
  value: ReactNode;
  label: ReactNode;
  compact: boolean;
}) => {
  return (
    <div className={`flex items-center ${compact ? 'gap-5' : 'gap-8'}`}>
      <div
        className={`shrink-0 font-heading font-extrabold tracking-[-0.03em] text-black ${
          compact
            ? 'w-10 text-2xl leading-[30px]'
            : 'w-24 text-5xl leading-[56px] min-[600px]:w-32 min-[600px]:text-[64px] min-[600px]:leading-[72px]'
        }`}
      >
        {value}
      </div>
      <div
        className={`font-heading font-bold text-black ${
          compact
            ? 'text-base leading-[22px]'
            : 'text-lg leading-6 min-[600px]:text-2xl min-[600px]:leading-[30px]'
        }`}
      >
        {label}
      </div>
    </div>
  );
};
