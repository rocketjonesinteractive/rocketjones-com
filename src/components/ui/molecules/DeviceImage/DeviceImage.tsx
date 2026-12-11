import Image from 'next/image';

/**
 * A phone screenshot cropped exactly to the device edge (828x1746 source), shown with the
 * device's rounded corners and a soft shadow so it sits cleanly on any background.
 * Size it by giving it a height (e.g. `h-[80%]` or `h-[560px]`); width follows the aspect ratio.
 */
export const DeviceImage = ({
  src,
  alt,
  className = '',
  sizes = '320px',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) => (
  <div
    className={`relative aspect-[828/1746] overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.45)] ${className}`}
    style={{ borderRadius: '15% / 7.1%' }}
  >
    <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" priority={priority} />
  </div>
);
