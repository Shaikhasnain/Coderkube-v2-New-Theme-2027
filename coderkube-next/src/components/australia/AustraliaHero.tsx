"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { AUSTRALIA_WORKFLOW_STEPS } from "@/data/australia";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useStudioClock } from "@/hooks/useStudioClock";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaButton } from "@/components/ui/CtaButton";
import { BrandCube } from "@/components/ui/BrandCube";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

const AU_TIMEZONES = ["Australia/Sydney", "Asia/Kolkata"];

export function AustraliaHero() {
  const headerRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover, scrollToTarget } = useSmoothScroll();
  const times = useStudioClock(AU_TIMEZONES);
  const [activeAp, setActiveAp] = useState(0);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".au-hero-line", {
        y: 38,
        opacity: 0,
        stagger: 0.085,
        duration: 0.88,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".ap-item", {
        y: 26,
        opacity: 0,
        stagger: 0.06,
        duration: 0.7,
        delay: 0.16,
        clearProps: "transform,opacity",
      });
    }, header);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleStepSelect = (idx: number) => {
    setActiveAp(idx);
    scrollToTarget("#workflow", { offset: -64, duration: 1.05 });
  };

  return (
    <header
      ref={headerRef}
      id="top"
      onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
      className="co-hero relative flex min-h-[100svh] flex-col justify-between gap-[clamp(22px,3.5vh,38px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(22px,3.6vh,42px))] pb-[clamp(26px,3.8vh,46px)]"
    >
      <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
        <StatusMeta>
          Sydney · {times["Australia/Sydney"] ?? "--:--"} AEDT · Surat HQ ·{" "}
          {times["Asia/Kolkata"] ?? "--:--"} IST
        </StatusMeta>
        <BreadcrumbPill currentLabel="CoderKube in Australia" />
      </div>

      <div className="relative z-2 my-auto flex flex-col gap-[clamp(16px,2.4vh,28px)]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionLabel
            index="01"
            title="Australia Executive Partner"
            className="mb-0"
          />
          <p className="max-w-[46ch] text-[clamp(15px,1.2vw,18px)] leading-[1.52] text-mute">
            Local Australian advisory with Sean Martin paired with CoderKube’s
            75+ full-time engineers—built for SaaS strategy, AI automation, and
            scalable delivery.
          </p>
        </div>

        <h1 className="flex flex-col gap-[0.08em] font-display text-[clamp(2.6rem,7.2vw,7.2rem)] font-medium leading-[0.96] tracking-[-0.048em]">
          <span className="au-hero-line flex flex-wrap items-center gap-[0.2em]">
            <span>Partner with</span>{" "}
            <a
              href="#advisor"
              className="poster-pill pill-interactive inline-flex items-center gap-[10px] rounded-full border border-accent/24 bg-tint-blue py-[0.12em] pr-[0.44em] pl-[0.16em] text-[clamp(15px,1.55vw,22px)] font-medium leading-[1.2] tracking-[-0.015em] text-ink hover:border-accent/55 hover:shadow-[0_10px_24px_rgba(23,139,204,0.14)]"
            >
              <span className="h-[1.6em] w-[1.6em] shrink-0 overflow-hidden rounded-full border border-accent/25 bg-paper">
                <Image
                  src="/images/sean-martin.png"
                  alt="Sean Martin"
                  width={785}
                  height={614}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <span>Sean Martin · Advisor</span>
            </a>
          </span>

          <span className="au-hero-line flex flex-wrap items-center gap-[0.2em]">
            <span>&amp; build across</span>{" "}
            <span className="inline-flex items-baseline whitespace-nowrap">
              <span className="text-accent">Australia</span>
              <BrandCube variant="headline" />
            </span>
          </span>
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <CtaButton
              href="#discovery-call"
              label="Book Your Project Discovery Call"
            />
            <a
              className="pill-link group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-[10px] text-[14.5px] font-medium transition-all duration-250 hover:border-ink hover:text-accent"
              href="#advisor"
            >
              <span>Meet Sean Martin</span>
              <LucideIcon
                name="arrow-down"
                size={14}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
          </div>
          <span className="text-[13.5px] text-mute">
            MASEDigital · CleverEdge × CoderKube Technologies ↓
          </span>
        </div>
      </div>

      <div
        className="relative z-2 flex gap-3 border-t border-line pt-[clamp(16px,2.4vh,26px)] max-[900px]:flex-col max-[900px]:gap-[10px]"
        aria-label="Australia delivery steps"
      >
        {AUSTRALIA_WORKFLOW_STEPS.map((item, idx) => {
          const on = activeAp === idx;
          return (
            <button
              key={item.number}
              type="button"
              onMouseEnter={() => {
                if (canHover) setActiveAp(idx);
              }}
              onClick={() => handleStepSelect(idx)}
              className={cn(
                "ap-item flex min-h-[146px] cursor-pointer flex-col justify-between gap-[14px] overflow-hidden rounded-[20px] border p-[18px_20px] text-left max-[900px]:min-h-0 max-[900px]:p-4",
                on
                  ? "on border-accent/25 bg-[#eff8fd] shadow-[0_18px_40px_rgba(23,139,204,0.09)]"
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
                  {item.number}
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
                    on ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                  )}
                >
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </header>
  );
}
