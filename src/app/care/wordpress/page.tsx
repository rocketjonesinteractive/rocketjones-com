import type { Metadata } from 'next';
import {
  BackToCare,
  ButtonLink,
  CareBreadcrumb,
  CopySection,
  CtaBand,
  FaqList,
  FeatureGrid,
  PageHero,
  Steps,
} from '@/components/ui/organisms/Care/Care';
import { Section } from '@/components/ui/atoms/Section/Section';
import { SectionHeading } from '@/components/ui/molecules/SectionHeading/SectionHeading';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';
import { PENDING, wordpressPage as copy } from '@/data/CareData';

export const metadata: Metadata = {
  title: 'Website Care Plans | Rocket Jones: WordPress Hosting, Updates and Security',
  description:
    'WordPress care plans from Rocket Jones: managed Kinsta hosting, tested updates, security and performance checks, and a real person to call, for one flat monthly rate.',
};

export default function WordPressCarePage() {
  const prices = PENDING.wordpressPlanPrices;
  const priceRow = prices
    ? [prices.essentials, prices.plus, prices.priority]
    : ['Quote on request', 'Quote on request', 'Quote on request'];

  const faq = PENDING.contractTerms
    ? [...copy.faq, { q: 'Is there a contract?', a: PENDING.contractTerms }]
    : copy.faq;

  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <CareBreadcrumb page={'Website Care Plans'} />
      <PageHero caption={'Website Care Plans'} title={copy.hero.title} body={copy.hero.body}>
        <ButtonLink href={'#plans'} variant={'secondary'}>
          See the Plans
        </ButtonLink>
        <ButtonLink href={'/check?type=wordpress'} variant={'secondary'}>
          Get a Free Site Check
        </ButtonLink>
      </PageHero>

      <CopySection caption={'The Problem'} title={copy.problem.title}>
        <p>{copy.problem.body}</p>
      </CopySection>

      <Section className={'!pt-0'}>
        <SectionHeading caption={'What Looked After Means'} title={'Everything your site needs'} />
        <FeatureGrid items={copy.features} />
      </Section>

      <Section id={'plans'} className={'px-4'}>
        <SectionHeading caption={'Plans'} title={'Pick the level of care'} />
        <div className={'w-full overflow-x-auto'}>
          <table className={'mx-auto w-full min-w-[640px] max-w-5xl border-collapse text-sm'}>
            <thead>
              <tr>
                <th className={'p-4'}></th>
                {copy.plans.columns.map((c) => (
                  <th
                    key={c}
                    scope={'col'}
                    className={'bg-black p-4 font-heading uppercase tracking-wider text-white'}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...copy.plans.rows, { label: 'Price', values: priceRow }].map((row) => (
                <tr key={row.label} className={'border-b border-greyOutline'}>
                  <th
                    scope={'row'}
                    className={'p-4 text-left font-heading font-semibold text-black'}
                  >
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className={'p-4 text-center'}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={'mt-6 text-center text-sm italic'}>{copy.plans.note}</p>
      </Section>

      <Section className={'!pt-0'}>
        <SectionHeading caption={'How It Works'} title={'Three steps to looked after'} />
        <Steps items={copy.steps} />
      </Section>

      <Section className={'px-4 !pt-0'}>
        <SectionHeading caption={'FAQ'} title={'Questions we hear'} />
        <FaqList items={faq} />
      </Section>

      <BackToCare />

      <CtaBand
        title={copy.cta.title}
        body={copy.cta.body}
        button={copy.cta.button}
        href={'/check?type=wordpress'}
      />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
