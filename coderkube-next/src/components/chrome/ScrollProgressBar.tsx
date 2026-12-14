"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.transform = "scaleX(0)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(el, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          scrub: 0.3,
          start: 0,
          end: "max",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      id="bar"
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 h-[3px] w-full bg-accent origin-left scale-x-0 z-[95] pointer-events-none"
    />
  );
}
