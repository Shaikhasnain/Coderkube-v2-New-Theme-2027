"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICE_OFFERINGS } from "@/data/services";
import type { ServiceDomainCategory } from "@/types/services";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";

const DOMAIN_OPTIONS: Array<FilterBarOption<ServiceDomainCategory>> = [
  { key: "all", label: "All Services (8)" },
  { key: "engineering", label: "Engineering & QA" },
  { key: "design-mobile", label: "Design & Mobile" },
  { key: "growth-ops", label: "Growth & Support" },
];

interface ServicesShowcaseStageProps {
  selectedId: string;
  onSelectId: (id: string) => void;
}

export function ServicesShowcaseStage({
  selectedId,
  onSelectId,
}: ServicesShowcaseStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageCardRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  const [domain, setDomain] = useState<ServiceDomainCategory>("all");
  const [mobOpenId, setMobOpenId] = useState<string | null>(selectedId);

  useEffect(() => {
    setMobOpenId(selectedId);
    setDomain("all");
  }, [selectedId]);

  const visibleServices = useMemo(
    () =>
      SERVICE_OFFERINGS.filter(
        (item) => domain === "all" || item.category === domain
      ),
    [domain]
  );

  const activeService =
    visibleServices.find((item) => item.id === selectedId) ??
    visibleServices[0] ??
    SERVICE_OFFERINGS[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".srv-row-btn", {
        y: 22,
        opacity: 0,
        stagger: 0.045,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const stage = stageCardRef.current;
    if (!stage || reducedMotion) return;
    gsap.killTweensOf(stage);
    gsap.fromTo(
      stage,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.38,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeService.id, reducedMotion]);

  const handleDomainSelect = (next: ServiceDomainCategory) => {
    setDomain(next);
    const firstMatch = SERVICE_OFFERINGS.find(
      (item) => next === "all" || item.category === next
    );
    if (firstMatch) {
      onSelectId(firstMatch.id);
      setMobOpenId(firstMatch.id);
    }
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  const handleRowSelect = (id: string) => {
    onSelectId(id);
    const isMob = window.matchMedia("(max-width: 960px)").matches;
    if (isMob) {
      setMobOpenId((prev) => (prev === id ? null : id));
      window.setTimeout(() => ScrollTrigger.refresh(), 240);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      data-nav-theme="dark"
      className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(80px,11vh,124px)+var(--sheet-r))]"
    >
      <div className="mb-[clamp(28px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-[clamp(26px,4vh,40px)]">
        <div>
          <SectionLabel
            index="02"
            title="Core Capabilities"
            theme="dark"
          />
          <SplitHeading
            text="Eight disciplines built to ship together"
            className="max-w-[14ch] text-[clamp(2.3rem,6.4vw,6.2rem)] text-white"
          />
        </div>

        <FilterBar
          options={DOMAIN_OPTIONS}
          activeKey={domain}
          onSelect={handleDomainSelect}
          ariaLabel="Filter services by discipline"
          variant="pills-dark"
        />
      </div>

      <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-start gap-[clamp(26px,4vw,60px)] max-[960px]:grid-cols-1">
        <div className="border-t border-white/12">
          {visibleServices.map((svc) => {
            const isActiveDesktop = svc.id === activeService.id;
            const isOpenMob = mobOpenId === svc.id;

            return (
              <div key={svc.id} className="border-b border-white/12">
                <button
                  type="button"
                  onClick={() => handleRowSelect(svc.id)}
                  onMouseEnter={() => {
                    if (window.matchMedia("(hover: hover)").matches) {
                      onSelectId(svc.id);
                    }
                  }}
                  aria-expanded={isOpenMob}
                  className={cn(
                    "srv-row-btn group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-[clamp(18px,2.4vh,26px)] text-left transition-colors duration-300",
                    isActiveDesktop
                      ? "bg-white/[0.07]"
                      : "hover:bg-white/[0.035]"
                  )}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={cn(
                        "w-7 shrink-0 text-[13px] font-medium tabular-nums transition-colors",
                        isActiveDesktop ? "text-accent-soft" : "text-white/50"
                      )}
                    >
                      {svc.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-display text-[clamp(1.2rem,2.1vw,1.75rem)] font-medium tracking-[-0.035em] text-white">
                        {svc.title}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-white/55">
                        {svc.eyebrow}
                      </span>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300",
                      isActiveDesktop
                        ? "border-accent bg-accent text-white"
                        : "border-white/18 text-white/70 group-hover:border-white/40 group-hover:text-white"
                    )}
                    aria-hidden="true"
                  >
                    <LucideIcon name={svc.icon} size={15} />
                  </span>
                </button>

                {isOpenMob ? (
                  <div className="hidden max-[960px]:block px-4 pb-6 pt-1 text-white/80">
                    <p className="mb-4 text-[14.5px] leading-[1.55] text-white/74">
                      {svc.summary}
                    </p>
                    <ul className="mb-4 grid grid-cols-1 gap-2 text-[13.5px]">
                      {svc.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-white/88"
                        >
                          <LucideIcon
                            name="check"
                            size={14}
                            className="shrink-0 text-accent-soft"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {svc.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/16 px-2.5 py-1 text-[12px] text-white/72"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/services/${svc.id}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#94a5ff] hover:text-white"
                    >
                      <span>View {svc.title} details</span>
                      <LucideIcon name="arrow-right" size={13} />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div
          ref={stageCardRef}
          className="sticky top-[96px] flex flex-col justify-between gap-7 rounded-[28px] border border-white/14 bg-white/[0.04] p-[clamp(26px,3.6vw,44px)] max-[960px]:hidden"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-6">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.06] px-3 py-1 text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                <span>{activeService.number}</span>
                <span>·</span>
                <span>{activeService.eyebrow}</span>
              </div>
              <h3 className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                {activeService.title}
              </h3>
            </div>
            <div className="shrink-0 rounded-[18px] border border-white/12 bg-white/[0.05] px-4 py-3 text-right">
              <b className="block font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium leading-none tracking-[-0.04em] text-white tabular-nums">
                {activeService.outcomeStat}
              </b>
              <span className="mt-1 block text-[11.5px] text-white/60">
                {activeService.outcomeLabel}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[16px] font-medium leading-[1.48] text-white">
              {activeService.tagline}
            </p>
            <p className="text-[15px] leading-[1.58] text-white/68">
              {activeService.summary}
            </p>
          </div>

          <div>
            <span className="mb-3 block text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/55">
              What’s included
            </span>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5">
              {activeService.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2 text-[14px] text-white/88"
                >
                  <LucideIcon
                    name="check"
                    size={15}
                    className="mt-0.5 shrink-0 text-accent-soft"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/12 pt-5">
            <span className="mb-2.5 block text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/55">
              Core stack &amp; tools
            </span>
            <div className="flex flex-wrap gap-2">
              {activeService.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/16 bg-white/[0.05] px-3 py-1 text-[12.5px] text-white/84"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
            <CtaButton
              href="/#quote"
              label={`Scope ${activeService.title.split(" ")[0]} project`}
              variant="light"
            />
            <Link
              href={`/services/${activeService.id}`}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#94a5ff] transition-colors hover:text-white"
            >
              <span>View full service page</span>
              <LucideIcon name="arrow-right" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
