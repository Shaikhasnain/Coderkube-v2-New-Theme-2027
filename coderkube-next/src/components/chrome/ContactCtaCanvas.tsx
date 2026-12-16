"use client";

import { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { CtaButton } from "@/components/ui/CtaButton";

export function ContactCtaCanvas() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let lastW = 0;
    let lastH = 0;
    let pts: Array<{ hx: number; hy: number; x: number; y: number }> = [];
    const mouse = { x: -999, y: -999 };
    let active = false;
    let rafId = 0;

    const drawOnce = () => {
      ctx.clearRect(0, 0, W, H);
      const radius = 180 * dpr;
      let moving = false;
      for (const p of pts) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy) || 1;
        let tx = p.hx;
        let ty = p.hy;
        let r = 1.6 * dpr;
        const hot = !reducedMotion && dist < radius;
        if (hot) {
          const factor = 1 - dist / radius;
          tx += (dx / dist) * factor * 70 * dpr;
          ty += (dy / dist) * factor * 70 * dpr;
          r += factor * 4 * dpr;
        }
        p.x += (tx - p.x) * 0.12;
        p.y += (ty - p.y) * 0.12;
        if (Math.abs(tx - p.x) > 0.08 || Math.abs(ty - p.y) > 0.08) {
          moving = true;
        }
        ctx.fillStyle = hot ? "#5cb2e1" : "rgba(245,245,244,.25)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      return moving;
    };

    const build = () => {
      const rect = section.getBoundingClientRect();
      const nw = Math.round(rect.width * dpr);
      const nh = Math.round(rect.height * dpr);
      if (nw === lastW && nh === lastH) return;
      lastW = W = canvas.width = nw;
      lastH = H = canvas.height = nh;
      pts = [];
      const gap = 38 * dpr;
      for (let i = gap / 2; i < W; i += gap) {
        for (let j = gap / 2; j < H; j += gap) {
          pts.push({ hx: i, hy: j, x: i, y: j });
        }
      }
      drawOnce();
    };

    const wakeLoop = () => {
      if (active && !reducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      if (!active || reducedMotion) {
        rafId = 0;
        return;
      }
      const moving = drawOnce();
      if (!moving && mouse.x < 0) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    build();
    window.addEventListener("resize", build, { passive: true });

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * dpr;
      mouse.y = (e.clientY - r.top) * dpr;
      wakeLoop();
    };
    const onLeave = () => {
      mouse.x = -999;
      wakeLoop();
    };

    if (canHover && !reducedMotion) {
      section.addEventListener("mousemove", onMove, { passive: true });
      section.addEventListener("mouseleave", onLeave);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? false;
        if (active && !reducedMotion) {
          wakeLoop();
        }
      },
      { threshold: 0 }
    );
    observer.observe(section);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", build);
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      observer.disconnect();
    };
  }, [reducedMotion, canHover]);

  return (
    <section
      ref={sectionRef}
      className="cta-big relative overflow-hidden rounded-t-[var(--sheet-r)] bg-ink px-[5vw] pt-[clamp(100px,16vh,160px)] pb-[calc(clamp(80px,12vh,120px)+2px)] text-center text-paper"
      id="contact"
      data-nav-theme="dark"
    >
      <canvas
        ref={canvasRef}
        id="dots"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <SplitHeading
        text="Your website is your 24/7 salesperson. Don’t just settle for an ordinary one. Go beyond with CoderKube"
        className="relative z-1 mx-auto mb-[5vh] max-w-[13em] text-[clamp(2.2rem,6.4vw,6.4rem)]"
      />
      <CtaButton
        href="/contact-us"
        label="Contact Us"
        variant="light"
        className="relative z-1 m-0"
      />
    </section>
  );
}
