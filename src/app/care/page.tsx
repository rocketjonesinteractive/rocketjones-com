import type { Metadata } from 'next';
import { CareBand, CtaBand, PageHero, ButtonLink, CopySection } from '@/components/ui/organisms/Care/Care';
import { ContactDetails } from '@/components/ui/organisms/Contact/Contact';
import { Footer } from '@/components/ui/organisms/Footer/Footer';
import { ScrollToTop } from '@/components/ui/molecules/ScrollToTop/ScrollToTop';

export const metadata: Metadata = {
  title: 'Care Services | Rocket Jones: Your Website and Apps, Looked After',
  description:
    'WordPress care plans and PHP app rescue from Rocket Jones. We keep your website and custom apps safe, current and working.',
};

export default function CarePage() {
  return (
    <main id={'top'} className={'mt-[var(--header-height)]'}>
      <PageHero
        caption={'Care Services'}
        title={'Your website and apps, looked after.'}
        body={
          "Most business software doesn't fail all at once. We keep it safe, current and working, so you don't have to think about it."
        }
      >
        <ButtonLink href={'/care/wordpress'} variant={'secondary'}>
          I Have a WordPress Site
        </ButtonLink>
        <ButtonLink href={'/care/php'} variant={'secondary'}>
          I Have a PHP App
        </ButtonLink>
      </PageHero>
      <CareBand caption={'Pick Your Path'} title={'Two ways we look after you'} showIntro={false} />
      <CopySection caption={'Already Covered'} title={'A real team, a real phone number'} className={'!pt-0'}>
        <p>
          Care clients reach the same Fort Collins team that builds and maintains their software:
          support@rocketjones.com for everyday requests, and an emergency line for when something
          can&apos;t wait.
        </p>
      </CopySection>
      <div className={'grid overflow-hidden'}>
        <ContactDetails />
      </div>
      <CtaBand
        title={'Not sure what you are running?'}
        body={'Get a free website and PHP check. No obligation, no jargon.'}
        button={'Get My Free Check'}
        href={'/check'}
      />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
