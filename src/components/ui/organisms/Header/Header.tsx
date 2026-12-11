'use client';

import { MainNav } from '@/components/ui/molecules/MainNav/MainNav';
import { Logo } from '@/components/ui/atoms/Logo/Logo';
import { useEffect, useState } from 'react';

export const Header = () => {
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const toggleFixedHeader = () => {
      if (window.scrollY > 130) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener('scroll', toggleFixedHeader);

    toggleFixedHeader();

    return () => {
      window.removeEventListener('scroll', toggleFixedHeader);
    };
  }, []);

  return (
    <div
      id={'header'}
      className={
        'absolute bottom-0 left-0 right-0 top-0 z-30 mx-auto h-[var(--header-height)] px-4 py-2 transition-transform duration-0 lg:px-4 lg:py-4 ' +
        'bg-white text-black ' +
        (isFixed ? '!fixed !top-[-130px] translate-y-[130px] shadow-lg !duration-700 ' : '')
      }
    >
      <div className={'container flex h-full items-center justify-between lg:max-w-none lg:px-12'}>
        <Logo color={'dark'} />
        <MainNav color={'dark'} />
      </div>
    </div>
  );
};
