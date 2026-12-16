"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { APERTURE_DISCIPLINES, POSTER_CITIES } from "@/data/company";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useStudioClock } from "@/hooks/useStudioClock";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaButton } from "@/components/ui/CtaButton";
import { BrandCube } from "@/components/ui/BrandCube";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export function CompanyHero() {
  const headerRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();
  const times = useStudioClock(["Asia/Kolkata"], " IST");

  const [cityIdx, setCityIdx] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [activeAp, setActiveAp] = useState(0);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".poster-line", {
        y: 42,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".ap-item", {
        y: 24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.65,
        delay: 0.2,
        clearProps: "transform,opacity",
      });
    }, header);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    let swapTimeout = 0;
    const interval = window.setInterval(() => {
      setSwapping(true);
      swapTimeout = window.setTimeout(() => {
        setCityIdx((prev) => (prev + 1) % POSTER_CITIES.length);
        setSwapping(false);
      }, 220);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimeout);
    };
  }, [reducedMotion]);

  return (
    <header
      ref={headerRef}
      id="top"
      onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
      className="co-hero relative flex min-h-[100svh] flex-col justify-between gap-[clamp(22px,3.5vh,38px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(22px,3.6vh,42px))] pb-[clamp(26px,3.6vh,44px)]"
    >
      <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
        <StatusMeta>
          Adajan, Surat HQ ·{" "}
          <span>{times["Asia/Kolkata"] ?? "--:-- IST"}</span> · Working Globally
        </StatusMeta>
        <div className="inline-flex flex-wrap items-center gap-[6px]">
          <BreadcrumbPill currentLabel="About Us" />
        </div>
      </div>

      <div className="relative z-2 my-auto flex flex-col gap-[clamp(16px,2.4vh,26px)]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionLabel
            index="01"
            title="CoderKube Technologies"
            className="mb-0"
          />
          <p className="max-w-[44ch] text-[clamp(15px,1.2vw,18px)] leading-[1.5] text-mute">
            Headquartered in Surat, Gujarat — 75+ engineers, designers &amp;
            strategists crafting high-performing digital products since 2015.
          </p>
        </div>

        <h1
          className="flex flex-col gap-[0.08em] font-display text-[clamp(2.8rem,7.6vw,7.6rem)] font-medium leading-[0.96] tracking-[-0.048em]"
          id="poster-title"
        >
          <span className="poster-line flex flex-wrap items-center gap-[0.2em]">
            <span>We engineer</span>{" "}
            <button
              type="button"
              id="poster-craft-btn"
              onClick={() =>
                setActiveAp((prev) => (prev + 1) % APERTURE_DISCIPLINES.length)
              }
              className="poster-pill inline-flex cursor-pointer items-center gap-[10px] rounded-full border border-accent/24 bg-tint-blue px-[0.42em] py-[0.16em] text-[clamp(15px,1.55vw,22px)] font-medium leading-[1.2] tracking-[-0.015em] text-ink transition-transform duration-350 hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              <LucideIcon name="code-2" size={18} />
              <span>Web · Mobile · Cloud</span>
            </button>
          </span>

          <span className="poster-line flex flex-wrap items-center gap-[0.2em]">
            <span>digital excellence</span>{" "}
            <a
              className="poster-pill inline-flex items-center gap-[10px] rounded-full border border-accent bg-accent px-[0.42em] py-[0.16em] text-[clamp(15px,1.55vw,22px)] font-medium leading-[1.2] tracking-[-0.015em] text-white transition-transform duration-350 hover:-translate-y-0.5 hover:scale-[1.03]"
              href="#vision"
            >
              Since 2015 <LucideIcon name="arrow-down" size={18} />
            </a>
          </span>

          <span className="poster-line flex flex-wrap items-center gap-[0.2em]">
            <span>from Surat to</span>{" "}
            <span
              className={cn(
                "poster-city inline-block min-w-[5.5ch] text-accent transition-all duration-250",
                swapping && "is-swap"
              )}
              id="poster-city"
            >
              {POSTER_CITIES[cityIdx]}
            </span>
            <BrandCube variant="headline" />
          </span>
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <CtaButton href="/#quote" label="Start a project with us" />
            <a
              className="pill-link group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-[10px] text-[14.5px] font-medium transition-all duration-250 hover:border-ink hover:text-accent"
              href="#vision"
            >
              Explore Vision &amp; Mission{" "}
              <LucideIcon
                name="arrow-down"
                size={14}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
          </div>
          <span className="text-[13.5px] text-mute">
            Hover or tap any craft aperture below ↓
          </span>
        </div>
      </div>

      <div
        className="relative z-2 flex gap-3 border-t border-line pt-[clamp(16px,2.4vh,26px)] max-[900px]:flex-col max-[900px]:gap-[10px]"
        id="ap-strip"
        aria-label="Core studio disciplines"
      >
        {APERTURE_DISCIPLINES.map((item, idx) => {
          const on = activeAp === idx;
          return (
            <button
              key={item.index}
              type="button"
              onClick={() => setActiveAp(idx)}
              onMouseEnter={() => {
                if (canHover) setActiveAp(idx);
              }}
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
                    on ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0"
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
