'use client';

import Image from 'next/image';
import { useState } from 'react';

const FOOTER_LINKS = [
  { name: 'Services', href: '/services' },
  { name: 'Website Care Plans', href: '/care/wordpress' },
  { name: 'PHP Rescue and App Care', href: '/care/php' },
  { name: 'Podcast', href: '/podcast' },
  { name: 'Free Website and PHP Check', href: '/check' },
];

// `plain`: all-white version with no landscape image, no top divider and the logo hidden (its
// space kept) (homepage experiment).
export const Footer = ({ plain = false }: { plain?: boolean }) => {
  const [logoType, setLogoType] = useState<'old' | 'new'>('new');

  return (
    <>
      {!plain && (
        <div>
          <img
            src={'/img/rocket-landscape-bg.jpg'}
            alt={'Rocket Jones'}
            width={1440}
            height={775}
            style={{ width: '100%' }}
          />
        </div>
      )}
      <div
        className={
          'flex flex-col justify-center overflow-hidden py-8 lg:py-16 ' +
          // Plain: left-aligned with the hero text and list (same left padding).
          (plain ? 'items-start bg-white px-6 text-black lg:pl-16' : 'items-center bg-black')
        }
      >
        {logoType === 'old' && (
          <Image
            src={'/img/rocketjones-logo-black.png'}
            width={278}
            height={124}
            alt={'Rocket Jones'}
          />
        )}
        {logoType === 'new' && (
          <Image
            src={plain ? '/img/rocket-jones-logo.svg' : '/img/rocket-jones-logo-white.svg'}
            alt={plain ? '' : 'Rocket Jones Interactive'}
            aria-hidden={plain || undefined}
            width={207 * 2}
            height={32 * 2}
            // Plain: invisible but still taking up its space.
            className={`max-h-[48px] w-full lg:max-h-[64px] ${plain ? 'invisible' : ''}`}
            loading={'eager'}
          />
        )}
        <div className={`mt-8 ${plain ? 'text-left' : 'text-center'}`}>
          <div
            className={`text-md font-heading font-semibold uppercase ${plain ? 'text-black' : 'text-white'}`}
          >
            Cloud, Web & Mobile &bull; Custom Apps
          </div>
          <div
            className={`my-4 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase ${plain ? 'justify-start' : 'justify-center'}`}
          >
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={'footer-link underline'}>
                {link.name}
              </a>
            ))}
          </div>
          <div className="text-xs uppercase">
            {/* Year updates automatically. */}
            &copy; {new Date().getFullYear()} Rocket Jones Interactive &nbsp; &nbsp;| &nbsp; &nbsp;
            <a href={'/privacy-policy'} className={'footer-link underline'}>
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
