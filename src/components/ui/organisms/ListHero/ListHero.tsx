'use client';

import { MouseEvent, ReactNode, useEffect, useState } from 'react';
import { REVEAL_SECTION_EVENT, scrollToElementId } from '@/utils/scroll';

// Page hero with a list of sections under it, as on the homepage and the services page. Each
// item opens its section in place on click (one at a time); the sub line under the title shows
// when the pointer moves onto the title and closes when an item, the title or empty space is
// clicked.

export type ListHeroLink = { name: string; id: string };

// Whether a click landed on or inside something matching `selector`. Uses the event's path as it
// was when the click happened, so a click that re-renders its own element away (the case studies'
// arrows swap the slide they sit in) still counts as a click inside the open section.
const clickedInside = (e: Event, selector: string) =>
  e.composedPath().some((node) => node instanceof Element && node.matches(selector));

// Coming Back to the list: when a link inside an open section leads to another page, the open item
// and scroll position are saved, and the browser's Back button (in-app navigation or a full page
// load) brings the page back with that item open at the same spot instead of at the top.
const RETURN_KEY = 'rj:list-hero-return';
type ReturnSpot = { path: string; id: string; y: number };
let lastBackNav = 0;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => (lastBackNav = Date.now()));
  const nav = performance.getEntriesByType?.('navigation')[0] as
    PerformanceNavigationTiming | undefined;
  if (nav?.type === 'back_forward') lastBackNav = Date.now();
}

const saveReturnSpot = (spot: ReturnSpot) => {
  try {
    sessionStorage.setItem(RETURN_KEY, JSON.stringify(spot));
  } catch {}
};

// The saved spot for this page, if the visitor just came Back to it. Read once, then cleared.
const takeReturnSpot = (): ReturnSpot | null => {
  try {
    const raw = sessionStorage.getItem(RETURN_KEY);
    if (!raw) return null;
    const spot = JSON.parse(raw) as ReturnSpot;
    if (spot.path !== window.location.pathname) return null;
    sessionStorage.removeItem(RETURN_KEY);
    return Date.now() - lastBackNav < 3000 ? spot : null;
  } catch {
    return null;
  }
};

export const ListHero = ({
  eyebrow,
  title,
  sub,
  links,
  panels,
  blueIds = [],
  arrowIds = [],
}: {
  // Small uppercase line beside the red bar above the title.
  eyebrow: ReactNode;
  // Title lines, stacked; each stays on one line from lg up.
  title: string[];
  sub: ReactNode;
  links: ListHeroLink[];
  // id -> the section it opens (its `compact` version). Items without one scroll to the id.
  panels: Record<string, () => JSX.Element>;
  // Items that use the contact blue instead of red on hover and while open.
  blueIds?: string[];
  // Items whose arrow shows on landing, pointing left at the text, until any item is opened.
  arrowIds?: string[];
}) => {
  const [subOpen, setSubOpen] = useState(false);

  // Clicking empty space (anything that isn't a link, button, form field or the sub line or
  // title themselves) closes the sub line.
  useEffect(() => {
    if (!subOpen) return;
    const onClick = (e: globalThis.MouseEvent) => {
      if (clickedInside(e, 'a, button, input, textarea, select, label, [data-keeps-sub-line]'))
        return;
      setSubOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [subOpen]);

  return (
    <section className="relative mt-[var(--header-height)] flex w-full flex-col overflow-hidden">
      <HeroCopy
        eyebrow={eyebrow}
        title={title}
        sub={sub}
        subOpen={subOpen}
        onTitleHover={() => setSubOpen(true)}
        onTitleClick={(touch) => setSubOpen((open) => (touch ? !open : false))}
      />
      <SectionList
        links={links}
        panels={panels}
        blueIds={blueIds}
        arrowIds={arrowIds}
        onItemClick={() => setSubOpen(false)}
      />
    </section>
  );
};

const HeroCopy = ({
  eyebrow,
  title,
  sub,
  subOpen,
  onTitleHover,
  onTitleClick,
}: {
  eyebrow: ReactNode;
  title: string[];
  sub: ReactNode;
  subOpen: boolean;
  onTitleHover: () => void;
  // touch: a tap on a touch screen, which toggles; a mouse click closes.
  onTitleClick: (touch: boolean) => void;
}) => {
  const [lastPointer, setLastPointer] = useState('mouse');
  return (
    <div className="relative z-[1] flex flex-col justify-center gap-6 px-6 pb-6 pt-8 lg:w-fit lg:shrink-0 lg:pl-16 lg:pr-14 lg:pt-14">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="block h-[3px] w-8 shrink-0 bg-red" />
        <span className="font-heading text-xs font-bold uppercase leading-4 tracking-[0.12em] text-black">
          {eyebrow}
        </span>
      </div>

      {/* The sub line opens when the pointer moves onto the title and closes (a little slower
          than it opens) when an item in the list is clicked. It takes the title's width
          (w-0 min-w-full) instead of setting the column's width. */}
      <div>
        <h1
          data-keeps-sub-line
          onPointerDown={(e) => setLastPointer(e.pointerType)}
          // Mouse only: on touch screens the tap's click below opens and closes it instead.
          onPointerEnter={(e) => e.pointerType === 'mouse' && onTitleHover()}
          onClick={() => onTitleClick(lastPointer !== 'mouse')}
          className="m-0 cursor-default font-heading text-[36px] font-extrabold leading-[42px] tracking-[-0.01em] text-black transition-colors hover:text-red"
        >
          {title.map((line) => (
            <span key={line} className="block lg:whitespace-nowrap">
              {line}
            </span>
          ))}
        </h1>

        <div
          className={`grid transition-[grid-template-rows] lg:w-0 lg:min-w-full ${
            subOpen
              ? 'grid-rows-[1fr] duration-300 ease-out'
              : 'grid-rows-[0fr] duration-500 ease-in-out'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <p
              data-keeps-sub-line
              className="m-0 pt-6 font-body text-base leading-[25px] text-[#555555]"
            >
              {sub}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Eased scroll that's slower than the browser's built-in smooth scroll (whose speed can't be set).
const SLOW_SCROLL_MS = 1100;
const slowScrollTo = (target: number) => {
  const start = window.scrollY;
  const distance = target - start;
  if (Math.abs(distance) < 1) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, target);
    return;
  }
  const t0 = performance.now();
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const t = Math.min((now - t0) / SLOW_SCROLL_MS, 1);
    // 'instant' so the page's CSS smooth scrolling doesn't fight each frame.
    window.scrollTo({ top: start + distance * ease(t), behavior: 'instant' as ScrollBehavior });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// Row padding lines the list up with the hero copy; the link itself is only as wide as its text.
const rowClass = 'px-6 lg:pl-16 lg:pr-14';
const linkClass =
  'inline-block font-heading text-[22px] leading-[32px] text-black transition-colors';

// `left`: turned to point back at the item's text (closed state of an always-shown arrow).
const DownArrow = ({ left = false }: { left?: boolean }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={`h-[18px] w-[18px] transition-transform duration-300 ${left ? 'rotate-90' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 5v14M5 12l7 7 7-7" />
  </svg>
);

// Full width so opened sections show at the same width they have as standalone sections.
const SectionList = ({
  links,
  panels,
  blueIds,
  arrowIds,
  onItemClick,
}: {
  links: ListHeroLink[];
  panels: Record<string, () => JSX.Element>;
  blueIds: string[];
  arrowIds: string[];
  onItemClick: () => void;
}) => {
  const hoverClass = (id: string) =>
    blueIds.includes(id) ? 'hover:text-[#006BA6]' : 'hover:text-red';
  const openClass = (id: string) => (blueIds.includes(id) ? '!text-[#006BA6]' : '!text-red');

  // Clicking an openable item opens its section; clicking it again closes it.
  const [openIds, setOpenIds] = useState<string[]>([]);
  // True while reopening a section after Back, so it appears at once instead of animating.
  const [restoring, setRestoring] = useState(false);

  // Remember the open item when one of its section's links leaves for another page.
  useEffect(() => {
    const onClick = (e: globalThis.MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        '[data-section-panel] a[href]',
      );
      if (!a || a.target === '_blank' || a.pathname === window.location.pathname) return;
      const li = a.closest('li[data-item-id]');
      const id = li?.getAttribute('data-item-id');
      if (id) saveReturnSpot({ path: window.location.pathname, id, y: window.scrollY });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Back on this page: reopen that item and return to where the visitor was.
  useEffect(() => {
    const spot = takeReturnSpot();
    if (!spot || !panels[spot.id]) return;
    setRestoring(true);
    setOpenIds([spot.id]);
    requestAnimationFrame(() => {
      window.scrollTo({ top: spot.y, behavior: 'instant' as ScrollBehavior });
      setRestoring(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The landing arrows (arrowIds) go away for good once any item has been opened.
  const [arrowsDone, setArrowsDone] = useState(false);
  useEffect(() => {
    if (openIds.length) setArrowsDone(true);
  }, [openIds]);

  // Clicking empty space closes the open section. Clicks inside the open section, on links,
  // buttons or form fields, and on the headline or sub line don't count as empty space.
  useEffect(() => {
    if (!openIds.length) return;
    const onClick = (e: globalThis.MouseEvent) => {
      if (
        clickedInside(
          e,
          'a, button, input, textarea, select, label, [data-section-panel], [data-keeps-sub-line]',
        )
      )
        return;
      setOpenIds([]);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [openIds]);

  // Bring the item up under the header. Only used when another link or button opens a section
  // (e.g. the header "Contact us" button); clicking an item in the list leaves the page where it is.
  const scrollToItem = (id: string) => {
    const item = document.querySelector(`[aria-controls="${id}"]`);
    if (!item) return;
    const header = document.getElementById('header')?.offsetHeight ?? 0;
    const top = item.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - header - 16, behavior: 'smooth' });
  };

  const toggle = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const opening = !openIds.includes(id);
    onItemClick();
    // Only one section open at a time: opening one closes any other.
    setOpenIds(opening ? [id] : []);
    if (opening) centerSection(e.currentTarget.closest('li'));
  };

  // Once the section has finished opening (and the sub line closing), scroll so the section sits
  // in the middle of the window below the header. Sections taller than that space line up their
  // top just under the header instead.
  const centerSection = (li: HTMLLIElement | null) => {
    const panel = li?.querySelector<HTMLElement>('[data-section-panel]');
    if (!panel) return;
    setTimeout(() => {
      const header = document.getElementById('header')?.offsetHeight ?? 0;
      const rect = panel.getBoundingClientRect();
      const space = window.innerHeight - header;
      const offset = rect.height < space ? (space - rect.height) / 2 : 0;
      slowScrollTo(rect.top + window.scrollY - header - offset);
    }, 520);
  };

  // Other links and buttons (header "Contact us", "Schedule Now", a /#contact link) open the
  // section here instead of scrolling to it while it's hidden.
  useEffect(() => {
    const reveal = (id: string) => {
      setOpenIds([id]);
      scrollToItem(id);
    };
    const onReveal = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!panels[id]) return;
      e.preventDefault();
      reveal(id);
    };
    window.addEventListener(REVEAL_SECTION_EVENT, onReveal);
    // Arriving on /#contact etc.: wait out the browser's own jump to the hidden anchor first.
    const hashId = window.location.hash.slice(1);
    const timer = panels[hashId] ? setTimeout(() => reveal(hashId), 300) : undefined;
    return () => {
      clearTimeout(timer);
      window.removeEventListener(REVEAL_SECTION_EVENT, onReveal);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav aria-label={'On this page'} className="pb-16 lg:pb-28">
      <ul className="m-0 flex list-none flex-col p-0">
        {links.map((link) => {
          const Panel = panels[link.id];
          if (!Panel)
            return (
              <li key={link.id} className={rowClass}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElementId(link.id);
                  }}
                  className={`${linkClass} ${hoverClass(link.id)}`}
                >
                  {link.name}
                </a>
              </li>
            );
          const open = openIds.includes(link.id);
          return (
            <li key={link.id} data-item-id={link.id}>
              <div className={rowClass}>
                <a
                  href={`#${link.id}`}
                  aria-expanded={open}
                  aria-controls={link.id}
                  onClick={(e) => toggle(e, link.id)}
                  className={`${linkClass} ${hoverClass(link.id)} inline-flex items-center gap-2 ${
                    open ? openClass(link.id) : ''
                  }`}
                >
                  {link.name}
                  {/* Down arrow shows while the section is open. Items in arrowIds also show it
                      on landing, pointing left at the text, until any item is opened. */}
                  {(open || (!arrowsDone && arrowIds.includes(link.id))) && (
                    <DownArrow left={!open} />
                  )}
                </a>
              </div>
              {/* Grid rows 0fr -> 1fr animates to the section's natural height, so the space
                  opened always fits it and the items below shift down by exactly that much. */}
              <div
                className={`grid transition-[grid-template-rows,visibility] ease-out ${
                  restoring ? 'duration-0' : 'duration-500'
                } ${open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
                aria-hidden={!open}
              >
                <div className="min-h-0 overflow-hidden" data-section-panel>
                  <Panel />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
