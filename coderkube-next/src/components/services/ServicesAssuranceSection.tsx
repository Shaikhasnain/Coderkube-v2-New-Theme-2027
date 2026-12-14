"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SERVICES_ASSURANCE_PILLARS } from "@/data/services";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function ServicesAssuranceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".srv-pillar", {
        y: 28,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 84%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="assurance"
      className="sheet-light px-[5vw] py-[clamp(74px,11vh,118px)]"
    >
      <div className="mb-[clamp(30px,5vh,52px)] flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel index="03" title="Strategy, QA & Support" />
          <SplitHeading
            text="End-to-end ownership before and after launch"
            className="max-w-[14ch] text-[clamp(2.3rem,6.2vw,5.8rem)]"
          />
        </div>
        <p className="max-w-[38ch] text-[15px] leading-[1.55] text-mute">
          Great design and engineering are only half the story. Every project
          ships with business analysis, sprint leadership, automated QA, and
          proactive maintenance.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-px border border-line bg-line rounded-[24px] overflow-hidden max-[960px]:grid-cols-1">
        {SERVICES_ASSURANCE_PILLARS.map((pillar) => (
          <article
            key={pillar.number}
            onPointerMove={canHover ? (e) => setPointerVars(e) : undefined}
            className="srv-pillar has-sheen group flex flex-col justify-between gap-7 bg-paper p-[clamp(26px,3.2vw,40px)] transition-colors duration-300 hover:bg-[#fafaff] [--sheen-r:300px] [--sheen-c:rgba(36,56,255,0.08)]"
          >
            <div className="relative z-2 flex items-center justify-between">
              <span className="text-[13px] font-medium tabular-nums text-ember">
                {pillar.number}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-[12px] border border-line bg-surface-soft text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <LucideIcon name={pillar.icon} size={18} />
              </span>
            </div>

            <div className="relative z-2 space-y-3">
              <h3 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-[1.16] tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-accent">
                {pillar.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-mute">
                {pillar.description}
              </p>
            </div>

            <ul className="relative z-2 grid gap-2.5 border-t border-line pt-5">
              {pillar.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[14px] text-ink"
                >
                  <LucideIcon
                    name="plus"
                    size={13}
                    className="shrink-0 text-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
