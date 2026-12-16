"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AUSTRALIA_CAPABILITIES } from "@/data/australia";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";

export function AustraliaCapabilitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  const [activeNumber, setActiveNumber] = useState(
    AUSTRALIA_CAPABILITIES[0].number
  );
  const [mobOpenNumber, setMobOpenNumber] = useState<string | null>(
    AUSTRALIA_CAPABILITIES[0].number
  );

  const activeCap =
    AUSTRALIA_CAPABILITIES.find((item) => item.number === activeNumber) ??
    AUSTRALIA_CAPABILITIES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".au-cap-row", {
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
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;
    gsap.killTweensOf(stage);
    gsap.fromTo(
      stage,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeCap.number, reducedMotion]);

  const handleRowSelect = (num: string) => {
    setActiveNumber(num);
    if (window.matchMedia("(max-width: 960px)").matches) {
      setMobOpenNumber((prev) => (prev === num ? null : num));
      window.setTimeout(() => ScrollTrigger.refresh(), 240);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="sheet-light px-[5vw] py-[clamp(74px,11vh,120px)]"
    >
      <div className="mb-[clamp(28px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6 border-b border-line pb-[clamp(24px,4vh,38px)]">
        <div>
          <SectionLabel index="04" title="Our Key Capabilities" />
          <SplitHeading
            text="Seven core capabilities for Australian teams"
            className="max-w-[15ch] text-[clamp(2.2rem,5.8vw,5.4rem)]"
          />
        </div>
        <p className="max-w-[38ch] text-[15.5px] leading-[1.6] text-mute">
          From commercial strategy and MVP launches to platform modernisation
          and CleverEdge AI automation—structured around your roadmap.
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-start gap-[clamp(26px,4vw,60px)] max-[960px]:grid-cols-1">
        <div className="border-t border-line">
          {AUSTRALIA_CAPABILITIES.map((cap) => {
            const isActive = cap.number === activeCap.number;
            const isOpenMob = mobOpenNumber === cap.number;

            return (
              <div key={cap.number} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => handleRowSelect(cap.number)}
                  onMouseEnter={() => {
                    if (canHover) setActiveNumber(cap.number);
                  }}
                  aria-expanded={isOpenMob}
                  className={cn(
                    "au-cap-row group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-[clamp(18px,2.3vh,24px)] text-left transition-colors duration-250",
                    isActive ? "bg-tint-blue-soft" : "hover:bg-surface-soft"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={cn(
                        "w-7 shrink-0 text-[13px] font-medium tabular-nums transition-colors",
                        isActive ? "text-accent" : "text-mute"
                      )}
                    >
                      {cap.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-display text-[clamp(1.15rem,2vw,1.65rem)] font-medium tracking-[-0.035em] text-ink">
                        {cap.title}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-mute">
                        {cap.tag}
                      </span>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-250",
                      isActive
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-paper text-ink group-hover:border-ink"
                    )}
                    aria-hidden="true"
                  >
                    <LucideIcon name={cap.icon} size={15} />
                  </span>
                </button>

                {isOpenMob ? (
                  <div className="hidden px-4 pt-1 pb-6 max-[960px]:block">
                    <p className="mb-4 text-[14.5px] leading-[1.58] text-mute">
                      {cap.description}
                    </p>
                    <Link
                      href={cap.targetHref}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent hover:underline"
                    >
                      <span>Explore service discipline</span>
                      <LucideIcon name="arrow-right" size={13} />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div
          ref={stageRef}
          className="sticky top-[96px] flex flex-col justify-between gap-7 rounded-[28px] border border-line bg-surface-soft p-[clamp(26px,3.6vw,44px)] max-[960px]:hidden"
        >
          <div className="flex items-start justify-between gap-4 border-b border-line pb-6">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
                <span>{activeCap.number}</span>
                <span>·</span>
                <span>{activeCap.tag}</span>
              </span>
              <h3 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink">
                {activeCap.title}
              </h3>
            </div>
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-line bg-paper text-ink"
              aria-hidden="true"
            >
              <LucideIcon name={activeCap.icon} size={20} />
            </span>
          </div>

          <p className="text-[16.5px] leading-[1.6] text-ink">
            {activeCap.description}
          </p>

          <div className="grid grid-cols-2 gap-3 border-t border-line pt-5">
            <div className="rounded-[16px] border border-line bg-paper p-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#c83b07]">
                Local Strategy
              </span>
              <strong className="mt-1 block text-[14.5px] font-medium text-ink">
                Sean Martin · ANZ Hours
              </strong>
            </div>
            <div className="rounded-[16px] border border-line bg-paper p-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                Studio Delivery
              </span>
              <strong className="mt-1 block text-[14.5px] font-medium text-ink">
                75+ In-House Engineers
              </strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <CtaButton
              href="#discovery-call"
              label="Book Strategy Call"
            />
            <Link
              href={activeCap.targetHref}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink transition-colors hover:text-accent"
            >
              <span>View full service scope</span>
              <LucideIcon name="arrow-up-right" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
