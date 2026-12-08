'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import BlurText from '@/components/reactbits/BlurText';
import type { CarouselImageItem } from '@/components/ui/Skiper49Carousel';
import LazyMount from '@/components/ui/LazyMount';
import { galleryItems } from '@/data/portfolio';

const Carousel_003 = dynamic(
  () => import('@/components/ui/Skiper49Carousel').then(mod => mod.Carousel_003),
  { ssr: false }
);

export default function GallerySection() {
  const images: CarouselImageItem[] = useMemo(
    () =>
      galleryItems.map(item => ({
        src: item.photoPath,
        alt: item.alt,
        title: item.label,
        subtitle: `${item.category} · ${item.year}`,
        description: item.description,
        tags: item.contextTags,
      })),
    []
  );

  return (
    <section id="gallery" className="relative w-full border-t border-white/[0.09] py-20 sm:py-28">
      <AnimatedContent distance={32} duration={0.7}>
        <div className="mb-10 w-full px-6 sm:mb-12 sm:px-10 lg:px-16 xl:px-20">
          <BlurText
            as="h2"
            text="Gallery"
            effect="blur"
            animateBy="words"
            direction="top"
            delay={90}
            stepDuration={0.32}
            blur={8}
            distance={24}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          />
        </div>

        <LazyMount rootMargin="400px" className="min-h-[420px] w-full overflow-hidden">
          <Carousel_003
            images={images}
            showPagination={true}
            showNavigation={true}
            loop={true}
            autoplay={false}
            spaceBetween={16}
          />
        </LazyMount>
      </AnimatedContent>
    </section>
  );
}
