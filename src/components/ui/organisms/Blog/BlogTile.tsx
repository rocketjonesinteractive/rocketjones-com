'use client';

import { Button } from '@/components/ui/atoms/Button/Button.tsx';
import { BlogEntry } from '@/data/BlogData.ts';
import { slugify } from '@/utils/string.ts';
import Link from 'next/link';
import { addDelay, animationVariants } from '@/utils/animations.ts';
import { AnimateOnScrollDiv } from '@/components/ui/molecules/AnimateOnScrollDiv/AnimateOnScroll.tsx';

// Blog tiles: white cards with the post's image. The featured (first) tile puts the image beside
// the text from md up; the others show it above the text.
export const BlogTile = ({
  data,
  index,
  animDelay,
}: {
  data: BlogEntry;
  index: number;
  animDelay: number;
}) => {
  const featured = index === 0;
  const image = `/img/blog/${data.image}`;
  return (
    <Link
      href={`/blog/${slugify(data.title)}`}
      className={`group relative block cursor-pointer overflow-hidden border-2 border-greyOutline bg-white text-black transition-all duration-500 hover:border-transparent hover:shadow-2xl ${
        featured ? 'col-span-1 md:col-span-2' : ''
      }`}
    >
      <AnimateOnScrollDiv
        variants={addDelay(animationVariants.blogTile, animDelay ?? 0)}
        className={featured ? 'flex h-full flex-col md:flex-row-reverse' : 'h-full'}
      >
        {featured ? (
          <div
            aria-hidden="true"
            className="min-h-[240px] bg-cover bg-center md:w-1/2 md:shrink-0"
            style={{ backgroundImage: `url('${image}')` }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="block w-full" />
        )}
        <div className={featured ? 'p-12 md:w-1/2' : 'p-12 pt-10'}>
          <h3
            className={
              featured
                ? 'w-full font-heading text-[36px] font-black leading-tight [text-wrap:balance]'
                : 'mb-2 font-heading text-[20px] font-black leading-tight text-red [text-wrap:balance]'
            }
          >
            {data.title}
          </h3>
          <div className="my-4 w-[60px] border-b-2 border-b-red"></div>
          <div className={featured ? 'w-full [text-wrap:balance]' : ''}>{data.caption}</div>
          {featured && (
            <Button variant={'primary'} className={'mt-8'}>
              Read More
            </Button>
          )}
        </div>
      </AnimateOnScrollDiv>
    </Link>
  );
};
