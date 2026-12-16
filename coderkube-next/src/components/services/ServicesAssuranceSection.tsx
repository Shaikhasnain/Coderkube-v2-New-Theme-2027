"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Scoping",
    lead: "We listen to your goals, audit your constraints, and put the architecture in writing.",
    detail:
      "Discovery kickoff, technical audit of existing platforms, clear scope boundaries, and fixed sprint milestones before development begins.",
    bullets: ["Business Analysis", "Architecture Blueprint", "Milestone Plan"],
  },
  {
    number: "02",
    title: "Strategy",
    lead: "Costed, prioritized roadmap designed around measurable user and revenue targets.",
    detail:
      "Information architecture, technology selection, SEO foundations, and role-based system specs aligned with launch velocity.",
    bullets: ["Stack Selection", "User Flows", "Conversion Specs"],
  },
  {
    number: "03",
    title: "Design",
    lead: "Reusable design systems and high-contrast interfaces validated before engineering.",
    detail:
      "Clickable Figma prototypes, mobile-first layout tokens, brand typography, and interactive feedback cycles with your stakeholders.",
    bullets: ["Figma Systems", "Responsive UI", "Interactive Prototypes"],
  },
  {
    number: "04",
    title: "Build & QA",
    lead: "Production code engineered with automated testing and strict Core Web Vitals checks.",
    detail:
      "Weekly staging builds across WordPress, Laravel, React, Next.js, or Flutter paired with multi-device QA verification.",
    bullets: ["Full-Stack Sprints", "Cross-Device QA", "Security Audits"],
  },
  {
    number: "05",
    title: "Scale",
    lead: "Monitored launch, zero-downtime deployment, and dedicated post-release support.",
    detail:
      "Cloud infrastructure setup, search indexing telemetry, uptime monitoring, and flexible engineering pods for continuous growth.",
    bullets: ["Zero-Downtime Go-Live", "Telemetry & SEO", "24/7 Care SLA"],
  },
];

export function ServicesAssuranceSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="assurance"
      className="sheet-light px-[5vw] py-[clamp(74px,11vh,118px)]"
    >
      <div className="mb-[clamp(30px,5vh,52px)] flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel index="03" title="Delivery Method" />
          <SplitHeading
            text="One method, five steps"
            className="max-w-[14ch] text-[clamp(2.3rem,6.2vw,5.8rem)]"
          />
        </div>
        <p className="max-w-[40ch] text-[15.5px] leading-[1.6] text-mute">
          Great engineering relies on predictable execution. Every build moves
          through five structured stages from discovery to long-term care.
        </p>
      </div>

      <div className="overflow-hidden rounded-[22px] border border-line bg-paper">
        {DELIVERY_STEPS.map((step, idx) => {
          const on = idx === activeIdx;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              aria-expanded={on}
              className={cn(
                "group grid w-full cursor-pointer grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-start gap-[clamp(20px,5vw,64px)] border-b border-line border-l-[3px] px-[clamp(20px,2.8vw,36px)] py-[clamp(26px,4vh,40px)] text-left transition-colors duration-250 last:border-b-0 max-[820px]:grid-cols-1",
                on
                  ? "border-l-accent bg-[#f3faff]"
                  : "border-l-transparent bg-paper hover:bg-surface-soft"
              )}
            >
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-semibold tabular-nums transition-colors duration-250",
                    on
                      ? "bg-accent text-white"
                      : "border border-line bg-surface-soft text-ink"
                  )}
                >
                  {step.number}
                </span>
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "font-display text-[clamp(1.85rem,3.6vw,3.2rem)] font-medium leading-[1.04] tracking-[-0.04em] transition-colors duration-250",
                      on ? "text-ink" : "text-ink/80 group-hover:text-ink"
                    )}
                  >
                    {step.title}
                  </span>
                  {on ? <BrandCube className="h-[18px] w-[18px] shrink-0" /> : null}
                </div>
              </div>

              <div className="space-y-3">
                <p className="max-w-[48ch] text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium leading-[1.38] tracking-[-0.02em] text-ink">
                  {step.lead}
                </p>
                <p className="max-w-[56ch] text-[15px] leading-[1.6] text-[#4e4e4a]">
                  {step.detail}
                </p>
                <div className="flex flex-wrap gap-2 pt-1.5">
                  {step.bullets.map((bullet) => (
                    <span
                      key={bullet}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors duration-250",
                        on
                          ? "border-accent/30 bg-paper text-ink"
                          : "border-line bg-surface-soft text-ink/85"
                      )}
                    >
                      <LucideIcon
                        name="plus"
                        size={11}
                        className="text-accent"
                      />
                      <span>{bullet}</span>
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
