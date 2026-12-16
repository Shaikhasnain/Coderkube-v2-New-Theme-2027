"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";

export interface MarqueeWord {
  text: string;
  filled?: boolean;
}

interface MarqueeProps {
  items: MarqueeWord[] | string[];
  speedDirection?: 1 | -1;
  variant?: "default" | "small" | "dark";
  className?: string;
}

export function Marquee({
  items,
  speedDirection = -1,
  variant = "default",
  className,
}: MarqueeProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || reducedMotion) return;

    const tween = gsap.to(track, {
      xPercent: speedDirection < 0 ? -50 : 0,
      startAt: { xPercent: speedDirection < 0 ? 0 : -50 },
      duration: 30,
      ease: "none",
      repeat: -1,
    });

    const timeScaleTo = gsap.quickTo(tween, "timeScale", {
      duration: 0.25,
      ease: "power2.out",
    });
    let resetTimer: number | undefined;

    const onEnter = () => {
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
      timeScaleTo(0.12);
    };
    const onLeave = () => {
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
      timeScaleTo(1);
    };

    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);

    const st = ScrollTrigger.create({
      trigger: wrap,
      onUpdate: (self) => {
        if (!wrap.matches(":hover")) {
          timeScaleTo(1 + Math.min(6, Math.abs(self.getVelocity()) / 300));
          if (resetTimer !== undefined) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            if (!wrap.matches(":hover")) timeScaleTo(1);
          }, 160);
        }
      },
    });

    return () => {
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
      st.kill();
      tween.kill();
    };
  }, [speedDirection, reducedMotion]);

  const normalized: MarqueeWord[] = items.map((item) =>
    typeof item === "string" ? { text: item, filled: false } : item
  );

  const wrapperCls = cn(
    "mq overflow-hidden whitespace-nowrap select-none",
    variant === "default" && "border-y border-line bg-paper py-[22px]",
    variant === "small" && "sm border-0 bg-transparent py-[22px]",
    variant === "dark" &&
      "mq-dark relative z-[2] -mt-[2px] border-0 bg-ink pt-[24px] pb-[calc(24px+var(--sheet-r))]",
    className
  );

  const renderSet = (dupKey: string) =>
    normalized.map((word, idx) => {
      const spanCls =
        variant === "small"
          ? "text-[clamp(1.3rem,2.6vw,2.2rem)] font-medium tracking-[-0.03em] text-mute transition-colors hover:text-ink"
          : cn(
              "text-[clamp(2rem,5vw,4.4rem)] font-medium tracking-[-0.045em]",
              variant === "dark"
                ? word.filled
                  ? "text-white"
                  : "text-white/42"
                : word.filled
                  ? "text-ink"
                  : "text-[#8e8e88]"
            );

      return (
        <span
          key={`${dupKey}-${idx}`}
          className={cn(word.filled && "f", spanCls)}
          aria-hidden={dupKey === "dup" ? "true" : undefined}
        >
          {word.text}
        </span>
      );
    });

  return (
    <div
      ref={wrapRef}
      className={wrapperCls}
      data-sp={speedDirection}
      data-nav-theme={variant === "dark" ? "dark" : undefined}
    >
      <div
        ref={trackRef}
        className="inline-flex gap-[56px] pr-[56px] will-change-transform"
      >
        {renderSet("orig")}
        {renderSet("dup")}
      </div>
    </div>
  );
}
