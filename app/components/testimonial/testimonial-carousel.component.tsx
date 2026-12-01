"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { Icon } from "../common/icon.component";

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  sample?: boolean;
};

type TestimonialCarouselProps = {
  testimonials: TestimonialItem[];
};

const ROTATION_DELAY = 5000;

export const TestimonialCarousel = ({
  testimonials,
}: TestimonialCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = testimonials.length;

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (
      count < 2 ||
      !isInView ||
      !isPageVisible ||
      isHovered ||
      isFocused ||
      isManuallyPaused ||
      prefersReducedMotion
    )
      return;

    const timer = window.setTimeout(
      () => setActiveIndex((index) => (index + 1) % count),
      ROTATION_DELAY,
    );
    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    count,
    isFocused,
    isHovered,
    isInView,
    isManuallyPaused,
    isPageVisible,
    prefersReducedMotion,
  ]);

  const goTo = (index: number) => {
    const nextIndex = (index + count) % count;
    setActiveIndex(nextIndex);
    setAnnouncement(
      `Testimonial ${nextIndex + 1} of ${count}: ${testimonials[nextIndex].name}`,
    );
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2)
      return;
    goTo(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  if (count === 0) return null;

  return (
    <div
      ref={carouselRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setIsHovered(false);
      }}
      onPointerDownCapture={() => setIsFocused(false)}
      onFocusCapture={(event) =>
        setIsFocused(event.target.matches(":focus-visible"))
      }
      onBlurCapture={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div
        className="grid touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        {testimonials.map((testimonial, index) => (
          <figure
            key={`${testimonial.name}-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            aria-hidden={index !== activeIndex}
            className={`col-start-1 row-start-1 flex flex-col items-center gap-4 rounded-card border border-border bg-surface px-7 py-5 shadow-card motion-safe:transition-opacity motion-safe:duration-500 sm:flex-row sm:gap-8 ${index === activeIndex ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div
              className="flex h-22 w-22 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#dbe6f5] to-[#a5b9d7] text-2xl font-bold text-heading"
              aria-hidden="true"
            >
              {testimonial.initials}
            </div>
            <figcaption className="text-center sm:text-left">
              {testimonial.sample && (
                <span className="mb-2 inline-block rounded-full bg-primary-light px-2.5 py-1 text-xs font-semibold text-primary">
                  Sample testimonial
                </span>
              )}
              <blockquote className="text-sm italic leading-normal text-heading">
                “{testimonial.quote}”
              </blockquote>
              <p className="mt-2 text-[13px] font-bold text-heading">
                {testimonial.name}
              </p>
              <p className="text-[12px]">{testimonial.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-heading transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Icon name="previous" className="h-5 w-5" />
          </button>
          <div
            className="flex items-center gap-2"
            aria-label="Choose a testimonial"
          >
            {testimonials.map((testimonial, index) => (
              <button
                key={`${testimonial.name}-dot-${index}`}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${index === activeIndex ? "w-6 bg-primary" : "w-2.5 bg-[#cbd5e1] hover:bg-primary"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-heading transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Icon name="next" className="h-5 w-5" />
          </button>
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => {
                if (isManuallyPaused) setIsFocused(false);
                setIsManuallyPaused((paused) => !paused);
              }}
              aria-label={
                isManuallyPaused
                  ? "Resume automatic rotation"
                  : "Pause automatic rotation"
              }
              aria-pressed={isManuallyPaused}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-heading transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Icon
                name={isManuallyPaused ? "play" : "pause"}
                className="h-4 w-4"
              />
            </button>
          )}
        </div>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
};
