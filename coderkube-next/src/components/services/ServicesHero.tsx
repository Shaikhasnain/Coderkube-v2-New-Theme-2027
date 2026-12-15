"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SERVICES_HERO_DISCIPLINES } from "@/data/services";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

interface ServicesHeroProps {
  onSelectDiscipline: (serviceId: string) => void;
}

export function ServicesHero({ onSelectDiscipline }: ServicesHeroProps) {
  const headerRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover, scrollToTarget } = useSmoothScroll();
  const [activeAp, setActiveAp] = useState(0);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".srv-hero-line", {
        y: 36,
        opacity: 0,
        stagger: 0.08,
        duration: 0.85,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".ap-item", {
        y: 26,
        opacity: 0,
        stagger: 0.06,
        duration: 0.7,
        delay: 0.12,
        clearProps: "transform,opacity",
      });
    }, header);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleApertureSelect = (idx: number, targetId: string) => {
    setActiveAp(idx);
    onSelectDiscipline(targetId);
    scrollToTarget("#capabilities", { offset: -64, duration: 1.05 });
  };

  return (
    <header
      ref={headerRef}
      id="top"
      onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
      className="co-hero relative flex min-h-[100svh] flex-col justify-between gap-[clamp(24px,3.6vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(24px,3.8vh,46px))] pb-[clamp(28px,4vh,48px)]"
    >
      <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
        <StatusMeta>
          Full-Cycle Studio · 08 Core Capabilities · Working Globally
        </StatusMeta>
        <BreadcrumbPill currentLabel="Our Services" />
      </div>

      <div className="relative z-2 my-auto flex flex-col gap-[clamp(18px,2.6vh,28px)]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionLabel
            index="01"
            title="Our Services"
            className="mb-0"
          />
          <p className="max-w-[46ch] text-[clamp(15px,1.2vw,18px)] leading-[1.52] text-mute">
            We provide tailored digital solutions and services across industries
            to drive measurable business growth and results.
          </p>
        </div>

        <h1 className="flex flex-col gap-[0.08em] font-display text-[clamp(2.6rem,7.2vw,7.2rem)] font-medium leading-[0.96] tracking-[-0.048em]">
          <span className="srv-hero-line flex flex-wrap items-center gap-[0.2em]">
            <span>Design, build</span>{" "}
            <a
              href="#capabilities"
              className="inline-flex items-center gap-[10px] rounded-full border border-accent/24 bg-tint-blue px-[0.42em] py-[0.16em] text-[clamp(15px,1.55vw,22px)] font-medium leading-[1.2] tracking-[-0.015em] text-ink transition-transform duration-350 hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              <LucideIcon name="layers" size={18} />
              <span>08 Specialized Teams</span>
            </a>
          </span>

          <span className="srv-hero-line flex flex-wrap items-center gap-[0.2em]">
            <span>&amp; scale digital</span>{" "}
            <span className="text-accent">products</span>
            <BrandCube variant="headline" />
          </span>
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <CtaButton href="/#quote" label="Start a project brief" />
            <a
              className="pill-link group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-[10px] text-[14.5px] font-medium transition-all duration-250 hover:border-ink hover:text-accent"
              href="#capabilities"
            >
              Explore all services{" "}
              <LucideIcon
                name="arrow-down"
                size={14}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
          </div>
          <span className="text-[13.5px] text-mute">
            Select a discipline below to jump directly to scope ↓
          </span>
        </div>
      </div>

      <div
        className="relative z-2 flex gap-3 border-t border-line pt-[clamp(16px,2.4vh,26px)] max-[900px]:flex-col max-[900px]:gap-[10px]"
        aria-label="Service discipline shortcuts"
      >
        {SERVICES_HERO_DISCIPLINES.map((item, idx) => {
          const on = activeAp === idx;
          return (
            <button
              key={item.index}
              type="button"
              onMouseEnter={() => {
                if (canHover) setActiveAp(idx);
              }}
              onClick={() => handleApertureSelect(idx, item.targetId)}
              className={cn(
                "ap-item flex min-h-[146px] cursor-pointer flex-col justify-between gap-[14px] overflow-hidden rounded-[20px] border p-[18px_20px] text-left max-[900px]:min-h-0 max-[900px]:p-4",
                on
                  ? "on border-accent/25 bg-[#f3f4ff] shadow-[0_18px_40px_rgba(36,56,255,0.08)]"
                  : "border-line bg-surface-soft hover:border-ink/25 hover:bg-paper"
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "text-[12.5px] font-medium tabular-nums transition-colors",
                    on ? "text-accent" : "text-mute"
                  )}
                >
                  {item.index}
                </span>
                <span
                  className={cn(
                    "grid h-[34px] w-[34px] place-items-center rounded-[10px] border transition-all duration-300",
                    on
                      ? "border-accent bg-accent text-white"
                      : "border-line bg-paper text-ink"
                  )}
                >
                  <LucideIcon name={item.icon} size={16} />
                </span>
              </div>
              <div className="grid gap-1">
                <h2 className="text-[1.05rem] font-medium tracking-[-0.02em] text-ink whitespace-nowrap">
                  {item.title}
                </h2>
                <p
                  className={cn(
                    "text-[13.5px] leading-[1.48] text-mute transition-all duration-350 max-[900px]:max-h-none max-[900px]:opacity-100",
                    on
                      ? "max-h-24 opacity-100"
                      : "max-h-0 overflow-hidden opacity-0"
                  )}
                >
                  {item.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </header>
  );
}
