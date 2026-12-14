"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AchievementMetric } from "@/types/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";

interface AchievementsGridProps {
  id: string;
  labelIndex?: string;
  labelTitle: string;
  heading: string;
  asideText: string;
  metrics: AchievementMetric[];
  formatThousands?: boolean;
  bottomSlot?: React.ReactNode;
  className?: string;
}

export function AchievementsGrid({
  id,
  labelIndex,
  labelTitle,
  heading,
  asideText,
  metrics,
  formatThousands = false,
  bottomSlot,
  className,
}: AchievementsGridProps) {
  const ledgerRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();
  const [counts, setCounts] = useState<number[]>(() =>
    metrics.map((m) => (reducedMotion ? m.value : 0))
  );

  useEffect(() => {
    const ledger = ledgerRef.current;
    if (!ledger) return;

    if (reducedMotion) {
      setCounts(metrics.map((m) => m.value));
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ledger,
        start: "top 86%",
        once: true,
        onEnter: () => {
          gsap.from(ledger.querySelectorAll(".ach-row"), {
            y: 24,
            opacity: 0,
            stagger: 0.06,
            duration: 0.65,
            clearProps: "transform,opacity",
          });

          metrics.forEach((metric, idx) => {
            const obj = { v: 0 };
            gsap.to(obj, {
              v: metric.value,
              duration: 1.15,
              delay: idx * 0.05,
              ease: "power2.out",
              onUpdate: () => {
                setCounts((prev) => {
                  const next = [...prev];
                  next[idx] = Math.round(obj.v);
                  return next;
                });
              },
            });
          });
        },
      });
    }, ledger);

    return () => ctx.revert();
  }, [metrics, reducedMotion]);

  return (
    <section
      className={cn(
        "border-t border-line px-[5vw] py-[clamp(58px,7.5vh,88px)]",
        className
      )}
      id={id}
    >
      <div className="mb-[clamp(26px,4vh,42px)] flex flex-wrap items-end justify-between gap-[30px] max-[760px]:flex-col max-[760px]:items-start">
        <div>
          <SectionLabel index={labelIndex} title={labelTitle} />
          <SplitHeading
            text={heading}
            className="max-w-[11em] text-[clamp(2.4rem,7vw,6.4rem)]"
          />
        </div>
        <div className="flex max-w-[34ch] flex-col items-start gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-soft px-3 py-[6px] text-[12.5px] font-medium text-ink">
            <i className="h-[7px] w-[7px] rounded-full bg-ember" />
            Clutch Top Developer Award · 2019
          </span>
          <p className="text-[15px] leading-[1.55] text-mute">{asideText}</p>
        </div>
      </div>

      <div
        className="ach-ledger grid grid-cols-4 border-t border-b border-line max-[980px]:grid-cols-2 max-[560px]:grid-cols-1"
        id="ach-ledger"
        ref={ledgerRef}
      >
        {metrics.map((m, idx) => {
          const val = counts[idx] ?? 0;
          const display = formatThousands ? val.toLocaleString() : String(val);
          return (
            <div
              key={m.title}
              className="ach-row group flex flex-col justify-between gap-[clamp(14px,2vh,22px)] border-r border-line p-[clamp(20px,2.4vw,30px)] transition-[background-color,opacity] duration-300 first:pl-0 hover:bg-[#fafaf8] [&:nth-child(4n)]:border-r-0 max-[980px]:border-b max-[980px]:even:border-r-0 max-[980px]:odd:pl-0 max-[560px]:border-r-0 max-[560px]:px-0"
            >
              <div className="flex items-center justify-between gap-[10px]">
                <span className="text-[13px] font-medium tabular-nums text-mute">
                  0{idx + 1}
                </span>
                <span className="rounded-full border border-line bg-surface-soft px-[10px] py-[3px] text-[11px] uppercase tracking-[0.06em] text-mute transition-all duration-300 group-hover:border-accent/25 group-hover:bg-tint-blue-soft group-hover:text-accent">
                  {m.tag}
                </span>
              </div>

              <div className="my-auto flex items-baseline gap-[2px] whitespace-nowrap font-display text-[clamp(2.5rem,4.3vw,4.1rem)] font-medium leading-[0.94] tracking-[-0.045em] tabular-nums text-ink transition-transform duration-350 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[3px]">
                <span className="ach-n">{display}</span>
                <em className="text-[0.5em] font-medium not-italic text-accent">
                  {m.suffix}
                </em>
              </div>

              <div>
                <h3 className="mb-1 text-[16.5px] font-medium tracking-[-0.015em] text-ink">
                  {m.title}
                </h3>
                <p className="text-[13.5px] leading-[1.45] text-mute">
                  {m.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {bottomSlot}
    </section>
  );
}
