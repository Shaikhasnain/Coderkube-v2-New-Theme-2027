"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUILD_CRAFT_STEPS } from "@/data/work";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";

const PORTFOLIO_FAQS = [
  {
    question: "Which industries has CoderKube already delivered for?",
    answer:
      "Since 2015 we have shipped over 500 web, mobile, and commerce builds across mobility & SaaS, real estate & PropTech, healthcare & optics, e-commerce retail, hospitality, education, and B2B operations globally.",
  },
  {
    question: "Where do you collaborate with clients from?",
    answer:
      "Our engineering and design studio operates out of Adajan, Surat (India) with dedicated partner overlap across Australia (Sydney/Melbourne), the UK, Europe, and North America.",
  },
  {
    question: "What results can we expect from a build?",
    answer:
      "Every engagement targets measurable gains: sub-second core page loads, clean responsive UX, reliable store approvals on iOS & Android, search readiness, and maintainable modular codebases your team owns 100%.",
  },
  {
    question: "Can you deliver projects smoothly on an international remote setup?",
    answer:
      "Yes. Weekly staging demos, transparent Jira/Slack milestones, dedicated PM communication, and time-zone overlap check-ins make remote collaboration predictable from scoping through launch.",
  },
  {
    question: "Do we keep full source code and IP ownership?",
    answer:
      "Yes—upon milestone completion you receive clean Git repositories, design source files in Figma, deployment runbooks, and optional 24/7 ongoing maintenance care.",
  },
];

export function BuildCraftGrid() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".craft-cell", {
        y: 22,
        opacity: 0,
        stagger: 0.06,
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
      className="co-craft faq sheet-light px-[5vw] pt-[clamp(74px,10.5vh,118px)] pb-[clamp(64px,8.5vh,104px)]"
      id="craft"
    >
      <div className="grid grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-start gap-[clamp(32px,5vw,76px)] max-[880px]:grid-cols-1">
        <div className="sticky top-[104px] max-[880px]:static">
          <SectionLabel index="02" title="Portfolio Questions" />
          <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.045em] text-ink">
            Got questions<span className="text-accent">?</span>
          </h2>
          <p className="mt-4 max-w-[34ch] text-[15.5px] leading-[1.58] text-mute">
            Clear answers on how our studio scopes, designs, engineers, and
            maintains client products from first call to scale.
          </p>
          <div className="mt-6">
            <CtaButton href="/#quote" label="Request a project brief" />
          </div>
        </div>

        <div className="border-t border-line">
          {PORTFOLIO_FAQS.map((item) => (
            <details
              key={item.question}
              onToggle={() => window.setTimeout(() => ScrollTrigger.refresh(), 180)}
              className="group border-b border-line"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[clamp(1.05rem,1.45vw,1.28rem)] font-medium tracking-[-0.02em] text-ink [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="faq-ic grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-ink"
                >
                  <LucideIcon name="plus" size={15} />
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-[15px] leading-[1.6] text-mute">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <div className="mt-[clamp(56px,8vh,92px)]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-mute">
            Inside Every Build · 04 Engineering Pillars
          </span>
          <span className="text-[13px] text-mute">
            Unified senior team from discovery to post-launch SLA
          </span>
        </div>

        <div className="craft-grid grid grid-cols-4 gap-px overflow-hidden rounded-[20px] border border-line bg-line max-[980px]:grid-cols-2 max-[560px]:grid-cols-1">
          {BUILD_CRAFT_STEPS.map((cell) => (
            <div
              key={cell.number}
              className="craft-cell group relative flex flex-col justify-between gap-[18px] bg-paper px-[clamp(16px,2vw,24px)] py-[clamp(22px,2.6vw,30px)] transition-[background-color,opacity] duration-350 hover:bg-[#f5fafd]"
            >
              <div className="flex items-center justify-between gap-[10px]">
                <span className="text-[13px] font-medium tabular-nums text-ember">
                  {cell.number}
                </span>
                <span
                  className="grid h-8 w-8 place-items-center rounded-full bg-tint-blue-soft text-accent"
                  aria-hidden="true"
                >
                  <LucideIcon name={cell.icon} size={15} />
                </span>
              </div>
              <div>
                <h3 className="mb-[6px] font-display text-[clamp(1.15rem,1.5vw,1.38rem)] font-medium leading-[1.18] tracking-[-0.03em] text-ink">
                  {cell.title}
                </h3>
                <p className="text-[14px] leading-[1.52] text-mute">
                  {cell.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
