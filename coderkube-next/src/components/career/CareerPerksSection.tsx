"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CAREER_PERKS } from "@/data/career";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function CareerPerksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".perk-cell", {
        y: 26,
        opacity: 0,
        stagger: 0.05,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 84%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="culture"
      className="sheet-light px-[5vw] py-[clamp(74px,11vh,118px)]"
    >
      <div className="mb-[clamp(30px,5vh,52px)] flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel index="03" title="Life at CoderKube" />
          <SplitHeading
            text="What lets us thrive together"
            className="max-w-[14ch] text-[clamp(2.3rem,6.2vw,5.8rem)]"
          />
        </div>
        <p className="max-w-[38ch] text-[15px] leading-[1.55] text-mute">
          Thoughtful work happens when people feel trusted, challenged, and
          supported beyond shipping deadlines.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-px overflow-hidden rounded-[24px] border border-line bg-line max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
        {CAREER_PERKS.map((perk) => (
          <article
            key={perk.number}
            onPointerMove={canHover ? (e) => setPointerVars(e) : undefined}
            className="perk-cell has-sheen group flex flex-col justify-between gap-6 bg-paper p-[clamp(22px,2.5vw,32px)] transition-colors duration-300 hover:bg-[#f5fafd] [--sheen-r:260px] [--sheen-c:rgba(23,139,204,0.08)]"
          >
            <div className="relative z-2 flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium tabular-nums text-ember">
                {perk.number}
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-line bg-surface-soft text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <LucideIcon name={perk.icon} size={16} />
              </span>
            </div>

            <div className="relative z-2 space-y-2">
              <span className="inline-block rounded-full border border-line bg-surface-soft px-2.5 py-0.5 text-[11px] font-medium text-mute">
                {perk.tag}
              </span>
              <h3 className="font-display text-[clamp(1.2rem,1.75vw,1.5rem)] font-medium leading-[1.18] tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-accent">
                {perk.title}
              </h3>
              <p className="text-[14px] leading-[1.52] text-mute">
                {perk.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
