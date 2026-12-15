"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export function WorkIntroHeader() {
  const headerRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  useEffect(() => {
    const header = headerRef.current;
    if (!header || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".work-intro-grid h1", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".work-intro-aside", {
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
      className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,42px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,84px)]"
    >
      <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
        <StatusMeta>
          Selected work · 500+ builds shipped globally since 2015
        </StatusMeta>
        <BreadcrumbPill currentLabel="Our Work" />
      </div>

      <div className="work-intro-grid relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <SectionLabel index="01" title="Selected Work" className="mb-3" />
          <h1 className="big max-w-[14ch] text-[clamp(2.4rem,5.4vw,5.1rem)] font-medium leading-[1.01] tracking-[-0.045em]">
            A few things we’ve put into the world
            <BrandCube variant="headline" />
          </h1>
        </div>
        <div className="work-intro-aside flex max-w-[36ch] flex-col items-start gap-4">
          <p className="text-[16px] leading-[1.55] text-mute">
            Digital products, custom storefronts, and mobile apps engineered from
            early wireframes to scale.
          </p>
          <CtaButton href="/#quote" label="Start a project" />
        </div>
      </div>
    </header>
  );
}
