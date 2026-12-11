import { ReactNode } from 'react';

// One continuous dot grid behind a page's content between the header and the footer (homepage,
// services page): light at the top, strongest about 80% of the way down, light again at the
// bottom, and lighter across the left 30% of the screen. It spans the content's full height, so
// the fade follows the page as sections open and close. It is at least a full screen tall, so the
// footer below it starts just under the fold and only shows once the visitor scrolls.
export const DotGrid = ({ children }: { children: ReactNode }) => (
  <div className={'relative flex min-h-screen flex-col bg-[#FFFFFF]'}>
    <div
      aria-hidden="true"
      className={
        'pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle,#C9C9C9_1.2px,transparent_1.7px)] bg-[length:24px_24px] bg-[position:center_top] [-webkit-mask-composite:source-in] [-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,1)_80%,rgba(0,0,0,0.12)_100%),linear-gradient(90deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.4)_30%,rgba(0,0,0,1)_38%)] [mask-composite:intersect] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,1)_80%,rgba(0,0,0,0.12)_100%),linear-gradient(90deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.4)_30%,rgba(0,0,0,1)_38%)]'
      }
    />
    {/* A soft white halo around all text clears the dots right behind it, so text on the grid
        reads as if the dots stop at its edges. Buttons and cards (border-2) skip it. */}
    <div
      className={
        'relative z-[1] [text-shadow:0_0_4px_#fff,0_0_8px_#fff,0_0_8px_#fff,0_0_12px_#fff] [&_.border-2]:[text-shadow:none] [&_button]:[text-shadow:none]'
      }
    >
      {children}
    </div>
  </div>
);
