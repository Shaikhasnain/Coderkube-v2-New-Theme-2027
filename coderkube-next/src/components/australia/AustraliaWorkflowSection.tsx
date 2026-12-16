"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AUSTRALIA_WORKFLOW_STEPS } from "@/data/australia";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function AustraliaWorkflowSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const beam = beamRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (beam) {
        gsap.fromTo(
          beam,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from(".au-step-card", {
        y: 26,
        opacity: 0,
        stagger: 0.08,
        duration: 0.72,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="workflow"
      data-nav-theme="dark"
      className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,128px)+var(--sheet-r))]"
    >
      <div className="mb-[clamp(30px,4.8vh,52px)] grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-end gap-8 max-[880px]:grid-cols-1">
        <div>
          <SectionLabel
            index="03"
            title="How We Work Together"
            theme="dark"
          />
          <SplitHeading
            text="How we turn your vision into a scalable product"
            className="max-w-[16ch] text-[clamp(2.2rem,5.8vw,5.4rem)] text-white"
          />
        </div>
        <p className="max-w-[38ch] text-[15.5px] leading-[1.6] text-white/70">
          Every project pairs local Australian strategy sessions with dedicated
          production engineering squads so technical risk stays low and sprint
          velocity stays predictable.
        </p>
      </div>

      <div className="mb-10 h-[2px] w-full overflow-hidden rounded-full bg-white/12">
        <div
          ref={beamRef}
          className="h-full origin-left bg-accent"
          style={{ transform: reducedMotion ? "scaleX(1)" : undefined }}
        />
      </div>

      <div className="steps grid grid-cols-4 gap-px border border-white/12 bg-white/12 max-[980px]:grid-cols-2 max-[580px]:grid-cols-1">
        {AUSTRALIA_WORKFLOW_STEPS.map((step) => (
          <article
            key={step.number}
            className="au-step-card group relative flex flex-col justify-between gap-7 bg-ink p-[clamp(22px,2.8vw,32px)] transition-colors duration-300 hover:bg-[#1a1c26]"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft tabular-nums">
                  <span>{step.number}</span>
                  <span>·</span>
                  <span className="text-white/62">{step.phase}</span>
                </span>
                <span
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/14 bg-white/[0.04] text-white/85 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                  aria-hidden="true"
                >
                  <LucideIcon name={step.icon} size={15} />
                </span>
              </div>

              <h3 className="font-display text-[clamp(1.35rem,2.1vw,1.85rem)] font-medium leading-[1.12] tracking-[-0.035em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.58] text-white/68">
                {step.description}
              </p>
            </div>

            <div className="border-t border-white/10 pt-4 text-[12.5px] font-medium text-accent-soft">
              + {step.outcome}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
