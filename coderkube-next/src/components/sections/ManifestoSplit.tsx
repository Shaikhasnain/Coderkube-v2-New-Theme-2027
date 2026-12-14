"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

interface ManifestoSplitProps {
  text: string;
  highlights: Set<string>;
  stripPunctuation?: boolean;
  start?: string;
  end?: string;
  highlightTriggerStart?: string;
  staggerStep?: number;
  highlightDelayMs?: number;
  className?: string;
}

export function ManifestoSplit({
  text,
  highlights,
  stripPunctuation = false,
  start = "top 82%",
  end = "bottom 55%",
  highlightTriggerStart = "top 56%",
  staggerStep = 0.1,
  highlightDelayMs = 75,
  className = "font-medium tracking-[-0.04em] leading-[1.08]",
}: ManifestoSplitProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const { reducedMotion } = useSmoothScroll();
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const wordEls = el.querySelectorAll<HTMLElement>(".w");
    const hiEls = el.querySelectorAll<HTMLElement>(".w-hi");

    if (reducedMotion) {
      gsap.set(wordEls, { opacity: 1 });
      hiEls.forEach((w) => w.classList.add("lit"));
      return;
    }

    const timers: number[] = [];
    const ctx = gsap.context(() => {
      gsap.to(wordEls, {
        opacity: 1,
        stagger: staggerStep,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: true,
        },
      });

      ScrollTrigger.create({
        trigger: el,
        start: highlightTriggerStart,
        once: true,
        onEnter: () => {
          hiEls.forEach((w, idx) => {
            const t = window.setTimeout(
              () => w.classList.add("lit"),
              idx * highlightDelayMs
            );
            timers.push(t);
          });
        },
      });
    }, el);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      ctx.revert();
    };
  }, [
    reducedMotion,
    start,
    end,
    highlightTriggerStart,
    staggerStep,
    highlightDelayMs,
  ]);

  return (
    <h2 id="split" ref={headingRef} className={className}>
      {words.map((word, idx) => {
        const clean = stripPunctuation
          ? word.toLowerCase().replace(/[^a-z0-9-]/g, "")
          : word.toLowerCase();
        const isHi = highlights.has(clean);
        return (
          <span key={`${word}-${idx}`}>
            {idx > 0 ? " " : ""}
            <span className={isHi ? "w w-hi opacity-[0.55]" : "w opacity-[0.55]"}>
              {word}
            </span>
          </span>
        );
      })}
    </h2>
  );
}
