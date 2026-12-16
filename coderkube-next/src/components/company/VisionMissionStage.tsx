"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { VISION_MISSION_POLES } from "@/data/company";
import type { VisionMissionMode } from "@/types/company";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function VisionMissionStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useSmoothScroll();
  const [mode, setMode] = useState<VisionMissionMode>("vision");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".vm-pole", {
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".vm-arena", start: "top 86%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="co-vm sheet-dark relative overflow-hidden px-[5vw] pt-[clamp(78px,10.5vh,120px)] pb-[calc(clamp(78px,10.5vh,120px)+var(--sheet-r))]"
      id="vision"
      data-nav-theme="dark"
    >
      <SectionLabel index="03" title="Purpose & Direction" theme="dark" />

      <div className="mb-[clamp(26px,4vh,42px)] flex flex-wrap items-center justify-between gap-[18px]">
        <SplitHeading
          text="Two forces driving every line of code"
          className="max-w-[13ch] text-[clamp(2.2rem,5.4vw,4.8rem)] text-white"
        />

        <div
          className="inline-flex gap-[6px] rounded-full border border-white/16 bg-white/6 p-[5px]"
          role="tablist"
          aria-label="Highlight Vision or Mission"
        >
          {VISION_MISSION_POLES.map((pole, idx) => {
            const on = mode === pole.mode;
            return (
              <button
                key={pole.mode}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setMode(pole.mode)}
                className={cn(
                  "cursor-pointer rounded-full px-[18px] py-[9px] text-[14px] font-medium transition-colors duration-300",
                  on ? "bg-white text-ink" : "text-white/70 hover:text-white"
                )}
              >
                0{idx + 1} · {pole.mode === "vision" ? "Our Vision" : "Our Mission"}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="vm-arena relative grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-white/14 bg-white/14 max-[900px]:grid-cols-1"
        id="vm-arena"
      >
        {VISION_MISSION_POLES.map((pole) => {
          const on = mode === pole.mode;
          const isMission = pole.mode === "mission";
          return (
            <article
              key={pole.mode}
              data-vm-pole={pole.mode}
              tabIndex={0}
              onClick={() => setMode(pole.mode)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setMode(pole.mode);
                }
              }}
              className={cn(
                "vm-pole relative flex cursor-pointer flex-col justify-between gap-[clamp(28px,4.5vh,48px)] bg-ink p-[clamp(28px,4vw,52px)] transition-[background-color,opacity] duration-500",
                on && "on"
              )}
            >
              <div className="relative z-1 flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.05em]",
                    isMission ? "text-[#8dd0f5]" : "text-accent-soft"
                  )}
                >
                  <i className="block h-2 w-2 rounded-full bg-current" />
                  {pole.kicker}
                </span>

                <span
                  className={cn(
                    "grid h-11 w-11 place-items-center rounded-full border text-white transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                    on
                      ? isMission
                        ? "scale-108 rotate-12 border-accent-soft bg-accent-soft text-ink"
                        : "scale-108 rotate-12 border-accent bg-accent"
                      : "border-white/20"
                  )}
                  aria-hidden="true"
                >
                  <LucideIcon name={pole.icon} size={18} />
                </span>
              </div>

              <blockquote className="relative z-1 font-display text-[clamp(1.45rem,2.35vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.032em] text-white">
                {pole.quote}
              </blockquote>

              <div className="relative z-1 flex flex-wrap gap-2 border-t border-white/12 pt-5">
                {pole.signals.map((sig) => (
                  <span
                    key={sig}
                    className={cn(
                      "rounded-full border px-[11px] py-[5px] text-[12px] transition-colors duration-300",
                      on
                        ? "border-white/36 bg-white/7 text-white"
                        : "border-white/18 text-white/78"
                    )}
                  >
                    {sig}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
