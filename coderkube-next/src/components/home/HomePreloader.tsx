"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { BrandCube } from "@/components/ui/BrandCube";

interface HomePreloaderProps {
  onRevealReady: () => void;
}

type CkWindow = Window & {
  __ckSpaNav?: boolean;
};

const HOME_LOADER_SESSION_KEY = "ck_home_loader_done";

export function HomePreloader({ onRevealReady }: HomePreloaderProps) {
  const preRef = useRef<HTMLDivElement | null>(null);
  const cntRef = useRef<HTMLSpanElement | null>(null);
  const lineRef = useRef<HTMLElement | null>(null);
  const onRevealRef = useRef(onRevealReady);
  onRevealRef.current = onRevealReady;

  const { reducedMotion, lockScroll } = useSmoothScroll();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const isHomeRoute = window.location.pathname === "/";
    const isMobileViewport = window.innerWidth <= 900;
    const cameFromSpaNav = Boolean((window as CkWindow).__ckSpaNav);
    const alreadyDoneInSession =
      window.sessionStorage.getItem(HOME_LOADER_SESSION_KEY) === "1";

    // Skip 0–100% loader when navigating internally or after completing once in the session
    if (!isHomeRoute || cameFromSpaNav || alreadyDoneInSession) {
      setHidden(true);
      if (cameFromSpaNav) {
        let revealed = false;
        const fireReveal = () => {
          if (revealed) return;
          revealed = true;
          onRevealRef.current();
        };
        window.addEventListener("ck:shutter-peel", fireReveal, { once: true });
        const fallback = window.setTimeout(fireReveal, 160);
        return () => {
          window.removeEventListener("ck:shutter-peel", fireReveal);
          window.clearTimeout(fallback);
        };
      }
      onRevealRef.current();
      return;
    }

    if (reducedMotion || isMobileViewport) {
      window.sessionStorage.setItem(HOME_LOADER_SESSION_KEY, "1");
      setHidden(true);
      onRevealRef.current();
      return;
    }

    const pre = preRef.current;
    if (!pre) return;

    lockScroll(true);

    const counter = { v: 0 };
    const tl = gsap.timeline();

    // Wait for full 0 -> 100% digit completion on initial Home landing before revealing hero
    tl.to(counter, {
      v: 100,
      duration: 0.95,
      ease: "power2.inOut",
      onUpdate: () => {
        const val = Math.round(counter.v);
        if (cntRef.current) {
          cntRef.current.textContent = String(val);
        }
        if (lineRef.current) {
          lineRef.current.style.transform = `scaleX(${counter.v / 100})`;
        }
      },
      onComplete: () => {
        if (cntRef.current) cntRef.current.textContent = "100";
        if (lineRef.current) lineRef.current.style.transform = "scaleX(1)";
        window.sessionStorage.setItem(HOME_LOADER_SESSION_KEY, "1");
      },
    })
      .to({}, { duration: 0.12 })
      .to(pre, {
        yPercent: -100,
        duration: 0.48,
        ease: "power4.inOut",
        onStart: () => {
          pre.style.pointerEvents = "none";
          lockScroll(false);
          onRevealRef.current();
        },
        onComplete: () => {
          setHidden(true);
        },
      });

    return () => {
      tl.kill();
      lockScroll(false);
    };
  }, [reducedMotion, lockScroll]);

  if (hidden) return null;

  return (
    <div
      id="pre"
      ref={preRef}
      className="fixed inset-0 z-100 flex items-end justify-between bg-paper px-[4vw] pt-[4vw] pb-[clamp(44px,5vw,68px)] text-ink max-[900px]:hidden"
    >
      <div className="flex items-baseline">
        <b className="text-[clamp(6rem,24vw,22rem)] font-medium leading-[0.94] tracking-[-0.05em] tabular-nums">
          <span id="cnt" ref={cntRef}>
            0
          </span>
          <span className="ml-[0.04em] text-[0.34em] font-medium text-ember align-baseline">
            %
          </span>
        </b>
      </div>

      <div className="flex flex-col items-end gap-3 text-right">
        <BrandCube className="h-6 w-6 text-ember" />
        <span className="max-w-[22ch] text-[15px] text-mute">
          10+ years of excellence in design, development &amp; digital innovation.
        </span>
      </div>

      <i
        id="pre-line"
        ref={lineRef}
        aria-hidden="true"
        className="absolute right-[4vw] bottom-[clamp(18px,2.2vw,28px)] left-[4vw] z-1 h-[2px] origin-left scale-x-0 bg-accent"
      />
    </div>
  );
}
