"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import { cn } from "@/lib/cn";

type HeroCarouselProps = {
  label: string;
  eyebrow: ReactNode;
  /** One rendered copy block per slide (headline, text, buttons). */
  slides: ReactNode[];
  /** One rendered image per slide, shown inside the medallion. */
  pictures: ReactNode[];
  numerals: string[];
  text: { previous: string; next: string; pause: string; play: string; goTo: string; of: string };
};

const SWIPE_DISTANCE = 40;
const ORBIT_RADIUS = 47;

const subscribeNothing = () => () => {};
const subscribeVisibility = (callback: () => void) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
};
const subscribeMotion = (callback: () => void) => {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const roundButton =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-edge bg-linear-to-b from-btn-from to-btn-to text-gold-bright transition-shadow hover:border-gold-bright hover:shadow-glow-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright";

/**
 * Hero slideshow. The gold ring around the medallion is a CSS animation that lasts one slide:
 * when it ends the next slide shows, and pausing simply pauses the animation. With reduced motion
 * the ring never runs, so nothing advances on its own.
 */
export function HeroCarousel({
  label,
  eyebrow,
  slides,
  pictures,
  numerals,
  text,
}: HeroCarouselProps) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const touchX = useRef<number | null>(null);

  const hydrated = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  const tabHidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  const playing = hydrated && !reducedMotion && !hovered && !focused && !tabHidden && !stopped;
  const playState: CSSProperties = { animationPlayState: playing ? "running" : "paused" };

  const go = (target: number) => setIndex((target + count) % count);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  };
  const onFocus = (event: FocusEvent) => {
    if ((event.target as HTMLElement).matches(":focus-visible")) setFocused(true);
  };
  const onBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (touchX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchX.current;
    if (Math.abs(distance) > SWIPE_DISTANCE) go(index + (distance < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section
      data-hero
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
      className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-center gap-14 overflow-x-clip px-5 pt-16 pb-11 nav:px-7 nav:pt-24 nav:pb-14 wide:pt-[110px] wide:pb-16"
    >
      <div className="flex min-w-0 flex-col gap-7">
        {eyebrow}

        <div className="grid" aria-live={playing ? "off" : "polite"}>
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} ${text.of} ${count}`}
                inert={!active}
                data-active={active}
                className={cn(
                  "group/slide col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] motion-reduce:transition-none",
                  active ? "opacity-100 duration-600" : "invisible opacity-0 duration-300",
                )}
              >
                {slide}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={text.previous}
            onClick={() => go(index - 1)}
            className={cn(roundButton, "hidden md:inline-flex")}
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            aria-label={text.next}
            onClick={() => go(index + 1)}
            className={cn(roundButton, "hidden md:inline-flex")}
          >
            <Chevron direction="right" />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              aria-label={stopped ? text.play : text.pause}
              onClick={() => setStopped(!stopped)}
              className={roundButton}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                {stopped ? (
                  <path d="M8 5v14l11-7z" />
                ) : (
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                )}
              </svg>
            </button>
          )}
          <span
            aria-hidden="true"
            className="min-w-16 text-center font-display text-[13px] tracking-[0.18em] text-subtle"
          >
            {numerals[index]} / {numerals[count - 1]}
          </span>
          <span
            aria-hidden="true"
            className="relative h-px max-w-[200px] min-w-[60px] flex-1 overflow-hidden bg-line-soft"
          >
            <span
              key={index}
              style={playState}
              className="absolute inset-0 origin-left animate-hero-bar bg-gold-bright motion-reduce:hidden"
            />
          </span>
        </div>
      </div>

      <div className="relative aspect-square w-full max-w-[520px] justify-self-center">
        <div
          aria-hidden="true"
          className="absolute -inset-[6%] rounded-full bg-(image:--gradient-glow-teal)"
        />
        <span
          aria-hidden="true"
          data-parallax="0.05"
          className="pointer-events-none absolute -top-[14%] -left-[8%] font-display text-[clamp(140px,22vw,300px)] leading-none font-bold text-gold-bright/8 select-none"
        >
          {numerals[index]}
        </span>

        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-[3%] -rotate-90">
          <circle
            cx="50"
            cy="50"
            r="48"
            pathLength={100}
            className="fill-none stroke-line-soft stroke-[0.5] [stroke-dasharray:0.6_1.4]"
          />
          <circle
            key={index}
            cx="50"
            cy="50"
            r="48"
            pathLength={100}
            style={playState}
            onAnimationEnd={() => go(index + 1)}
            className="animate-hero-ring fill-none stroke-gold-bright stroke-[0.8] [stroke-dasharray:100] [stroke-dashoffset:100] motion-reduce:hidden"
          />
        </svg>

        <div className="absolute inset-[11%] overflow-hidden rounded-full border-[3px] border-gold-bright bg-btn-to shadow-hero-medallion">
          {pictures.map((picture, i) => (
            <div
              key={i}
              className={cn(
                "absolute inset-0 transition-[opacity,scale] duration-600 ease-out motion-reduce:transition-none",
                i === index ? "scale-100 opacity-100" : "scale-110 opacity-0",
              )}
            >
              {picture}
            </div>
          ))}
        </div>

        {numerals.map((numeral, i) => {
          const angle = ((-90 + (i * 360) / count) * Math.PI) / 180;
          const active = i === index;
          return (
            <button
              key={numeral}
              type="button"
              aria-label={`${text.goTo} ${i + 1}`}
              aria-current={active ? "true" : undefined}
              onClick={() => go(i)}
              style={{
                left: `${(50 + ORBIT_RADIUS * Math.cos(angle)).toFixed(3)}%`,
                top: `${(50 + ORBIT_RADIUS * Math.sin(angle)).toFixed(3)}%`,
              }}
              className="group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-gold-bright"
            >
              <span
                className={cn(
                  "flex items-center justify-center rounded-full font-display text-[12px] font-semibold transition-all duration-300",
                  active
                    ? "size-[42px] border-2 border-cat-ring-on bg-radial-[circle_at_40%_35%] from-gold-hi to-gold-mid to-70% text-on-gold shadow-cat-on"
                    : "size-[34px] border border-edge bg-radial-[circle_at_40%_35%] from-btn-from to-btn-to text-gold-bright group-hover:border-gold-bright",
                )}
              >
                {numeral}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
