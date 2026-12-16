"use client";

import { useEffect, useRef } from "react";
import type { PageRouteKey } from "@/types/site";
import { RAIL_SECTIONS } from "@/data/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const TICK_COUNT = 35;
const MAJOR_EVERY = 5;
const TICK_SPACING = 8;
const MINOR_MIN_W = 22;
const MINOR_MAX_W = 48;
const MAJOR_MIN_W = 38;
const MAJOR_MAX_W = 48;
const BASE_RADIUS = 2;
const MAX_RADIUS = 8;
const LERP = 0.12;
const VEL_SCALE = 0.3;
const VEL_DECAY = 0.92;

export function ScrollIndicator({
  route,
  heroDark = false,
}: {
  route: PageRouteKey;
  heroDark?: boolean;
}) {
  const sections = RAIL_SECTIONS[route];
  const containerRef = useRef<HTMLElement | null>(null);
  const ticksRef = useRef<Array<HTMLDivElement | null>>([]);
  const idxRef = useRef<HTMLSpanElement | null>(null);
  const lblRef = useRef<HTMLElement | null>(null);
  const heroDarkRef = useRef(heroDark);
  heroDarkRef.current = heroDark;

  const { reducedMotion, scrollToTarget } = useSmoothScroll();

  const renderInstantRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    renderInstantRef.current?.();
  }, [heroDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const tickWidths: number[] = Array.from({ length: TICK_COUNT }, (_, i) =>
      i % MAJOR_EVERY === 0 ? MAJOR_MIN_W : MINOR_MIN_W
    );

    let lastY = window.scrollY;
    let lastT = performance.now();
    let smoothVel = 0;
    let curRad = BASE_RADIUS;
    let curProg = 0;
    let scrollHideT = 0;
    let dragging = false;
    let rafOn = false;
    let rafId = 0;

    let darkZones = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]')
    );
    let sectionEls = sections.map((sec) => document.getElementById(sec.id));
    let lastMetaY = -9999;
    let lastOnDark = heroDarkRef.current;

    const getProg = () => {
      const sh = document.documentElement.scrollHeight - window.innerHeight;
      return sh > 0 ? Math.min(1, Math.max(0, window.scrollY / sh)) : 0;
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const syncMeta = (force = false) => {
      const sy = window.scrollY;
      if (!force && Math.abs(sy - lastMetaY) < 8) {
        return lastOnDark;
      }
      lastMetaY = sy;

      if (!darkZones.length) {
        darkZones = Array.from(
          document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]')
        );
      }
      if (sectionEls.every((el) => !el)) {
        sectionEls = sections.map((sec) => document.getElementById(sec.id));
      }

      const rect = container.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      let onDark = heroDarkRef.current;

      for (let i = 0; i < darkZones.length; i++) {
        const r = darkZones[i].getBoundingClientRect();
        if (r.top < midY && r.bottom > midY) {
          onDark = true;
          break;
        }
      }
      lastOnDark = onDark;
      container.classList.toggle("on-dark", onDark);

      let activeIdx = 0;
      const viewMid = window.innerHeight * 0.45;
      for (let i = 0; i < sectionEls.length; i++) {
        const el = sectionEls[i];
        if (el && el.getBoundingClientRect().top <= viewMid) {
          activeIdx = i;
        }
      }

      if (idxRef.current) {
        const nextIdxText =
          activeIdx < 9 ? `0${activeIdx + 1}` : String(activeIdx + 1);
        if (idxRef.current.textContent !== nextIdxText) {
          idxRef.current.textContent = nextIdxText;
        }
      }
      if (lblRef.current && sections[activeIdx]) {
        const nextLabel = sections[activeIdx].label;
        if (lblRef.current.textContent !== nextLabel) {
          lblRef.current.textContent = nextLabel;
        }
      }
      return onDark;
    };

    const renderFrame = (instant = false) => {
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      const vel = Math.abs(window.scrollY - lastY) / dt;
      smoothVel = smoothVel * VEL_DECAY + vel * (1 - VEL_DECAY);

      const prog = getProg();
      curProg = instant ? prog : lerp(curProg, prog, LERP);
      const activeIdx = curProg * (TICK_COUNT - 1);
      const targetRad = Math.min(
        MAX_RADIUS,
        Math.max(BASE_RADIUS, BASE_RADIUS + smoothVel * VEL_SCALE * 100 * 0.08)
      );
      curRad = instant ? BASE_RADIUS : lerp(curRad, targetRad, LERP);

      const onDark = syncMeta(instant);
      let maxDelta = 0;

      for (let i = 0; i < TICK_COUNT; i++) {
        const tick = ticksRef.current[i];
        if (!tick) continue;
        const isMajor = i % MAJOR_EVERY === 0;
        const dist = Math.abs(i - activeIdx);
        const minW = isMajor ? MAJOR_MIN_W : MINOR_MIN_W;
        const maxW = isMajor ? MAJOR_MAX_W : MINOR_MAX_W;
        let inf = 0;
        let targetW = minW;

        if (dist <= curRad) {
          inf = 1 - dist / curRad;
          inf = inf * inf * (3 - 2 * inf);
          targetW = minW + (maxW - minW) * inf;
        }

        const nextW = instant ? targetW : lerp(tickWidths[i], targetW, LERP);
        maxDelta = Math.max(maxDelta, Math.abs(nextW - tickWidths[i]));
        tickWidths[i] = nextW;
        tick.style.width = `${nextW.toFixed(1)}px`;

        if (inf > 0.72) {
          tick.style.background = onDark ? "#5cb2e1" : "#178bcc";
        } else if (inf > 0.06) {
          const alpha = (
            onDark ? 0.3 + 0.7 * inf : 0.22 + 0.78 * inf
          ).toFixed(2);
          tick.style.background = onDark
            ? `rgba(255,255,255,${alpha})`
            : `rgba(20,20,20,${alpha})`;
        } else {
          tick.style.background = onDark
            ? isMajor
              ? "rgba(255,255,255,.38)"
              : "rgba(255,255,255,.2)"
            : "";
        }
      }

      lastY = window.scrollY;
      lastT = now;

      const settled =
        Math.abs(curProg - prog) < 0.0003 &&
        smoothVel < 0.002 &&
        Math.abs(curRad - BASE_RADIUS) < 0.02 &&
        maxDelta < 0.05;

      if (!reducedMotion && !instant && !settled) {
        rafId = window.requestAnimationFrame(() => renderFrame(false));
      } else {
        rafOn = false;
      }
    };

    renderInstantRef.current = () => renderFrame(true);

    const kick = () => {
      if (reducedMotion) {
        renderFrame(true);
        return;
      }
      if (!rafOn) {
        rafOn = true;
        lastT = performance.now();
        rafId = window.requestAnimationFrame(() => renderFrame(false));
      }
    };

    const scrubToPointer = (clientY: number) => {
      const r = container.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
      const targetY =
        ratio * (document.documentElement.scrollHeight - window.innerHeight);
      scrollToTarget(targetY, { duration: 0.9 });
      kick();
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      container.setPointerCapture(e.pointerId);
      scrubToPointer(e.clientY);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (dragging) scrubToPointer(e.clientY);
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onScroll = () => {
      if (!container.classList.contains("is-scrolling")) {
        container.classList.add("is-scrolling");
      }
      window.clearTimeout(scrollHideT);
      scrollHideT = window.setTimeout(() => {
        container.classList.remove("is-scrolling");
      }, 850);
      kick();
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    renderFrame(true);

    return () => {
      window.clearTimeout(scrollHideT);
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, [sections, reducedMotion, scrollToTarget]);

  return (
    <aside
      ref={containerRef}
      id="rail"
      className="scroll-indicator fixed right-6 top-1/2 -translate-y-1/2 z-[45] flex items-center cursor-pointer select-none touch-none max-[1040px]:hidden"
      style={{ height: `${(TICK_COUNT - 1) * TICK_SPACING}px` }}
      aria-label="Section progress"
    >
      <div
        className="rail-readout pointer-events-none absolute right-[60px] top-1/2 -translate-y-1/2 translate-x-[6px] opacity-0 whitespace-nowrap flex items-center gap-2 rounded-full border border-ink/10 bg-white/92 backdrop-blur-[10px] px-3 py-[5px] text-[12px] font-medium tracking-[0.02em] text-ink shadow-[0_8px_24px_rgba(20,20,20,0.08)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)]"
        id="rail-readout"
        aria-hidden="true"
      >
        <span ref={idxRef} id="rail-idx" className="text-accent tabular-nums">
          01
        </span>
        <b ref={lblRef} id="rail-lbl" className="font-medium">
          {sections[0]?.label ?? ""}
        </b>
      </div>
      <div
        className="scroll-indicator-track flex flex-col items-end justify-between h-full"
        id="rail-track"
      >
        {Array.from({ length: TICK_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              ticksRef.current[i] = el;
            }}
            className={
              i % MAJOR_EVERY === 0 ? "scroll-tick-major" : "scroll-tick"
            }
          />
        ))}
      </div>
    </aside>
  );
}
