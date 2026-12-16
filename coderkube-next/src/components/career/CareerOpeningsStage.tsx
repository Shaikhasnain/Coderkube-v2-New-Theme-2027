"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAREER_OPENINGS } from "@/data/career";
import type { CareerRoleCategory } from "@/types/career";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";

const ROLE_FILTERS: Array<FilterBarOption<CareerRoleCategory>> = [
  { key: "all", label: "All Roles (7)" },
  { key: "engineering", label: "Engineering (4)" },
  { key: "management", label: "Project Delivery (1)" },
  { key: "business-marketing", label: "Growth & SEO (2)" },
];

interface CareerOpeningsStageProps {
  category: CareerRoleCategory;
  onCategoryChange: (next: CareerRoleCategory) => void;
}

export function CareerOpeningsStage({
  category,
  onCategoryChange,
}: CareerOpeningsStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  const visibleRoles = useMemo(
    () =>
      CAREER_OPENINGS.filter(
        (role) => category === "all" || role.category === category
      ),
    [category]
  );

  const [selectedId, setSelectedId] = useState(CAREER_OPENINGS[0].id);
  const [mobOpenId, setMobOpenId] = useState<string | null>(
    CAREER_OPENINGS[0].id
  );

  const activeRole =
    visibleRoles.find((role) => role.id === selectedId) ??
    visibleRoles[0] ??
    CAREER_OPENINGS[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".car-role-btn", {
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
    const card = cardRef.current;
    if (!card || reducedMotion) return;
    gsap.killTweensOf(card);
    gsap.fromTo(
      card,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.36,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeRole.id, reducedMotion]);

  const handleFilterSelect = (next: CareerRoleCategory) => {
    onCategoryChange(next);
    const first = CAREER_OPENINGS.find(
      (role) => next === "all" || role.category === next
    );
    if (first) {
      setSelectedId(first.id);
      setMobOpenId(first.id);
    }
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  const handleRoleSelect = (id: string) => {
    setSelectedId(id);
    if (window.matchMedia("(max-width: 960px)").matches) {
      setMobOpenId((prev) => (prev === id ? null : id));
      window.setTimeout(() => ScrollTrigger.refresh(), 240);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="openings"
      data-nav-theme="dark"
      className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(80px,11vh,124px)+var(--sheet-r))]"
    >
      <div className="mb-[clamp(28px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-[clamp(26px,4vh,40px)]">
        <div>
          <SectionLabel
            index="02"
            title="Newest Job Listings"
            theme="dark"
          />
          <SplitHeading
            text="Open roles for builders & leaders"
            className="max-w-[14ch] text-[clamp(2.3rem,6.4vw,6.2rem)] text-white"
          />
        </div>

        <FilterBar
          options={ROLE_FILTERS}
          activeKey={category}
          onSelect={handleFilterSelect}
          ariaLabel="Filter open positions by department"
          variant="pills-dark"
        />
      </div>

      <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-start gap-[clamp(26px,4vw,60px)] max-[960px]:grid-cols-1">
        <div className="border-t border-white/12">
          {visibleRoles.map((role) => {
            const isActiveDesktop = role.id === activeRole.id;
            const isOpenMob = mobOpenId === role.id;

            return (
              <div key={role.id} className="border-b border-white/12">
                <button
                  type="button"
                  onClick={() => handleRoleSelect(role.id)}
                  onMouseEnter={() => {
                    if (window.matchMedia("(hover: hover)").matches) {
                      setSelectedId(role.id);
                    }
                  }}
                  aria-expanded={isOpenMob}
                  className={cn(
                    "car-role-btn group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-[clamp(18px,2.4vh,26px)] text-left transition-colors duration-300",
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
                      {role.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-display text-[clamp(1.2rem,2.1vw,1.72rem)] font-medium tracking-[-0.035em] text-white">
                        {role.title}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-white/55">
                        {role.department} · {role.experience}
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
                    <LucideIcon
                      name="arrow-up-right"
                      size={15}
                      className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </button>

                {isOpenMob ? (
                  <div className="hidden max-[960px]:block px-4 pb-6 pt-1 text-white/80">
                    <p className="mb-3 text-[14.5px] leading-[1.55] text-white/74">
                      {role.summary}
                    </p>
                    <ul className="mb-4 grid gap-2 text-[13.5px]">
                      {role.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-white/88"
                        >
                          <LucideIcon
                            name="check"
                            size={14}
                            className="mt-0.5 shrink-0 text-accent-soft"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {role.levels.map((lvl) => (
                        <span
                          key={lvl}
                          className="rounded-full border border-white/16 px-2.5 py-1 text-[12px] text-white/74"
                        >
                          {lvl}
                        </span>
                      ))}
                    </div>
                    <CtaButton
                      href={role.applyHref}
                      label="Apply Now"
                      variant="light"
                      compact
                      external
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div
          ref={cardRef}
          className="sticky top-[96px] flex flex-col justify-between gap-7 rounded-[28px] border border-white/14 bg-white/[0.04] p-[clamp(26px,3.6vw,44px)] max-[960px]:hidden"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-6">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.06] px-3 py-1 text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                <span>{activeRole.number}</span>
                <span>·</span>
                <span>{activeRole.department}</span>
              </div>
              <h3 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                {activeRole.title}
              </h3>
            </div>
            <div className="shrink-0 rounded-[16px] border border-white/14 bg-white/[0.05] px-3.5 py-2.5 text-right">
              <strong className="block text-[13.5px] font-medium text-white">
                {activeRole.experience}
              </strong>
              <span className="mt-0.5 block text-[12px] text-white/60">
                {activeRole.employmentType}
              </span>
            </div>
          </div>

          <p className="text-[15.5px] leading-[1.58] text-white/78">
            {activeRole.summary}
          </p>

          <div>
            <span className="mb-3 block text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/55">
              Key responsibilities
            </span>
            <ul className="grid gap-2.5">
              {activeRole.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] text-white/88"
                >
                  <LucideIcon
                    name="check"
                    size={15}
                    className="mt-0.5 shrink-0 text-accent-soft"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/12 pt-5">
            <div>
              <span className="mb-2 block text-[12px] uppercase tracking-[0.06em] text-white/55">
                Skills &amp; tools
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeRole.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/16 bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/84"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-2 block text-[12px] uppercase tracking-[0.06em] text-white/55">
                Experience levels
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeRole.levels.map((lvl) => (
                  <span
                    key={lvl}
                    className="rounded-full border border-white/16 bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/84"
                  >
                    {lvl}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
            <CtaButton
              href={activeRole.applyHref}
              label={`Apply for ${activeRole.title}`}
              variant="light"
              external
            />
            <span className="text-[13px] text-white/60">
              {activeRole.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
