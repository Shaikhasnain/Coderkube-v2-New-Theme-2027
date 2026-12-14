"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BENTO_CARDS } from "@/data/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { StarsRow } from "@/components/ui/RatingBadges";
import { BentoOrbitSvg } from "@/components/sections/ArtworkSVGs";

export function WhyBentoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();
  const [yearsCount, setYearsCount] = useState(() => (reducedMotion ? 10 : 0));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".bt", {
        y: 44,
        opacity: 0,
        stagger: 0.07,
        duration: 0.75,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".bento", start: "top 84%", once: true },
      });

      const counterObj = { v: 0 };
      gsap.to(counterObj, {
        v: 10,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".b1", start: "top 86%", once: true },
        onUpdate: () => setYearsCount(Math.round(counterObj.v)),
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="why border-t border-line px-[5vw] pt-[clamp(70px,10vh,110px)] pb-[clamp(90px,12vh,130px)]"
      id="why"
    >
      <SectionLabel index="02" title="Why CoderKube" />
      <SplitHeading
        text="Built on trust, delivered with craft"
        className="mb-[clamp(32px,5vh,56px)] max-w-[12em] text-[clamp(2.4rem,7vw,7rem)]"
      />

      <div className="bento grid grid-cols-4 auto-rows-[minmax(200px,auto)] gap-[14px] max-[820px]:grid-cols-2">
        {BENTO_CARDS.map((card) => {
          const isAccentCard = card.id === "experience";
          const isDarkCard = card.id === "studio";
          const isPeach = card.id === "track-record";
          const isSage = card.id === "award";
          const isBlueTint = card.id === "global-delivery";
          const isDarkBg = isAccentCard || isDarkCard;

          return (
            <div
              key={card.id}
              onMouseMove={canHover ? (e) => setPointerVars(e) : undefined}
              className={cn(
                card.className,
                "has-sheen group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[24px] p-[26px] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-[6px] [--sheen-r:320px] [--sheen-c:rgba(255,255,255,0.75)]",
                isAccentCard
                  ? "border-0 bg-accent text-white"
                  : isDarkCard
                    ? "border-0 bg-ink text-[#f5f5f4] [--sheen-c:rgba(139,151,255,0.2)]"
                    : isPeach
                      ? "border-0 bg-tint-peach text-ink"
                      : isSage
                        ? "border-0 bg-tint-sage text-ink"
                        : isBlueTint
                          ? "border-0 bg-tint-blue text-ink"
                          : "border border-line bg-paper text-ink"
              )}
            >
              <div className="relative z-1 flex items-center justify-between gap-[10px]">
                {card.tags.map((t) => (
                  <span
                    key={t}
                    className={cn(
                      "rounded-full border px-[10px] py-1 text-[11.5px] font-medium uppercase tracking-[0.04em]",
                      isDarkBg
                        ? "border-white/24 text-white opacity-90"
                        : "border-ink/14 text-ink opacity-78"
                    )}
                  >
                    {t}
                  </span>
                ))}
                {card.icon ? (
                  <span
                    className={cn(
                      "grid h-[34px] w-[34px] place-items-center rounded-full bg-ink/6 text-ink transition-all duration-450",
                      isSage &&
                        "group-hover:bg-ink group-hover:text-white group-hover:scale-108 group-hover:rotate-[-8deg]"
                    )}
                  >
                    <LucideIcon
                      name={card.icon}
                      size={16}
                      className={
                        isBlueTint
                          ? "transition-transform duration-450 group-hover:rotate-[28deg]"
                          : undefined
                      }
                    />
                  </span>
                ) : null}
              </div>

              {card.hasOrbitGraphic ? (
                <div className="bt-orbit pointer-events-none absolute -top-9 -right-9 z-0 h-[220px] w-[220px] opacity-22 transition-opacity duration-350 group-hover:opacity-38">
                  <BentoOrbitSvg />
                </div>
              ) : null}

              {card.metric ? (
                <b
                  id={card.id === "experience" ? "b1-n" : undefined}
                  className={cn(
                    "relative z-1 pr-[0.04em] font-display font-medium tracking-[-0.055em]",
                    isAccentCard
                      ? "text-[clamp(7rem,17vw,15rem)] leading-[0.96] text-white"
                      : "text-[clamp(3.2rem,7vw,6.5rem)] leading-none"
                  )}
                >
                  {card.id === "experience" ? `${yearsCount}+` : card.metric}
                </b>
              ) : null}

              {card.stars ? (
                <div className="st5 relative z-1">
                  <StarsRow count={card.stars} size={24} />
                </div>
              ) : null}

              {card.title ? (
                <h3 className="relative z-1 font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.08] tracking-[-0.04em]">
                  {card.title}
                </h3>
              ) : null}

              <span className="relative z-1 max-w-[32ch] text-[15px] opacity-78">
                {card.description}
              </span>

              {card.hasRuler ? (
                <div
                  className="bt-ruler relative z-1 flex h-[14px] items-end gap-1"
                  aria-hidden="true"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <i
                      key={i}
                      className={cn(
                        "block w-[1.5px]",
                        i % 5 === 0
                          ? "h-[14px] bg-ember"
                          : "h-[7px] bg-ink/24"
                      )}
                    />
                  ))}
                </div>
              ) : null}

              {card.pills ? (
                <div className="bt-pills relative z-1 flex flex-wrap gap-[6px]">
                  {card.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-white/10 px-[10px] py-1 text-[11.5px] text-white/86 transition-colors duration-250 group-hover:bg-accent-soft/24 group-hover:text-white"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
