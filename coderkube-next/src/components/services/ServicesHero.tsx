"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/RollText";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export function ServicesHero() {
  const headerRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  useEffect(() => {
    const header = headerRef.current;
    if (!header || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".srv-hero-title", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".srv-hero-aside", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        delay: 0.1,
        clearProps: "transform,opacity",
      });
    }, header);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <header
      ref={headerRef}
      id="top"
      onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
      className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,80px)]"
    >
      <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
        <StatusMeta>
          Full-Cycle Studio · 08 Core Capabilities · Working Globally
        </StatusMeta>
        <BreadcrumbPill currentLabel="Services" />
      </div>

      <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <SectionLabel index="01" title="Our Services" className="mb-3" />
          <h1 className="srv-hero-title big max-w-[14ch] text-[clamp(2.8rem,6.4vw,6.2rem)] font-medium leading-[1] tracking-[-0.048em]">
            Services
            <BrandCube variant="headline" />
          </h1>
        </div>
        <div className="srv-hero-aside flex max-w-[38ch] flex-col items-start gap-4">
          <p className="text-[16px] leading-[1.55] text-mute">
            Strategy, UI/UX craft, full-stack engineering, and growth systems
            under one roof—tailored to drive measurable results.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <CtaButton href="/#quote" label="Start a project" />
            <Link
              href="/hire-developers"
              className="pill-interactive group inline-flex h-[46px] items-center gap-2 rounded-full border border-line bg-paper px-5 text-[14.5px] font-medium text-ink hover:border-ink hover:text-accent"
            >
              <RollText label="Hire developers" />
              <LucideIcon
                name="arrow-right"
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
