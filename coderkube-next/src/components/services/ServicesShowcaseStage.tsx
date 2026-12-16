"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SERVICE_OFFERINGS } from "@/data/services";
import type { ServiceDomainCategory } from "@/types/services";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";
import { HeroExpertiseSvg } from "@/components/sections/ArtworkSVGs";

const DOMAIN_OPTIONS: Array<FilterBarOption<ServiceDomainCategory>> = [
  { key: "all", label: "All Services (8)" },
  { key: "engineering", label: "Engineering & QA" },
  { key: "design-mobile", label: "Design & Mobile" },
  { key: "growth-ops", label: "Growth & Support" },
];

const ARTWORK_MAP: Record<string, "web" | "design" | "mobile" | "commerce"> = {
  "web-development": "web",
  "web-designing": "design",
  "mobile-apps": "mobile",
  "digital-marketing": "commerce",
  "business-department": "web",
  "project-management": "design",
  "quality-assurance": "mobile",
  "support-maintenance": "commerce",
};

const TINT_MAP: Record<string, string> = {
  "web-development": "bg-tint-blue",
  "web-designing": "bg-tint-peach",
  "mobile-apps": "bg-tint-blue-soft",
  "digital-marketing": "bg-tint-sage",
  "business-department": "bg-surface-warm",
  "project-management": "bg-tint-blue",
  "quality-assurance": "bg-tint-peach",
  "support-maintenance": "bg-tint-sage",
};

interface ServicesShowcaseStageProps {
  selectedId: string;
  onSelectId: (id: string) => void;
}

export function ServicesShowcaseStage({
  selectedId,
  onSelectId,
}: ServicesShowcaseStageProps) {
  const [domain, setDomain] = useState<ServiceDomainCategory>("all");
  const [focusCapByService, setFocusCapByService] = useState<
    Record<string, number>
  >({});

  const visibleServices = useMemo(
    () =>
      SERVICE_OFFERINGS.filter(
        (item) => domain === "all" || item.category === domain
      ),
    [domain]
  );

  return (
    <section
      id="capabilities"
      data-nav-theme="dark"
      className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(80px,11vh,124px)+var(--sheet-r))]"
    >
      <div className="mb-[clamp(30px,5vh,52px)] flex flex-wrap items-end justify-between gap-6 border-b border-white/14 pb-[clamp(26px,4vh,40px)]">
        <div>
          <SectionLabel
            index="02"
            title="Core Capabilities"
            theme="dark"
          />
          <SplitHeading
            text="With you from A to Z"
            className="max-w-[14ch] text-[clamp(2.3rem,6.4vw,6.2rem)] text-white"
          />
        </div>

        <FilterBar
          options={DOMAIN_OPTIONS}
          activeKey={domain}
          onSelect={(next) => {
            setDomain(next);
            const firstMatch = SERVICE_OFFERINGS.find(
              (item) => next === "all" || item.category === next
            );
            if (firstMatch) onSelectId(firstMatch.id);
          }}
          ariaLabel="Filter services by discipline"
          variant="pills-dark"
        />
      </div>

      <div className="divide-y divide-white/14">
        {visibleServices.map((svc) => {
          const isHighlighted = svc.id === selectedId;
          const focusIdx = focusCapByService[svc.id] ?? 0;
          const previewCaps = svc.capabilities.slice(0, 4);
          const highlightedCap = previewCaps[focusIdx] ?? svc.capabilities[0];

          return (
            <article
              key={svc.id}
              id={`svc-${svc.id}`}
              onMouseEnter={() => onSelectId(svc.id)}
              className={cn(
                "grid grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-center gap-[clamp(28px,5vw,72px)] py-[clamp(42px,6.2vh,76px)] first:pt-4 max-[960px]:grid-cols-1",
                isHighlighted && "scroll-mt-24"
              )}
            >
              <div className="flex flex-col gap-4">
                <Link
                  href={`/services/${svc.id}`}
                  className={cn(
                    "card-interactive group relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[22px] p-[clamp(16px,2vw,24px)] text-ink",
                    TINT_MAP[svc.id] ?? "bg-tint-blue"
                  )}
                >
                  <div className="relative z-2 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-ink/12 bg-paper/92 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-ink shadow-xs">
                      {svc.number} · {svc.eyebrow}
                    </span>
                    <span className="rounded-full bg-paper/92 px-3 py-1 text-[12px] font-semibold text-accent tabular-nums shadow-xs">
                      {svc.outcomeStat} {svc.outcomeLabel}
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mx-auto my-auto flex max-h-[60%] w-[min(230px,68%)] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                  >
                    <HeroExpertiseSvg id={ARTWORK_MAP[svc.id] ?? "web"} />
                  </div>

                  <div className="relative z-2 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-ink/10 bg-paper/92 px-3.5 py-1.5 text-[12.5px] font-medium text-ink shadow-xs">
                      {highlightedCap}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper text-ink shadow-[0_8px_20px_rgba(20,20,20,0.16)] transition-all duration-300 group-hover:scale-108 group-hover:bg-accent group-hover:text-white group-hover:-rotate-45"
                    >
                      <LucideIcon name="arrow-right" size={16} />
                    </span>
                  </div>
                </Link>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {svc.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/16 bg-white/[0.05] px-3 py-1 text-[12px] font-medium text-white/82"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <BrandCube className="h-[18px] w-[18px] shrink-0 [--cube-top:#5CB2E1] [--cube-side:#178BCC]" />
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-soft tabular-nums">
                      Service {svc.number} · {svc.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-display text-[clamp(1.8rem,3.1vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                    {svc.title}
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.65] text-white/84">
                    {svc.summary}
                  </p>
                </div>

                <div>
                  <span className="mb-3 block text-[11.5px] font-medium uppercase tracking-[0.07em] text-white/55">
                    Key Deliverables (Select to preview)
                  </span>
                  <div className="grid grid-cols-2 gap-3 max-[580px]:grid-cols-1">
                    {previewCaps.map((cap, idx) => {
                      const isCapActive = idx === focusIdx;
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => {
                            onSelectId(svc.id);
                            setFocusCapByService((prev) => ({
                              ...prev,
                              [svc.id]: idx,
                            }));
                          }}
                          className={cn(
                            "pill-interactive flex cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left text-[14.5px] font-medium",
                            isCapActive
                              ? "border-accent-soft/75 bg-white/[0.09] text-white"
                              : "border-white/14 bg-white/[0.03] text-white/82 hover:border-white/32 hover:bg-white/[0.06] hover:text-white"
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "text-[11.5px] font-semibold tabular-nums",
                                isCapActive
                                  ? "text-accent-soft"
                                  : "text-white/50"
                              )}
                            >
                              0{idx + 1}
                            </span>
                            <span>{cap}</span>
                          </span>
                          <LucideIcon
                            name="check"
                            size={14}
                            className={cn(
                              "shrink-0 transition-opacity",
                              isCapActive
                                ? "text-accent-soft opacity-100"
                                : "text-white/40 opacity-50"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/12 pt-5">
                  <p className="max-w-[40ch] text-[14.5px] leading-[1.55] text-white/75">
                    {svc.tagline}
                  </p>
                  <CtaButton
                    href={`/services/${svc.id}`}
                    label="Explore service"
                    variant="light"
                    compact
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
