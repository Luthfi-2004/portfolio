'use client';

import { motion } from 'motion/react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { cn } from '@/lib/utils';

export interface CarouselImageItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

export interface Carousel003Props {
  images: CarouselImageItem[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
}

export const Carousel_003 = ({
  images,
  className,
  showPagination = true,
  showNavigation = true,
  loop = true,
  autoplay = false,
  spaceBetween = 16,
}: Carousel003Props) => {
  // Swiper coverflow loop mode needs enough slides to wrap smoothly on wide screens.
  const slides = loop && images.length > 0 && images.length < 8 ? [...images, ...images] : images;

  const css = `
  .Carousal_003 {
    width: 100%;
    height: 400px;
    padding-top: 12px !important;
    padding-bottom: 56px !important;
  }

  .Carousal_003 .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 300px;
    height: 332px;
  }

  @media (min-width: 640px) {
    .Carousal_003 {
      height: 440px;
    }
    .Carousal_003 .swiper-slide {
      width: 420px;
      height: 368px;
    }
  }

  @media (min-width: 1024px) {
    .Carousal_003 {
      height: 470px;
    }
    .Carousal_003 .swiper-slide {
      width: 480px;
      height: 396px;
    }
  }

  .Carousal_003 .swiper-pagination-bullet {
    background-color: #a1a1aa !important;
    opacity: 0.45 !important;
    width: 7px !important;
    height: 7px !important;
    transition: all 0.25s ease !important;
  }

  .Carousal_003 .swiper-pagination-bullet-active {
    background-color: #ffffff !important;
    opacity: 1 !important;
    width: 22px !important;
    border-radius: 999px !important;
  }

  .Carousal_003 .swiper-button-next,
  .Carousal_003 .swiper-button-prev {
    width: 44px;
    height: 44px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(9, 9, 11, 0.78);
    color: #ffffff;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .Carousal_003 .swiper-button-next:hover,
  .Carousal_003 .swiper-button-prev:hover {
    border-color: rgba(255, 255, 255, 0.45);
    background: rgba(24, 24, 27, 0.92);
  }

  .Carousal_003 .swiper-button-next::after,
  .Carousal_003 .swiper-button-prev::after {
    display: none;
  }
`;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.35 }}
      className={cn('relative w-full', className)}
    >
      <style>{css}</style>

      <div className="w-full">
        <Swiper
          spaceBetween={spaceBetween}
          autoplay={
            autoplay
              ? {
                  delay: 2800,
                  disableOnInteraction: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          mousewheel={false}
          coverflowEffect={{
            rotate: 34,
            stretch: 0,
            depth: 110,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={
            showPagination
              ? {
                  clickable: true,
                }
              : false
          }
          navigation={
            showNavigation
              ? {
                  nextEl: '.skiper49-next',
                  prevEl: '.skiper49-prev',
                }
              : false
          }
          className="Carousal_003"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {slides.map((image, index) => (
            <SwiperSlide key={`${image.src}-${index}`}>
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/14 bg-[#09090b]">
                <img
                  className="h-full w-full object-cover"
                  src={image.src}
                  alt={image.alt}
                  draggable={false}
                />
                {(image.title || image.subtitle) && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/55 to-transparent px-5 pt-10 pb-4">
                    {image.title && (
                      <p className="m-0 font-display text-base font-bold text-white sm:text-lg">
                        {image.title}
                      </p>
                    )}
                    {image.subtitle && (
                      <p className="m-0 mt-0.5 font-mono text-xs text-[#a1a1aa]">{image.subtitle}</p>
                    )}
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}

          {showNavigation && (
            <>
              <button
                type="button"
                aria-label="Previous gallery item"
                className="swiper-button-prev skiper49-prev"
              >
                <ChevronLeftIcon className="h-5 w-5 text-white" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next gallery item"
                className="swiper-button-next skiper49-next"
              >
                <ChevronRightIcon className="h-5 w-5 text-white" aria-hidden="true" />
              </button>
            </>
          )}
        </Swiper>
      </div>
    </motion.div>
  );
};
