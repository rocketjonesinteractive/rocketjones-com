import { ReactNode } from 'react';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { animationVariants } from '@/utils/animations';

/**
 * "Who We Are" with the partnership stats. On desktop the black stat block starts at ~56% of
 * the section and bleeds off the right edge of the viewport; below 1024px the two parts stack.
 */
export const About = () => {
  return (
    <section
      id={'about'}
      className="relative w-full overflow-hidden bg-white lg:grid lg:min-h-[640px] lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] lg:items-center lg:py-24 lg:pl-16"
    >
      <div aria-hidden="true" className="circuit-traces pointer-events-none absolute inset-0 z-0" />
      <AboutCopy />
      <AboutStats />
    </section>
  );
};

const AboutCopy = () => {
  return (
    <AnimateOnScrollDiv
      variants={animationVariants.fadeInLeft}
      className="relative z-[1] flex flex-col justify-center gap-6 px-6 py-16 lg:max-w-[640px] lg:py-0 lg:pl-0 lg:pr-10"
    >
      {/* Clear, soft-edged white area behind the copy so the circuit traces don't sit under the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 inset-y-12 -z-10 bg-white shadow-[0_0_32px_24px_#fff] lg:-inset-x-6 lg:-inset-y-8"
      />
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="block h-[3px] w-8 shrink-0 bg-red" />
        <span className="font-heading text-sm font-bold uppercase leading-[18px] tracking-[0.12em] text-black">
          Who We Are
        </span>
      </div>

      <p className="m-0 font-body text-base font-normal leading-[26px] text-[#555555] min-[600px]:text-lg min-[600px]:leading-7">
        For over 22 years, Rocket Jones has built custom software for growing businesses. From
        small, targeted applications and integrations to large-scale platforms, we&apos;ve seen it
        and done it.
      </p>

      <h2 className="m-0 font-heading text-[26px] font-extrabold leading-[34px] tracking-[-0.01em] text-black min-[600px]:text-[32px] min-[600px]:leading-10">
        Custom doesn&apos;t mean big or expensive. It means built around you.
      </h2>
    </AnimateOnScrollDiv>
  );
};

const AboutStats = () => {
  return (
    <AnimateOnScrollDiv
      variants={animationVariants.fadeInRight}
      className="relative z-[1] flex flex-col justify-center bg-black px-6 py-10 lg:h-[368px] lg:px-16 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#3A3A3A_1.2px,transparent_1.7px)] bg-[length:24px_24px]"
      />
      <div className="relative flex flex-col gap-8">
        <StatRow
          value={'22'}
          label={
            <>
              Years building
              <br />
              custom software
            </>
          }
        />
        <div aria-hidden="true" className="h-px w-full bg-[#333333]" />
        <StatRow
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

const StatRow = ({ value, label }: { value: ReactNode; label: ReactNode }) => {
  return (
    <div className="flex items-center gap-8">
      <div className="w-24 shrink-0 font-heading text-5xl font-extrabold leading-[56px] tracking-[-0.03em] text-white min-[600px]:w-32 min-[600px]:text-[64px] min-[600px]:leading-[72px]">
        {value}
      </div>
      <div className="font-heading text-lg font-bold leading-6 text-white min-[600px]:text-2xl min-[600px]:leading-[30px]">
        {label}
      </div>
    </div>
  );
};
