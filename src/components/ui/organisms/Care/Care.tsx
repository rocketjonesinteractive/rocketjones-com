import Link from 'next/link';
import { ReactNode } from 'react';
import { Section } from '@/components/ui/atoms/Section/Section';
import { SectionHeading } from '@/components/ui/molecules/SectionHeading/SectionHeading';
import { buttonStyles } from '@/components/ui/atoms/Button/Button';
import { careBand, Faq, Feature } from '@/data/CareData';

// Building blocks shared by the care services pages and the homepage care band.

type ButtonVariant = NonNullable<Parameters<typeof buttonStyles>[0]>['variant'];

export const ButtonLink = ({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) => (
  <Link href={href} className={`${buttonStyles({ variant })} ${className}`}>
    {children}
  </Link>
);

// `plain`: white background with black text and no frame, instead of the red block.
export const PageHero = ({
  caption,
  title,
  body,
  children,
  plain = false,
}: {
  caption: string;
  title: string;
  body?: string;
  children?: ReactNode;
  plain?: boolean;
}) => (
  <div
    className={`font-heading ${plain ? 'bg-white text-black' : 'invert-selection bg-red text-white'}`}
  >
    <div className="container relative overflow-hidden px-4 md:px-0">
      <div className={'relative z-[2] mx-auto max-w-3xl px-4 py-20 text-center'}>
        <div className="text-sm font-bold uppercase tracking-wider text-black">{caption}</div>
        <div className="mx-auto my-4 w-[60px] border-b-2 border-b-black"></div>
        <h1 className="relative mt-4 text-3xl font-black [text-wrap:balance] sm:text-5xl">
          {title}
        </h1>
        {body && (
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed [text-wrap:pretty]">
            {body}
          </p>
        )}
        {children && (
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {children}
          </div>
        )}
      </div>
      {!plain && (
        <div className="absolute left-[20px] top-[20px] z-[1] h-[calc(100%-40px)] w-[calc(100%-40px)] border-8 opacity-30 sm:left-[0px] sm:w-[calc(100%)]"></div>
      )}
    </div>
  </div>
);

// "Services > Care and Support > [page]" trail for the care pages.
export const CareBreadcrumb = ({ page }: { page: string }) => (
  <nav aria-label={'Breadcrumb'} className={'border-b border-greyOutline bg-white'}>
    <ol
      className={'container flex flex-wrap items-center gap-2 px-4 py-3 text-xs text-black md:px-0'}
    >
      <li>
        <Link href={'/services'} className={'underline hover:text-red'}>
          Services
        </Link>
      </li>
      <li aria-hidden className={'text-black/40'}>
        &gt;
      </li>
      <li>
        <Link href={'/services#care'} className={'underline hover:text-red'}>
          Care and Support
        </Link>
      </li>
      <li aria-hidden className={'text-black/40'}>
        &gt;
      </li>
      <li aria-current={'page'} className={'font-semibold'}>
        {page}
      </li>
    </ol>
  </nav>
);

// Link back to the Care and Support section of /services, shown near the end of each care page.
export const BackToCare = () => (
  <div className={'px-4 pb-14 text-center lg:pb-20'}>
    <Link href={'/services#care'} className={'text-sm text-black underline hover:text-red'}>
      &larr; Back to all Care and Support services
    </Link>
  </div>
);

export const DeadlineBanner = ({
  text,
  href,
  linkText,
}: {
  text: string;
  href: string;
  linkText: string;
}) => (
  <div className={'bg-black px-4 py-3 text-center text-sm text-white'}>
    {text}{' '}
    <Link href={href} className={'font-bold text-red underline hover:text-white'}>
      {linkText}
    </Link>
  </div>
);

export const CopySection = ({
  caption,
  title,
  children,
  id,
  className = '',
}: {
  caption: string;
  title: string;
  children: ReactNode;
  id?: string;
  className?: string;
}) => (
  <Section id={id} className={`px-4 ${className}`}>
    <SectionHeading caption={caption} title={title} />
    <div className={'mx-auto max-w-3xl text-center leading-relaxed [text-wrap:pretty]'}>
      {children}
    </div>
  </Section>
);

// Flex-wrap so a short last row (e.g. 5 cards in rows of 3) stays centered.
export const FeatureGrid = ({ items }: { items: Feature[] }) => (
  <div className="mx-4 flex flex-wrap justify-center gap-4 md:mx-8 md:gap-8">
    {items.map((item) => (
      <div
        key={item.title}
        className="w-full border-2 border-greyOutline p-8 text-center transition-all duration-500 hover:border-transparent hover:shadow-2xl md:w-[calc(50%-1rem)] xl:w-[calc(33.333%-1.334rem)]"
      >
        <div className="font-heading font-semibold uppercase tracking-wider text-black">
          {item.title}
        </div>
        <div className="mx-auto my-4 w-[60px] border-b-2 border-b-red"></div>
        <div className={'text-sm leading-relaxed'}>{item.body}</div>
      </div>
    ))}
  </div>
);

export const Steps = ({ items }: { items: Feature[] }) => (
  <ol className="mx-4 grid gap-4 md:mx-8 md:grid-cols-3 md:gap-8">
    {items.map((item, i) => (
      <li key={item.title} className="flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red font-heading text-xl font-black text-white">
          {i + 1}
        </div>
        <div className="mt-4 font-heading font-semibold uppercase tracking-wider text-black">
          {item.title}
        </div>
        <div className={'mt-2 text-sm leading-relaxed'}>{item.body}</div>
      </li>
    ))}
  </ol>
);

export const CheckList = ({ items }: { items: string[] }) => (
  <ul className="mx-auto mt-6 inline-flex flex-col gap-2 text-left text-sm">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <span className="mt-[7px] h-2 w-2 shrink-0 bg-red" aria-hidden />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const FaqList = ({ items }: { items: Faq[] }) => (
  <dl className="mx-auto max-w-3xl divide-y divide-greyOutline border-y border-greyOutline px-4">
    {items.map((item) => (
      <div key={item.q} className="py-6">
        <dt className="font-heading font-semibold text-black">{item.q}</dt>
        <dd className="mt-2 text-sm leading-relaxed">{item.a}</dd>
      </div>
    ))}
  </dl>
);

export const CtaBand = ({
  title,
  body,
  button,
  href,
}: {
  title: string;
  body: string;
  button: string;
  href: string;
}) => (
  <div className={'bg-black-pattern overflow-hidden px-8 py-16'}>
    <div className="container flex flex-col items-center justify-center gap-6 text-center">
      <h3 className={'font-heading text-[28px] font-black text-white [text-wrap:balance]'}>
        {title}
      </h3>
      <p className={'max-w-2xl text-white/80 [text-wrap:pretty]'}>{body}</p>
      <ButtonLink href={href}>{button}</ButtonLink>
    </div>
  </div>
);

// Homepage / services band: "Your website and apps, looked after."
// On /care the hero already carries the intro, so the band can take its own heading.
export const CareBand = ({
  caption = 'Care Services',
  title = careBand.title,
  showIntro = true,
}: {
  caption?: string;
  title?: string;
  showIntro?: boolean;
}) => (
  <Section id={'care'} className={'!py-10 px-4 lg:!py-16'}>
    <SectionHeading caption={caption} title={title} />
    {showIntro && (
      <p className={'mx-auto -mt-6 mb-12 max-w-3xl text-center leading-relaxed [text-wrap:pretty]'}>
        {careBand.body}
      </p>
    )}
    <div className="mx-4 grid w-full max-w-5xl gap-4 md:mx-8 md:grid-cols-2 md:gap-8">
      {careBand.offers.map((offer) => (
        <div
          key={offer.title}
          className="flex flex-col items-center border-2 border-greyOutline p-8 text-center"
        >
          <div className="font-heading font-semibold uppercase tracking-wider text-black">
            {offer.title}
          </div>
          <div className="mx-auto my-4 w-[60px] border-b-2 border-b-red"></div>
          <p className={'mb-8 flex-1 text-sm leading-relaxed'}>{offer.body}</p>
          <ButtonLink href={offer.href} variant={'tertiary'}>
            {offer.button}
          </ButtonLink>
        </div>
      ))}
    </div>
    <Link
      href={careBand.smallLink.href}
      className={'mt-8 text-sm text-black underline hover:text-red'}
    >
      {careBand.smallLink.text}
    </Link>
  </Section>
);
