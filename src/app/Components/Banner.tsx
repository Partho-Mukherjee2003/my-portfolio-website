"use client";

import { Suspense, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { MotionConfig } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";

import IntroSlide from "./IntroSlide";
import SkillsSlide from "./SkillsSlide";
import ProjectsSlide from "./ProjectsSlide";

const SLIDES = [
  { label: "Introduction", Component: IntroSlide },
  { label: "Skills", Component: SkillsSlide },
  { label: "Projects", Component: ProjectsSlide },
];

const Banner = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Hero"
        className="relative isolate overflow-hidden bg-[var(--bg)] transition-colors duration-200"
      >
        <Suspense
          fallback={
            <div className="flex min-h-[70vh] items-center justify-center text-[var(--muted)]">
              Loading...
            </div>
          }
        >
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop
            speed={800}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          >
            {SLIDES.map(({ label, Component }, i) => (
              <SwiperSlide key={label}>
                <Component isActive={activeIndex === i} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Suspense>

        {/* Pagination dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1">
          {SLIDES.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(i)}
              aria-label={`Go to slide: ${label}`}
              aria-current={activeIndex === i}
              className="group flex h-6 cursor-pointer items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === i
                    ? "w-8 bg-[var(--accent)]"
                    : "w-2.5 bg-[var(--border)] group-hover:bg-[var(--accent)]"
                }`}
              />
            </button>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
};

export default Banner;
