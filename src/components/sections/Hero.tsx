import Image from "next/image";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { Button } from "@/components/ui/Button";
import { hero, heroSlides } from "@/content/home";
import { cn } from "@/lib/cn";
import type { HeroSlide } from "@/types";

/** Text in the active slide rises in, one line after another. */
const rise = "motion-safe:group-data-[active=true]/slide:animate-rise";

function SlideCopy({ slide, first }: { slide: HeroSlide; first: boolean }) {
  const Heading = first ? "h1" : "h2";
  return (
    <div className="flex flex-col gap-7">
      <Heading
        className={cn(
          "m-0 text-[clamp(30px,5vw,64px)] leading-[1.08] font-medium text-balance text-shadow-heading",
          rise,
        )}
      >
        {slide.titleStart}
        <span className={cn("text-highlight", slide.keepPhrases && "whitespace-nowrap")}>
          {slide.titleHighlight}
        </span>
        {slide.keepPhrases ? (
          <>
            {" "}
            <span className="whitespace-nowrap">{slide.titleEnd.trim()}</span>
          </>
        ) : (
          slide.titleEnd
        )}
      </Heading>
      <p
        className={cn(
          "m-0 max-w-[560px] text-[19px] leading-[1.55] text-pretty text-soft xs:text-[21px]",
          rise,
          "[animation-delay:80ms]",
        )}
      >
        {slide.description}
      </p>
      {slide.logos && (
        <ul
          className={cn(
            "m-0 flex list-none flex-wrap gap-2 p-0 xs:gap-3",
            rise,
            "[animation-delay:120ms]",
          )}
        >
          {slide.logos.map((brand) => (
            <li
              key={brand.name}
              className="flex h-11 items-center border border-gold bg-linear-to-b from-cream to-cream-deep px-2 py-1 shadow-ring xs:h-14 xs:px-3 xs:py-1.5"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={brand.logoWidth}
                height={brand.logoHeight}
                sizes="80px"
                className="h-8 w-auto xs:h-10"
              />
            </li>
          ))}
        </ul>
      )}
      <div className={cn("flex flex-wrap gap-4", rise, "[animation-delay:160ms]")}>
        {slide.ctas.map((cta) => (
          <Button
            key={cta.label}
            href={cta.href}
            variant={cta.variant}
            className="w-full text-center md:w-auto"
          >
            {cta.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <HeroCarousel
      label={hero.label}
      text={hero}
      numerals={heroSlides.map((slide) => slide.numeral)}
      eyebrow={
        <div className="flex items-center gap-3.5">
          <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-gold-clear to-gold" />
          <span className="font-display text-[13px] tracking-[0.22em] text-gold-bright">
            {hero.eyebrow}
          </span>
        </div>
      }
      slides={heroSlides.map((slide, i) => (
        <SlideCopy key={slide.numeral} slide={slide} first={i === 0} />
      ))}
      pictures={heroSlides.map((slide, i) => (
        <Image
          key={slide.numeral}
          src={slide.image}
          placeholder="blur"
          alt={slide.imageAlt}
          fill
          preload={i === 0}
          sizes="(min-width: 1080px) 410px, 80vw"
          style={{ objectPosition: slide.imagePosition }}
          className="object-cover contrast-[1.04] saturate-[0.92]"
        />
      ))}
    />
  );
}
