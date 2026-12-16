"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { CareerRoleCategory } from "@/types/career";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useStudioClock } from "@/hooks/useStudioClock";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

const CAREER_TIMEZONES = ["Asia/Kolkata"];

const HERO_TRACKS: Array<{
  index: string;
  category: CareerRoleCategory;
  icon: "code-2" | "layers" | "trending-up" | "clock";
  title: string;
  detail: string;
}> = [
  {
    index: "01",
    category: "engineering",
    icon: "code-2",
    title: "Engineering Roles",
    detail:
      "Laravel, WordPress, Shopify App & Xamarin engineers shipping scalable web and mobile platforms.",
  },
  {
    index: "02",
    category: "management",
    icon: "layers",
    title: "Project Delivery",
    detail:
      "Agile Project Coordinators & Sprint Leads guiding international teams cleanly to launch.",
  },
  {
    index: "03",
    category: "business-marketing",
    icon: "trending-up",
    title: "SEO & Growth",
    detail:
      "Senior SEO strategists and IT Business Development Managers expanding global partnerships.",
  },
  {
    index: "04",
    category: "all",
    icon: "clock",
    title: "5-Day Studio Culture",
    detail:
      "Monday–Friday focus at Adajan HQ, Surat with performance awards, outings & mentorship.",
  },
];

interface CareerHeroProps {
  onSelectTrack: (category: CareerRoleCategory) => void;
}

export function CareerHero({ onSelectTrack }: CareerHeroProps) {
  const headerRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, canHover, scrollToTarget } = useSmoothScroll();
  const times = useStudioClock(CAREER_TIMEZONES, " IST");
  const [activeTrack, setActiveTrack] = useState(0);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".car-hero-line", {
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

  const handleTrackPick = (idx: number, category: CareerRoleCategory) => {
    setActiveTrack(idx);
    onSelectTrack(category);
    scrollToTarget(category === "all" ? "#culture" : "#openings", {
      offset: -64,
      duration: 1.05,
    });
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
          Hiring in Adajan, Surat ·{" "}
          <span>{times["Asia/Kolkata"] ?? "--:-- IST"}</span> · 5-Days Working
        </StatusMeta>
        <BreadcrumbPill currentLabel="Career" />
      </div>

      <div className="relative z-2 my-auto flex flex-col gap-[clamp(18px,2.6vh,28px)]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionLabel
            index="01"
            title="Careers at CoderKube"
            className="mb-0"
          />
          <p className="max-w-[46ch] text-[clamp(15px,1.2vw,18px)] leading-[1.52] text-mute">
            Join 75+ engineers, designers, strategists &amp; project leads
            building enduring digital products for ambitious brands worldwide.
          </p>
        </div>

        <h1 className="flex flex-col gap-[0.08em] font-display text-[clamp(2.6rem,7.2vw,7.2rem)] font-medium leading-[0.96] tracking-[-0.048em]">
          <span className="car-hero-line flex flex-wrap items-center gap-[0.2em]">
            <span>Craft products</span>{" "}
            <a
              href="#openings"
              className="inline-flex items-center gap-[10px] rounded-full border border-accent/24 bg-tint-blue px-[0.42em] py-[0.16em] text-[clamp(15px,1.55vw,22px)] font-medium leading-[1.2] tracking-[-0.015em] text-ink transition-transform duration-350 hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              <LucideIcon name="briefcase" size={18} />
              <span>07 Open Positions</span>
            </a>
          </span>

          <span className="car-hero-line flex flex-wrap items-center gap-[0.2em]">
            <span>&amp; grow with</span>{" "}
            <span className="text-accent">CoderKube</span>
            <BrandCube variant="headline" />
          </span>
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <CtaButton href="#openings" label="Browse open positions" />
            <a
              className="pill-link group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-[10px] text-[14.5px] font-medium transition-all duration-250 hover:border-ink hover:text-accent"
              href="#culture"
            >
              What lets us thrive{" "}
              <LucideIcon
                name="arrow-down"
                size={14}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
          </div>
          <span className="text-[13.5px] text-mute">
            Explore teams &amp; perks below ↓
          </span>
        </div>
      </div>

      <div
        className="relative z-2 flex gap-3 border-t border-line pt-[clamp(16px,2.4vh,26px)] max-[900px]:flex-col max-[900px]:gap-[10px]"
        aria-label="Career tracks"
      >
        {HERO_TRACKS.map((item, idx) => {
          const on = activeTrack === idx;
          return (
            <button
              key={item.index}
              type="button"
              onMouseEnter={() => {
                if (canHover) setActiveTrack(idx);
              }}
              onClick={() => handleTrackPick(idx, item.category)}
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
