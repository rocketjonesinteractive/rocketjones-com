'use client';

import { Button } from '@/components/ui/atoms/Button/Button';
import { useCallback, useEffect, useState } from 'react';
import { scrollToElementId } from '@/utils/scroll';
import MenuIcon from '@/../public/img/icons/menu.svg';
import CloseIcon from '@/../public/img/icons/close.svg';
import { useSpaLink } from '@/hooks/useSpaLink.tsx';
import { useRouter } from 'next/navigation';

type SubItem = { name: string; href: string };

type NavItem = {
  name: string;
  id: string;
  // Items with an href link to their own page; the rest scroll to a homepage section.
  href?: string;
  children?: SubItem[];
  // Hidden before this date (YYYY-MM-DD, local time).
  showFrom?: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    name: 'Services',
    id: 'services',
    href: '/services',
    children: [
      { name: 'Custom Development', href: '/services#custom-development' },
      { name: 'Website Care Plans', href: '/care/wordpress' },
      { name: 'PHP Rescue and App Care', href: '/care/php' },
      { name: 'Hosting', href: '/services#hosting' },
    ],
  },
  // Podcast launches the week of Jan 4, 2027.
  { name: 'Podcast', id: 'podcast', href: '/podcast', showFrom: '2027-01-04' },
  { name: 'Blog', id: 'blog', href: '/blog' },
];

const isLive = (item: NavItem) =>
  !item.showFrom || new Date() >= new Date(`${item.showFrom}T00:00:00`);

// Paths that belong to the Services menu item for the active underline.
const SERVICES_PATHS = ['/services', '/care', '/check'];

export const MainNav = ({ color }: { color: 'light' | 'dark' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  // Resolved after mount so server and client render the same markup.
  const [navItems, setNavItems] = useState(NAV_ITEMS.filter((x) => !x.showFrom));
  useEffect(() => setNavItems(NAV_ITEMS.filter(isLive)), []);

  const { navigate, pathname, isOnHome, isOnBlog } = useSpaLink();
  const router = useRouter();

  const goTo = (e: any, item: NavItem) => {
    e.preventDefault();
    if (item.href) router.push(item.href);
    else navigate(item.id);
    setActiveId(item.id);
    setIsOpen(false);
  };

  // "Contact us" goes to the free consultation form: on this page if it has one, else the homepage's.
  const goToContact = () => {
    setIsOpen(false);
    if (document.getElementById('contact')) scrollToElementId('contact');
    else navigate('contact');
  };

  const goToSub = (e: any, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    // Drop focus so the dropdown (kept open by focus-within) closes after a pick.
    (document.activeElement as HTMLElement | null)?.blur();
    const [path, hash] = href.split('#');
    if (hash && pathname === path && document.getElementById(hash)) {
      scrollToElementId(hash);
      history.replaceState(null, '', href);
    } else {
      router.push(href);
    }
  };

  const detectActive = useCallback(() => {
    if (global.isAutoScrolling) return;

    if (!isOnHome) {
      if (SERVICES_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/')))
        return setActiveId('services');
      const pageItem = NAV_ITEMS.find(
        (x) => x.href && (pathname === x.href || pathname.startsWith(x.href + '/')),
      );
      return setActiveId(pageItem?.id ?? (isOnBlog ? 'blog' : null));
    }

    const headerHeight = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
    );
    // Pick the homepage section scrolled past most recently.
    let furthest: string | null = null;
    let furthestTop = -Infinity;
    for (const item of NAV_ITEMS) {
      if (item.href) continue;
      const el = document.getElementById(item.id);
      if (!el) continue;
      const top = el.offsetTop - headerHeight;
      if (window.scrollY >= top && top > furthestTop) {
        furthest = item.id;
        furthestTop = top;
      }
    }
    setActiveId(furthest);
  }, [isOnHome, isOnBlog, pathname]);

  useEffect(() => {
    window.addEventListener('scroll', detectActive);
    detectActive();
    return () => window.removeEventListener('scroll', detectActive);
  }, [detectActive]);

  return (
    <nav className={`font-heading`}>
      {!isOpen && (
        <MenuIcon
          className={`cursor-pointer lg:hidden ${color === 'dark' ? 'text-black' : 'text-white'}`}
          onClick={() => setIsOpen(true)}
        />
      )}
      {isOpen && (
        <CloseIcon
          className={`cursor-pointer lg:hidden ${color === 'dark' ? 'text-black' : 'text-white'}`}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile menu */}
      <div
        className={
          `absolute left-0 right-0 top-[var(--header-height)] max-h-[calc(100vh-var(--header-height))] overflow-y-auto p-4 pt-0 lg:hidden ` +
          `${color === 'dark' ? 'bg-white shadow-lg' : ''} ` +
          `${isOpen ? '' : 'hidden'}`
        }
      >
        <ul
          className={`flex flex-col items-start space-y-8 p-4 text-sm font-bold uppercase backdrop-blur-lg lg:hidden ${
            color === 'light' ? 'bg-white/5 text-white backdrop-blur-lg' : 'bg-black/90 text-white'
          }`}
        >
          {navItems.map((item) => (
            <li key={item.id}>
              <NavLink item={item} active={activeId === item.id} onClick={goTo} />
              {item.children && (
                <ul className={'mt-5 space-y-4 border-l-2 border-red pl-4 text-xs'}>
                  {item.children.map((sub) => (
                    <li key={sub.href}>
                      <a
                        href={sub.href}
                        className={'transition-colors hover:text-red'}
                        onClick={(e) => goToSub(e, sub.href)}
                      >
                        {sub.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li>
            <Button id="link-contact-mobile" variant={'blueOutline'} onClick={goToContact}>
              Contact us
            </Button>
          </li>
        </ul>
      </div>

      {/* Desktop menu */}
      <ul
        className={`hidden items-center space-x-8 text-sm font-bold uppercase lg:flex ${
          color === 'light' ? 'text-white' : 'text-black'
        }`}
      >
        {navItems.map((item) => (
          <li key={item.id} className={item.children ? 'group relative' : ''}>
            <NavLink
              item={item}
              active={activeId === item.id}
              onClick={goTo}
              hasMenu={!!item.children}
            />
            {item.children && (
              // pt bridges the gap so the menu stays open while the pointer moves down to it.
              <div
                className={
                  'invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100'
                }
              >
                <ul
                  className={
                    'w-64 border-t-2 border-red bg-white py-2 text-xs normal-case text-black shadow-xl'
                  }
                >
                  {item.children.map((sub) => (
                    <li key={sub.href}>
                      <a
                        href={sub.href}
                        className={
                          'block px-5 py-3 font-bold uppercase tracking-wide transition-colors hover:bg-[#F5F5F5] hover:text-red'
                        }
                        onClick={(e) => goToSub(e, sub.href)}
                      >
                        {sub.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
        <li>
          <Button id="link-contact" variant={'blueOutline'} onClick={goToContact}>
            Contact us
          </Button>
        </li>
      </ul>
    </nav>
  );
};

const NavLink = ({
  item,
  active,
  onClick,
  hasMenu = false,
}: {
  item: NavItem;
  active: boolean;
  onClick: (e: any, item: NavItem) => void;
  hasMenu?: boolean;
}) => (
  <a
    id={`link-${item.id}`}
    href={item.href ?? '#'}
    aria-haspopup={hasMenu || undefined}
    className={
      "relative inline-flex items-center gap-1 transition-colors after:absolute after:bottom-[-8px] after:left-0 after:w-[0px] after:border-b-2 after:border-b-red after:transition-all after:content-[''] hover:relative hover:text-red hover:transition-all hover:after:absolute hover:after:bottom-[-8px] hover:after:left-0 hover:after:!w-[100%] hover:after:border-b-2 hover:after:border-b-red hover:after:content-[''] " +
      (active ? 'text-red after:!w-[15px]' : '')
    }
    onClick={(e) => onClick(e, item)}
  >
    {item.name}
    {hasMenu && (
      <svg aria-hidden="true" viewBox="0 0 10 6" className={'hidden h-[6px] w-[10px] lg:block'}>
        <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )}
  </a>
);
