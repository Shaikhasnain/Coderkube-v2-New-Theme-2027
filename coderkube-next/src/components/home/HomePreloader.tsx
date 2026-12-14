"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

interface HomePreloaderProps {
  onRevealReady: () => void;
}

export function HomePreloader({ onRevealReady }: HomePreloaderProps) {
  const preRef = useRef<HTMLDivElement | null>(null);
  const cntRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLElement | null>(null);
  const [hidden, setHidden] = useState(false);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const isMobileViewport =
      typeof window !== "undefined" && window.innerWidth <= 900;
    const alreadySeen =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("ck_pre_seen") === "1";

    if (reducedMotion || alreadySeen || isMobileViewport) {
      setHidden(true);
      onRevealReady();
      return;
    }

    const pre = preRef.current;
    if (!pre) return;

    const counter = { v: 0 };
    const tl = gsap.timeline();

    tl.to(counter, {
      v: 100,
      duration: 0.42,
      ease: "power2.inOut",
      onUpdate: () => {
        if (cntRef.current) {
          cntRef.current.textContent = String(Math.round(counter.v));
        }
        if (lineRef.current) {
          lineRef.current.style.transform = `scaleX(${counter.v / 100})`;
        }
      },
    })
      .to(pre, {
        yPercent: -100,
        duration: 0.45,
        ease: "power4.inOut",
        onStart: () => {
          pre.style.pointerEvents = "none";
        },
      })
      .add(() => {
        window.sessionStorage.setItem("ck_pre_seen", "1");
        onRevealReady();
      }, "-=0.25")
      .add(() => {
        setHidden(true);
      });

    return () => {
      tl.kill();
    };
  }, [reducedMotion, onRevealReady]);

  if (hidden) return null;

  return (
    <div
      id="pre"
      ref={preRef}
      className="fixed inset-0 z-100 flex items-end justify-between bg-paper px-[4vw] pt-[4vw] pb-[clamp(44px,5vw,68px)] text-ink max-[900px]:hidden"
    >
      <b
        id="cnt"
        ref={cntRef}
        className="text-[clamp(6rem,24vw,22rem)] font-medium leading-[0.94] tracking-[-0.05em] tabular-nums"
      >
        0
      </b>
      <span className="max-w-[22ch] text-[15px] text-mute">
        10+ years of excellence in design, development &amp; digital innovation.
      </span>
      <i
        id="pre-line"
        ref={lineRef}
        aria-hidden="true"
        className="absolute right-[4vw] bottom-[clamp(18px,2.2vw,28px)] left-[4vw] z-1 h-[2px] origin-left scale-x-0 bg-accent"
      />
    </div>
  );
}
