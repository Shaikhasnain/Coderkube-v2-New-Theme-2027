"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { BrandCube } from "@/components/ui/BrandCube";

const INTERACTIVE_SELECTOR =
  'a, button, summary, [role="button"], input, select, textarea, label[for]';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!finePointer) return;

    const el = cursorRef.current;
    const badge = badgeRef.current;
    if (!el || !badge) return;

    gsap.set(el, {
      x: -100,
      y: -100,
      opacity: 0,
      xPercent: 0,
      yPercent: 0,
    });

    const moveX = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    let isVisible = false;
    let isHoveringInteractive = false;
    let isPressed = false;
    let lastX = 0;

    const syncScale = () => {
      const targetScale = isPressed ? 0.78 : isHoveringInteractive ? 1.28 : 1;
      gsap.to(badge, {
        scale: targetScale,
        rotate: isHoveringInteractive ? 12 : 0,
        duration: 0.24,
        ease: "power3.out",
        overwrite: "auto",
      });
      badge.classList.toggle("is-active", isHoveringInteractive);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;

      const x = e.clientX + 16;
      const y = e.clientY + 18;

      if (!isVisible) {
        isVisible = true;
        gsap.set(el, { x, y });
        gsap.to(el, { opacity: 1, duration: 0.18, ease: "power2.out" });
      } else {
        moveX(x);
        moveY(y);
      }

      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(dx) > 1.5 && !isHoveringInteractive) {
        const tilt = Math.max(-16, Math.min(16, dx * 0.45));
        gsap.to(badge, {
          rotate: tilt,
          duration: 0.28,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      const target = e.target as Element | null;
      const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (interactive !== isHoveringInteractive) {
        isHoveringInteractive = interactive;
        syncScale();
      }
    };

    const onPointerDown = () => {
      isPressed = true;
      syncScale();
    };

    const onPointerUp = () => {
      isPressed = false;
      syncScale();
    };

    const onMouseLeave = () => {
      isVisible = false;
      gsap.to(el, { opacity: 0, duration: 0.16, ease: "power2.out" });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      gsap.killTweensOf([el, badge]);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      id="ck-cursor"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[99] max-[900px]:hidden will-change-transform opacity-0"
    >
      <div
        ref={badgeRef}
        className="grid h-[18px] w-[18px] place-items-center [--cube-top:#231E56] [--cube-side:#178BCC] drop-shadow-[0_2px_6px_rgba(23,139,204,0.28)] transition-[filter,transform] duration-200 [&.is-active]:[--cube-top:#5CB2E1] [&.is-active]:[--cube-side:#178BCC] [&.is-active]:drop-shadow-[0_3px_10px_rgba(23,139,204,0.42)]"
      >
        <BrandCube className="h-[16px] w-[16px]" />
      </div>
    </div>
  );
}
