'use client';

import { ReactNode } from 'react';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll';
import { addDelay, animationVariants } from '@/utils/animations';
import MessageChat from '../../../../../public/img/icons/message-chat-square.svg';
import CheckCircle from '../../../../../public/img/icons/check-circle-broken.svg';
import BankNote from '../../../../../public/img/icons/bank-note.svg';
import Rocket from '../../../../../public/img/icons/rocket.svg';
import { scrollToElementId } from '@/utils/scroll.ts';
import { Button } from '@/components/ui/atoms/Button/Button.tsx';
import Spotlight from '@/components/ui/organisms/Spotlight/Spotlight.tsx';
import { BgOverlay } from '@/components/ui/atoms/BgOverlay/BgOverlay.tsx';

// `plain`: all-white version with no illustration (homepage experiment).
// `compact`: plain, with no title and tighter spacing, for opening inside the hero list.
export const Promise = ({
  numColumns = 3,
  plain: plainProp = false,
  compact = false,
}: {
  numColumns?: 2 | 3;
  plain?: boolean;
  compact?: boolean;
}) => {
  const plain = plainProp || compact;
  const showImage = numColumns === 3 && !plain;
  const half = numColumns === 2 || plain;
  return (
    <div
      id={'promise'}
      className={`promise grid grid-cols-6 overflow-hidden ${
        compact
          ? 'text-black'
          : plain
            ? 'border-y border-[#E2E2E2] bg-white text-black'
            : 'invert-selection text-white'
      }`}
    >
      <div
        className={`col-span-6 flex flex-col items-center justify-center text-center ${
          compact ? 'px-8 pb-10 pt-6' : 'p-16'
        } ${plain ? '' : 'bg-red'} ${half ? 'lg:col-span-3' : 'lg:col-span-2'}`}
      >
        <AnimateOnScrollDiv variants={animationVariants.promiseText} className={'relative'}>
          {/* In the hero list, the item itself labels the section. */}
          {!compact && (
            <div
              className={`relative z-[1] font-heading text-[36px] uppercase leading-tight ${
                plain ? 'text-black' : 'text-white'
              }`}
            >
              The <span className={'font-black'}>Rocket</span> Promise
            </div>
          )}
          <div
            className={`relative z-[1] leading-relaxed [text-wrap:balance] ${compact ? '' : 'mt-8'}`}
          >
            We promise painless projects every time. The Rocket Jones team sincerely cares about the
            success of every project, and our work is founded on these three principles.
          </div>
          <Button
            variant={plain ? 'blueOutline' : 'quinary'}
            onClick={() => scrollToElementId('contact')}
            className={'relative z-[1] mx-auto mt-8'}
          >
            Schedule Free Consultation
          </Button>
        </AnimateOnScrollDiv>
      </div>
      <div
        className={`relative col-span-6 px-8 md:col-span-3 lg:px-12 ${
          compact ? 'pb-10 pt-6' : 'py-16'
        } ${
          plain ? 'border-t border-[#E2E2E2] md:border-l md:border-t-0' : 'bg-black'
        } ${half ? 'lg:col-span-3' : 'lg:col-span-2'}`}
      >
        <div className="mx-4 flex flex-col items-start justify-center gap-4 md:mx-8 md:gap-8">
          <PromiseTile
            title={'Communication'}
            description={
              'Custom software is intimidating even for the most seasoned technical leaders, but it doesn’t have to be. We make the complex simple, and we don’t disappear between milestones.'
            }
            icon={<MessageChat className={'text-red'} />}
            animDelay={0}
          />
          <PromiseTile
            title={'Quality'}
            description={
              'We don’t cut corners, technical or otherwise. We follow best practices in code development and in testing, and the platforms we recommend are always industry-proven and well-supported.'
            }
            icon={<CheckCircle className={'text-red'} />}
            animDelay={0.2}
          />
          <PromiseTile
            title={'Honesty'}
            description={
              'Surprises are for birthdays, not invoices. We constantly communicate, and we stick to the budget. If changes are required, the final decision is always yours.'
            }
            icon={<BankNote className={'text-red'} />}
            animDelay={0.4}
          />
        </div>
      </div>
      {showImage && (
        <div
          className={`relative col-span-6 flex min-h-[300px] items-center justify-center bg-zinc-800 bg-rocketLandscapeSquare bg-cover bg-top bg-no-repeat md:col-span-3 lg:col-span-2`}
        >
          <Spotlight />
        </div>
      )}
    </div>
  );
};

const PromiseTile = ({
  title,
  description,
  icon,
  animDelay,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  animDelay?: number;
}) => {
  return (
    <AnimateOnScrollDiv variants={addDelay(animationVariants.promiseTile, animDelay ?? 0)}>
      <div className="flex gap-4">
        <div>{icon}</div>
        <div>
          <div className="mb-2 mt-1 font-heading font-bold uppercase tracking-wider text-red">
            {title}
          </div>
          <div className={'text-sm leading-relaxed'}>{description}</div>
        </div>
      </div>
    </AnimateOnScrollDiv>
  );
};
