import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BackToCare,
  ButtonLink,
  CareBreadcrumb,
  CheckList,
  CopySection,
  CtaBand,
  DeadlineBanner,
  FaqList,
  PageHero,
} from '@/components/ui/organisms/Care/Care';
import { Section } from '@/components/ui/atoms/Section/Section';
import { SectionHeading } from '@/components/ui/molecules/SectionHeading/SectionHeading';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { PENDING, phpPage as copy } from '@/data/CareData';

export const metadata: Metadata = {
  title: "PHP Rescue and App Care | Rocket Jones: Don't Rebuild It. Rescue It.",
  description:
    'Legacy PHP rescue for a fixed price, then a small monthly plan to keep your custom PHP app current and patched. From Rocket Jones in Fort Collins.',
};

export default function PhpCarePage() {
  const rescuePrice =
    PENDING.phpRescueStartingAt && PENDING.phpRescueWeeks
      ? `Rescues start at ${PENDING.phpRescueStartingAt}. Most take ${PENDING.phpRescueWeeks}.`
      : 'Every rescue starts with a free assessment and a fixed-price quote.';
  const carePrice = PENDING.phpCarePlanStartingAt
    ? `Priced after your assessment, since every custom app is different. Plans start at ${PENDING.phpCarePlanStartingAt}.`
    : 'Priced after your assessment, since every custom app is different.';

  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <CareBreadcrumb page={'PHP Rescue and App Care'} />
      {PENDING.showPhpDeadlineBanner && (
        <DeadlineBanner
          text={copy.deadlineBanner}
          href={'/check?type=php'}
          linkText={'Get a free PHP check.'}
        />
      )}
      <PageHero
        plain
        caption={'PHP Rescue and App Care'}
        title={copy.hero.title}
        body={copy.hero.body}
      >
        <ButtonLink href={'/check?type=php'} variant={'blueOutline'}>
          Get a Free PHP Check
        </ButtonLink>
        <ButtonLink href={'#rescue'} variant={'blueOutline'}>
          How Rescue Works
        </ButtonLink>
      </PageHero>

      <CopySection caption={'The Problem'} title={copy.problem.title}>
        <p>{copy.problem.body}</p>
      </CopySection>

      <Section id={'rescue'} className={'px-4 !pt-0'}>
        <div className={'grid w-full max-w-5xl gap-4 md:grid-cols-2 md:gap-8'}>
          {[
            { ...copy.rescue, price: rescuePrice },
            { ...copy.care, price: carePrice },
          ].map((step) => (
            <div key={step.caption} className={'border-2 border-greyOutline p-8 text-center'}>
              <div className={'font-heading uppercase text-red'}>{step.caption}</div>
              <h2 className={'mt-2 font-heading text-2xl text-black [text-wrap:balance]'}>
                {step.title}
              </h2>
              <div className="mx-auto my-4 w-[60px] border-b-2 border-b-red"></div>
              <p className={'text-sm leading-relaxed'}>{step.body}</p>
              <CheckList items={step.items} />
              <p className={'mt-6 text-sm font-semibold text-black'}>{step.price}</p>
            </div>
          ))}
        </div>
      </Section>

      <CopySection caption={'Why Rocket Jones'} title={'We know older code'} className={'!pt-0'}>
        <p>{copy.why}</p>
        <p className={'mt-6'}>
          Need more than a rescue? For a full rebuild onto modern technology, see{' '}
          <Link href={'/services#custom-development'} className={'underline hover:text-red'}>
            Legacy Modernization
          </Link>{' '}
          in our custom development services.
        </p>
      </CopySection>

      <Section className={'px-4 !pt-0'}>
        <SectionHeading caption={'FAQ'} title={'Questions we hear'} />
        <FaqList items={copy.faq} />
      </Section>

      <BackToCare />

      <CtaBand
        title={copy.cta.title}
        body={copy.cta.body}
        button={copy.cta.button}
        href={'/check?type=php'}
      />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
