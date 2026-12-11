'use client';

declare global {
  // eslint-disable-next-line no-var
  var isAutoScrolling: boolean | undefined;
  // eslint-disable-next-line no-var
  var autoScrollTimeout: NodeJS.Timeout | undefined;
}

// Fired before scrolling. The homepage hero list listens for it, opens the section if it's one of
// its collapsible ones, scrolls there itself and cancels the event.
export const REVEAL_SECTION_EVENT = 'rj:reveal-section';

export const scrollToElementId = (id: string) => {
  const reveal = new CustomEvent(REVEAL_SECTION_EVENT, { detail: id, cancelable: true });
  // No URL hash update here: Next's router would jump to the still-collapsed section.
  if (!window.dispatchEvent(reveal)) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
    global.isAutoScrolling = true;
    if (global.autoScrollTimeout) clearTimeout(global.autoScrollTimeout);
    global.autoScrollTimeout = setTimeout(() => {
      global.isAutoScrolling = false;
    }, 1500);
    history.pushState({}, '', '#' + id);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
};
