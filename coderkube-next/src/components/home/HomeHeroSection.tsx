"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_EXPERTISE, HERO_SLIDES } from "@/data/home";
import { STUDIO_TIMEZONES } from "@/data/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useStudioClock } from "@/hooks/useStudioClock";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { CtaButton } from "@/components/ui/CtaButton";
import { BrandCube } from "@/components/ui/BrandCube";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { RatingBadges } from "@/components/ui/RatingBadges";
import { StatusMeta } from "@/components/ui/StatusMeta";
import {
  HeroExpertiseSvg,
  HeroMiniOrbSvg,
} from "@/components/sections/ArtworkSVGs";

interface HomeHeroSectionProps {
  readyToken: number;
}

const SCRAMBLE_GLYPHS = "01<>/{}_;#=";
const STUDIO_TIMEZONE_KEYS = STUDIO_TIMEZONES.map((t) => t.timezone);
const REST_OFFSETS = [
  { x: -7, y: 8, r: -4.5, sc: 0.93 },
  { x: 9, y: 5, r: 5.5, sc: 0.96 },
  { x: -5, y: -5, r: -3, sc: 0.985 },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeQuintIO = (t: number) =>
  t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

export function HomeHeroSection({ readyToken }: HomeHeroSectionProps) {
  const { reducedMotion, canHover, scrollToTarget } = useSmoothScroll();
  const times = useStudioClock(STUDIO_TIMEZONE_KEYS);

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const holeRef = useRef<HTMLSpanElement | null>(null);
  const frontRef = useRef<HTMLDivElement | null>(null);
  const miniRef = useRef<HTMLDivElement | null>(null);
  const fullRef = useRef<HTMLDivElement | null>(null);
  const backRefs = useRef<Array<HTMLDivElement | null>>([]);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const artRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stepBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hintRef = useRef<HTMLSpanElement | null>(null);

  const fadeLeadRef = useRef<HTMLSpanElement | null>(null);
  const fadeCodeRef = useRef<HTMLSpanElement | null>(null);
  const fadeMeetsRef = useRef<HTMLSpanElement | null>(null);
  const fadeHeadsRef = useRef<HTMLSpanElement | null>(null);
  const fadeSubRef = useRef<HTMLParagraphElement | null>(null);
  const fadeActionsRef = useRef<HTMLDivElement | null>(null);
  const fadeTopRef = useRef<HTMLDivElement | null>(null);
  const fadeBotRef = useRef<HTMLDivElement | null>(null);

  const slideElsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const prevSlideRef = useRef<number>(-1);
  const heroTlRef = useRef<gsap.core.Timeline | null>(null);
  const playIntroRef = useRef<(() => void) | null>(null);

  const runSlideTransition = useCallback(
    (nextIdx: number, immediate: boolean) => {
      const prevIdx = prevSlideRef.current;
      if (nextIdx === prevIdx && !immediate) return;
      heroTlRef.current?.kill();

      const outEl = prevIdx >= 0 ? slideElsRef.current[prevIdx] : null;
      const inEl = slideElsRef.current[nextIdx];
      if (!inEl) return;

      if (reducedMotion || immediate) {
        slideElsRef.current.forEach((s, idx) => {
          if (!s) return;
          s.style.visibility = idx === nextIdx ? "visible" : "hidden";
          gsap.set(s.querySelectorAll(".mask > span"), { yPercent: 0 });
        });
        if (fadeSubRef.current) {
          gsap.set(fadeSubRef.current, { opacity: 1, y: 0 });
        }
        prevSlideRef.current = nextIdx;
        return;
      }

      const tl = gsap.timeline();
      heroTlRef.current = tl;
      if (outEl && outEl !== inEl) {
        tl.to(outEl.querySelectorAll(".mask > span"), {
          yPercent: -110,
          duration: 0.55,
          stagger: 0.035,
          ease: "power3.in",
        }).set(outEl, { visibility: "hidden" });
      }
      tl.set(inEl, { visibility: "visible" }).fromTo(
        inEl.querySelectorAll(".mask > span"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "power4.out" },
        !outEl || outEl === inEl ? 0 : ">-.05"
      );

      if (fadeSubRef.current) {
        gsap.fromTo(
          fadeSubRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: !outEl || outEl === inEl ? 0.1 : 0.35,
            overwrite: "auto",
          }
        );
      }

      prevSlideRef.current = nextIdx;
    },
    [reducedMotion]
  );

  useEffect(() => {
    if (readyToken === 0) return;
    runSlideTransition(0, reducedMotion);
    playIntroRef.current?.();
  }, [readyToken, reducedMotion, runSlideTransition]);

  useEffect(() => {
    if (readyToken === 0) return;
    runSlideTransition(activeSlide, false);
  }, [activeSlide, readyToken, runSlideTransition]);

  useEffect(() => {
    if (readyToken === 0 || paused || reducedMotion) return;
    let timer = 0;

    const startLoop = () => {
      window.clearInterval(timer);
      if (!document.hidden) {
        timer = window.setInterval(() => {
          setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
        }, 4400);
      }
    };

    const onVisibility = () => {
      if (document.hidden) window.clearInterval(timer);
      else startLoop();
    };

    startLoop();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [readyToken, paused, reducedMotion]);

  // Bitwip-Inspired #mj-code Monospace Scramble
  useEffect(() => {
    const codeEl = fadeCodeRef.current;
    if (!codeEl || reducedMotion) return;

    const spans = Array.from(codeEl.querySelectorAll<HTMLSpanElement>(".mj-g"));
    let busy = false;
    const timers: number[] = [];

    const lockWidths = () => {
      spans.forEach((sp) => {
        sp.style.minWidth = `${(sp.getBoundingClientRect().width + 1.5).toFixed(1)}px`;
      });
    };

    document.fonts?.ready.then(lockWidths);

    const onEnter = () => {
      if (busy) return;
      busy = true;
      timers.forEach((t) => window.clearInterval(t));
      timers.length = 0;
      lockWidths();

      spans.forEach((sp, idx) => {
        const orig = sp.dataset.ch ?? sp.textContent ?? "";
        let step = 0;
        const iv = window.setInterval(() => {
          sp.classList.add("is-code", "is-curseur");
          sp.textContent =
            SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          step++;
          if (step > 5 + idx * 2) {
            window.clearInterval(iv);
            sp.textContent = orig;
            sp.classList.remove("is-code", "is-curseur");
            if (idx === spans.length - 1) busy = false;
          }
        }, 46);
        timers.push(iv);
      });
    };

    codeEl.addEventListener("pointerenter", onEnter);
    return () => {
      codeEl.removeEventListener("pointerenter", onEnter);
      timers.forEach((t) => window.clearInterval(t));
    };
  }, [reducedMotion]);

  // Continuous Hero Layered 6:3 Stack <-> Framed Showcase
  useEffect(() => {
    const hero = heroRef.current;
    const scene = sceneRef.current;
    const hole = holeRef.current;
    const front = frontRef.current;
    const mini = miniRef.current;
    const full = fullRef.current;
    if (!hero || !scene || !hole || !front) return;

    const fadeEls = [
      fadeLeadRef.current,
      fadeCodeRef.current,
      fadeMeetsRef.current,
      fadeHeadsRef.current,
      fadeSubRef.current,
      fadeActionsRef.current,
      fadeTopRef.current,
      fadeBotRef.current,
    ];

    const backsSorted = backRefs.current
      .filter((el): el is HTMLDivElement => el !== null)
      .sort((a, b) => Number(b.dataset.back) - Number(a.dataset.back));

    const introT = [
      reducedMotion ? 1 : 0,
      reducedMotion ? 1 : 0,
      reducedMotion ? 1 : 0,
      reducedMotion ? 1 : 0,
    ];

    let geom = {
      hx: 720,
      hy: 360,
      hw: 180,
      hh: 90,
      sw: 1440,
      sh: 900,
      ew: 1260,
      eh: 640,
      ecx: 720,
      ecy: 450,
      rad: 28,
    };

    let heroP = 0;
    let grab = false;
    let sx = 0;
    let sy = 0;
    let tx = 0;
    let ty = 0;
    let hx = 0;
    let hy = 0;
    let cx = 0;
    let cy = 0;
    let vx = 0;
    let vy = 0;
    let raf = 0;

    const measure = () => {
      const hr = hole.getBoundingClientRect();
      const sr = scene.getBoundingClientRect();
      const sw = sr.width || window.innerWidth;
      const sh = sr.height || window.innerHeight;
      const mob = sw <= 900;
      const padX = mob ? 16 : Math.max(52, Math.round(sw * 0.055));
      const topM = mob ? 84 : Math.max(92, Math.round(sh * 0.115));
      const botM = mob ? 26 : Math.max(36, Math.round(sh * 0.06));
      const ew = mob
        ? Math.round(sw - padX * 2)
        : Math.min(1280, Math.round(sw - padX * 2));
      const eh = Math.min(mob ? 600 : 650, Math.round(sh - topM - botM));

      geom = {
        hx: hr.left - sr.left + hr.width / 2,
        hy: hr.top - sr.top + hr.height / 2,
        hw: hr.width || 160,
        hh: hr.height || 80,
        sw,
        sh,
        ew,
        eh,
        ecx: sw / 2,
        ecy: topM + eh / 2,
        rad: mob ? 22 : clamp(Math.round(sw * 0.021), 24, 32),
      };
    };

    const render = (p = heroP) => {
      heroP = p;
      if ((p > 0.02 || window.scrollY > 40) && introT[3] < 1) {
        introT.fill(1);
      }

      if (reducedMotion) {
        backsSorted.forEach((b, idx) => {
          const o = REST_OFFSETS[idx];
          const w = geom.hw * o.sc;
          const h = geom.hh * o.sc;
          b.style.width = `${w.toFixed(1)}px`;
          b.style.height = `${h.toFixed(1)}px`;
          b.style.borderRadius = "15px";
          b.style.opacity = "1";
          b.style.transform = `translate3d(${(geom.hx + o.x - w / 2).toFixed(1)}px,${(geom.hy + o.y - h / 2).toFixed(1)}px,0) rotate(${o.r}deg)`;
        });
        front.style.width = `${geom.hw.toFixed(1)}px`;
        front.style.height = `${geom.hh.toFixed(1)}px`;
        front.style.borderRadius = "16px";
        front.style.transform = `translate3d(${(geom.hx - geom.hw / 2).toFixed(1)}px,${(geom.hy - geom.hh / 2).toFixed(1)}px,0)`;
        if (mini) mini.style.opacity = "1";
        return;
      }

      const expIn = easeQuintIO(clamp(p / 0.22, 0, 1));
      const retOut = easeQuintIO(clamp((p - 0.76) / 0.18, 0, 1));
      const e = p <= 0.76 ? expIn : 1 - retOut;

      const txtFadeIn = easeOut(clamp(p / 0.14, 0, 1));
      const txtReturn = easeOut(clamp((p - 0.84) / 0.11, 0, 1));
      const txtOp = p <= 0.76 ? 1 - txtFadeIn : txtReturn;
      fadeEls.forEach((el) => {
        if (!el) return;
        el.style.opacity = txtOp.toFixed(3);
        el.style.pointerEvents = txtOp < 0.45 ? "none" : "";
      });

      const curW = lerp(geom.hw, geom.ew, e);
      const curH = lerp(geom.hh, geom.eh, e);
      const curCX = lerp(geom.hx, geom.ecx, e);
      const curCY = lerp(geom.hy, geom.ecy, e);
      const curRad = lerp(16, geom.rad, e);

      const springMix = clamp(1 - e * 8, 0, 1);
      const frontIntro = introT[3];
      const dropY = (1 - frontIntro) * 36;
      const fW = curW * lerp(0.65, 1, frontIntro);
      const fH = curH * lerp(0.65, 1, frontIntro);
      const fx = curCX - fW / 2 + cx * springMix;
      const fy = curCY - fH / 2 + cy * springMix + dropY;
      const fRot = cx * 0.09 * springMix;

      front.style.width = `${fW.toFixed(1)}px`;
      front.style.height = `${fH.toFixed(1)}px`;
      front.style.borderRadius = `${curRad.toFixed(1)}px`;
      front.style.opacity = frontIntro.toFixed(3);
      front.style.transform = `translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0) rotate(${fRot.toFixed(2)}deg)`;
      front.style.pointerEvents = e < 0.04 || e > 0.92 ? "auto" : "none";
      front.classList.toggle("is-expanded", e > 0.85);

      backsSorted.forEach((b, idx) => {
        const it = introT[idx];
        const o = REST_OFFSETS[idx];
        const fan = 1 - e;
        const expScale = 1 - (3 - idx) * 0.018;
        const expY = (3 - idx) * 7;
        const bw = curW * lerp(o.sc, expScale, e) * lerp(0.65, 1, it);
        const bh = curH * lerp(o.sc, expScale, e) * lerp(0.65, 1, it);
        const bx =
          curCX + o.x * fan + cx * (0.45 + idx * 0.18) * springMix - bw / 2;
        const by =
          curCY +
          lerp(o.y, expY, e) +
          cy * (0.45 + idx * 0.18) * springMix +
          (1 - it) * 36 -
          bh / 2;
        const br = o.r * fan + cx * 0.06 * springMix;

        b.style.width = `${bw.toFixed(1)}px`;
        b.style.height = `${bh.toFixed(1)}px`;
        b.style.borderRadius = `${Math.max(12, curRad - 2).toFixed(1)}px`;
        b.style.opacity = (it * lerp(1, 0.58 - idx * 0.1, e)).toFixed(3);
        b.style.transform = `translate3d(${bx.toFixed(1)}px,${by.toFixed(1)}px,0) rotate(${br.toFixed(2)}deg)`;
      });

      const miniOp = 1 - easeOut(clamp((e - 0.1) / 0.28, 0, 1));
      const fullOp = easeOut(clamp((e - 0.62) / 0.34, 0, 1));
      if (mini) mini.style.opacity = miniOp.toFixed(3);
      if (full) {
        full.style.opacity = fullOp.toFixed(3);
        full.classList.toggle("is-active", fullOp > 0.5);
        full.setAttribute("aria-hidden", fullOp > 0.5 ? "false" : "true");
      }

      const sliderP = clamp((p - 0.23) / 0.51, 0, 1);
      const seg = sliderP * (HERO_EXPERTISE.length - 1);
      const activeIdx = Math.min(HERO_EXPERTISE.length - 1, Math.floor(seg + 0.42));

      slotRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = Math.abs(seg - i);
        const op = d >= 0.7 ? 0 : easeOut(1 - d / 0.7);
        el.style.opacity = op.toFixed(3);
        el.classList.toggle("on", i === activeIdx);
      });

      artRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = Math.abs(seg - i);
        const op = d >= 0.7 ? 0 : easeOut(1 - d / 0.7);
        el.style.opacity = op.toFixed(3);
      });

      stepBtnRefs.current.forEach((btn, i) => {
        if (!btn) return;
        btn.classList.toggle("done", i < activeIdx);
        btn.classList.toggle("on", i === activeIdx);
      });

      if (hintRef.current) {
        hintRef.current.textContent = `0${activeIdx + 1} / 0${HERO_EXPERTISE.length} · ${HERO_EXPERTISE[activeIdx].label}`;
      }
    };

    const stepSpring = () => {
      const k = 0.14;
      const d = 0.76;
      const active = heroP < 0.04 || heroP > 0.94;
      const gx = active ? (grab ? tx : hx) : 0;
      const gy = active ? (grab ? ty : hy) : 0;
      vx = (vx + (gx - cx) * k) * d;
      vy = (vy + (gy - cy) * k) * d;
      cx += vx;
      cy += vy;
      render(heroP);
      if (
        (active && grab) ||
        Math.abs(cx - gx) > 0.2 ||
        Math.abs(cy - gy) > 0.2 ||
        Math.hypot(vx, vy) > 0.15
      ) {
        raf = window.requestAnimationFrame(stepSpring);
      } else {
        raf = 0;
        cx = gx;
        cy = gy;
        render(heroP);
      }
    };

    const onDown = (e: PointerEvent) => {
      if (heroP > 0.04 && heroP < 0.94) return;
      grab = true;
      front.classList.add("is-grab");
      front.setPointerCapture(e.pointerId);
      sx = e.clientX - tx;
      sy = e.clientY - ty;
      if (!raf) raf = window.requestAnimationFrame(stepSpring);
    };
    const onMove = (e: PointerEvent) => {
      if (heroP > 0.04 && heroP < 0.94) return;
      if (grab) {
        tx = clamp((e.clientX - sx) * 0.45, -48, 48);
        ty = clamp((e.clientY - sy) * 0.45, -34, 34);
      } else if (canHover) {
        const r = front.getBoundingClientRect();
        hx = ((e.clientX - r.left) / r.width - 0.5) * 16;
        hy = ((e.clientY - r.top) / r.height - 0.5) * 12;
        if (!raf) raf = window.requestAnimationFrame(stepSpring);
      }
    };
    const onLeave = () => {
      if (!grab) {
        hx = 0;
        hy = 0;
        if (!raf) raf = window.requestAnimationFrame(stepSpring);
      }
    };
    const release = () => {
      grab = false;
      front.classList.remove("is-grab");
      tx = 0;
      ty = 0;
      if (!raf) raf = window.requestAnimationFrame(stepSpring);
    };

    if (!reducedMotion) {
      front.addEventListener("pointerdown", onDown);
      front.addEventListener("pointermove", onMove);
      front.addEventListener("pointerleave", onLeave);
      front.addEventListener("pointerup", release);
      front.addEventListener("pointercancel", release);
    }

    playIntroRef.current = () => {
      measure();
      if (reducedMotion || window.scrollY > 40) {
        introT.fill(1);
        render(heroP);
        return;
      }
      [0, 1, 2, 3].forEach((idx, order) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: 1,
          duration: 0.7,
          delay: order * 0.07,
          ease: "back.out(1.4)",
          onUpdate: () => {
            introT[idx] = obj.v;
            render(heroP);
          },
        });
      });
    };

    const onResize = () => {
      measure();
      render(heroP);
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => {
      measure();
      render(heroP);
    });
    measure();
    render(0);

    let scrollCtx: gsap.Context | null = null;
    if (!reducedMotion) {
      const heroObj = { p: 0 };
      const onRefreshInit = () => measure();
      ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

      scrollCtx = gsap.context(() => {
        gsap.to(heroObj, {
          p: 1,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              heroObj.p = self.progress;
              render(self.progress);
            },
          },
          onUpdate: () => render(heroObj.p),
        });
      }, hero);

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
        scrollCtx?.revert();
        window.cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        front.removeEventListener("pointerdown", onDown);
        front.removeEventListener("pointermove", onMove);
        front.removeEventListener("pointerleave", onLeave);
        front.removeEventListener("pointerup", release);
        front.removeEventListener("pointercancel", release);
      };
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [reducedMotion, canHover]);

  const jumpToExpertiseStep = (index: number) => {
    const hero = heroRef.current;
    const scene = sceneRef.current;
    if (!hero || !scene) return;
    const run = hero.offsetHeight - scene.offsetHeight || 1;
    const targetP = 0.23 + (index / (HERO_EXPERTISE.length - 1)) * 0.51;
    const targetY =
      hero.getBoundingClientRect().top + window.scrollY + targetP * run;
    scrollToTarget(targetY, { duration: 0.85 });
  };

  return (
    <header
      ref={heroRef}
      className="hero relative h-[500svh] max-[900px]:h-[440svh]"
      id="top"
    >
      <div
        ref={sceneRef}
        id="hero-scene"
        onMouseMove={(e) => {
          if (canHover) setPointerVars(e, "m");
        }}
        className="hero-scene sticky top-0 flex h-[100svh] min-h-[min(620px,100svh)] flex-col justify-between gap-[14px] overflow-hidden px-[5vw] pt-[94px] pb-6 max-[900px]:min-h-[min(560px,100svh)] max-[900px]:pt-[86px] max-[900px]:pb-5"
      >
        <div
          ref={fadeTopRef}
          className="relative z-2 flex flex-wrap items-center justify-between gap-4 will-change-[opacity]"
        >
          <StatusMeta>
            Available for new projects · Based in Surat, working globally
          </StatusMeta>
          <div className="flex items-center gap-[10px]">
            <div
              className="hdots flex gap-[6px]"
              id="hdots"
              aria-label="Hero headline slides"
            >
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.word}
                  type="button"
                  aria-label={`Show headline ${i + 1}`}
                  aria-current={activeSlide === i ? "true" : "false"}
                  onClick={() => setActiveSlide(i)}
                  className="h-[3px] w-[18px] cursor-pointer rounded-sm bg-black/16 transition-all duration-400"
                />
              ))}
            </div>
            <button
              className="cursor-pointer rounded-full border border-line bg-paper px-3 py-[5px] text-[12.5px] font-medium text-mute transition-all hover:border-ink hover:text-ink disabled:cursor-default disabled:opacity-50"
              id="hpause"
              type="button"
              disabled={reducedMotion}
              onClick={() => setPaused((p) => !p)}
            >
              {reducedMotion || paused
                ? reducedMotion
                  ? "Paused"
                  : "Play"
                : "Pause"}
            </button>
          </div>
        </div>

        <div className="relative z-3 my-auto grid place-items-center text-center">
          <div
            className="flex w-full max-w-[1280px] flex-col items-center"
            id="mj-stage"
          >
            <span
              ref={fadeLeadRef}
              className="mb-[clamp(10px,1.6vh,20px)] text-[clamp(15px,1.5vw,22px)] font-medium tracking-[-0.01em] text-mute will-change-[opacity]"
            >
              The digital agency where
            </span>

            <h1
              className="flex w-full select-none flex-col items-center"
              id="hh-t"
            >
              <span className="flex flex-nowrap items-center justify-center gap-[clamp(10px,2vw,26px)] font-display text-[clamp(2.1rem,7.8vw,7.8rem)] font-semibold uppercase leading-[1.02] tracking-[-0.04em]">
                <span
                  ref={fadeCodeRef}
                  className="inline-flex cursor-default items-center will-change-[opacity]"
                  id="mj-code"
                >
                  {["C", "O", "D", "E"].map((ch, idx) => (
                    <span
                      key={idx}
                      className="mj-g relative inline-block text-center"
                      data-ch={ch}
                    >
                      {ch}
                    </span>
                  ))}
                </span>

                <span
                  ref={holeRef}
                  className="pointer-events-none relative inline-block aspect-[2/1] w-[clamp(104px,13.5vw,192px)] flex-none max-[900px]:w-[clamp(80px,20vw,126px)]"
                  id="mj-hole"
                  aria-hidden="true"
                />

                <span
                  ref={fadeMeetsRef}
                  className="inline-flex items-center will-change-[opacity]"
                >
                  MEETS
                </span>
              </span>

              <span
                ref={fadeHeadsRef}
                className="relative mt-[0.04em] grid min-h-[1.12em] w-full place-items-center font-display text-[clamp(2.1rem,7.8vw,7.8rem)] font-semibold uppercase leading-[1.02] tracking-[-0.04em] will-change-[opacity]"
                id="heads"
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <span
                    key={slide.word}
                    ref={(el) => {
                      slideElsRef.current[idx] = el;
                    }}
                    className="slide col-start-1 row-start-1 flex items-center justify-center"
                    aria-hidden={idx !== activeSlide}
                    style={idx !== 0 ? { visibility: "hidden" } : undefined}
                  >
                    {[...slide.word].map((ch, cIdx) => (
                      <span
                        key={cIdx}
                        className="mask -my-[0.12em] -mx-[0.05em] inline-block px-[0.05em] pt-[0.12em] pb-[0.18em]"
                      >
                        <span
                          className={cn(
                            "inline-block",
                            ch === "/" && "ml-[0.08em]"
                          )}
                        >
                          {ch === "/" ? (
                            <BrandCube className="inline-block h-[0.52em] w-[0.52em] -mt-[0.16em] text-ember align-middle" />
                          ) : (
                            ch
                          )}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </h1>

            <p
              ref={fadeSubRef}
              className="mt-[clamp(16px,2.2vh,26px)] max-w-[44ch] text-[clamp(16px,1.3vw,19px)] text-mute will-change-[opacity]"
              id="sub"
            >
              {HERO_SLIDES[activeSlide].subtitle}
            </p>

            <div
              ref={fadeActionsRef}
              className="mt-[clamp(18px,2.4vh,26px)] flex flex-wrap items-center justify-center gap-3 will-change-[opacity]"
            >
              <CtaButton
                href="#contact"
                label="Take your business to new heights"
              />
              <a
                className="group inline-flex items-center gap-[6px] rounded-full border border-line bg-white/82 px-[15px] py-[9px] text-[13px] font-medium transition-all hover:border-ink hover:text-accent"
                href="#work"
              >
                Explore work{" "}
                <span
                  className="ico transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                >
                  <LucideIcon name="arrow-down" size={13} />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Continuous Single Layered Stack -> Fullscreen Dark Showcase */}
        <div
          className="pointer-events-none absolute inset-0 z-15 perspective-[1400px]"
          id="hero-deck-stage"
        >
          {[3, 2, 1].map((backIdx, idx) => (
            <div
              key={backIdx}
              ref={(el) => {
                backRefs.current[idx] = el;
              }}
              className={cn(
                "hd-layer absolute top-0 left-0 overflow-hidden border will-change-[transform,width,height,border-radius,opacity] shadow-[0_16px_38px_rgba(17,18,24,0.22)]",
                backIdx === 3 && "bg-tint-blue border-ink/14",
                backIdx === 2 && "bg-accent border-white/14",
                backIdx === 1 && "bg-[#1b1d2b] border-white/14"
              )}
              data-back={backIdx}
              style={{ zIndex: 4 - backIdx }}
            />
          ))}

          <div
            ref={frontRef}
            className="hd-layer hd-front absolute top-0 left-0 overflow-hidden border border-white/14 text-white shadow-[0_24px_60px_rgba(17,18,24,0.26)] will-change-[transform,width,height,border-radius,opacity]"
            id="hd-front"
            style={{ zIndex: 4 }}
          >
            <div
              ref={miniRef}
              className="absolute inset-0 grid grid-cols-[1fr_0.82fr] items-center gap-[10px] px-[clamp(10px,1.2vw,16px)] py-[clamp(8px,1vw,14px)] text-left select-none will-change-[opacity] max-[900px]:gap-[6px] max-[900px]:px-2 max-[900px]:py-[6px]"
              id="hd-mini"
            >
              <div className="flex h-full min-w-0 flex-col justify-between">
                <small className="whitespace-nowrap text-[clamp(7px,0.65vw,10px)] font-medium uppercase tracking-[0.06em] text-accent-soft">
                  01 · Expertise
                </small>
                <strong className="font-display text-[clamp(10px,1.15vw,16px)] font-semibold leading-[1.1] tracking-[-0.03em] whitespace-nowrap">
                  Web Systems
                </strong>
                <span className="whitespace-nowrap text-[clamp(7px,0.65vw,10px)] opacity-68 max-[900px]:hidden">
                  WordPress · React
                </span>
              </div>
              <div
                className="grid h-full place-items-center overflow-hidden rounded-[10px] bg-[radial-gradient(circle_at_50%_45%,#fff_0%,#e5e9ff_72%)] p-1"
                aria-hidden="true"
              >
                <HeroMiniOrbSvg />
              </div>
            </div>

            <div
              ref={fullRef}
              className="hd-full pointer-events-none absolute inset-0 flex flex-col justify-between gap-4 px-[clamp(24px,3.6vw,52px)] py-[clamp(22px,2.8vw,40px)] opacity-0 will-change-[opacity] max-[900px]:p-[20px_20px_18px]"
              id="hd-full"
              aria-hidden="true"
            >
              <div className="m-auto grid min-h-0 w-full max-w-[1280px] flex-1 grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-center gap-[clamp(22px,4vw,60px)] max-[900px]:grid-cols-1 max-[900px]:content-center max-[900px]:gap-[14px]">
                <div className="flex h-full max-h-[460px] flex-col justify-between gap-[clamp(18px,3vh,34px)] max-[900px]:max-h-none max-[900px]:gap-3">
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.01em] text-white/72">
                      <i className="h-[7px] w-[7px] rounded-full bg-[#4f64ff] shadow-[0_0_12px_rgba(79,100,255,0.8)]" />
                      Our expertise
                    </span>
                    <h2 className="max-w-[11ch] font-display text-[clamp(1.85rem,3.6vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white max-[900px]:max-w-[14ch] max-[900px]:text-[clamp(1.5rem,6.4vw,2.15rem)]">
                      Capabilities that scale with your vision.
                    </h2>
                  </div>

                  <div
                    className="relative grid min-h-[170px] max-[900px]:min-h-[132px]"
                    id="ht-slots"
                  >
                    {HERO_EXPERTISE.map((item, idx) => (
                      <div
                        key={item.id}
                        ref={(el) => {
                          slotRefs.current[idx] = el;
                        }}
                        className={cn(
                          "ht-slot pointer-events-none col-start-1 row-start-1 flex flex-col gap-2 opacity-0 will-change-[opacity]",
                          idx === 0 && "on pointer-events-auto opacity-100"
                        )}
                        data-slot={idx}
                      >
                        <span className="text-[14px] italic tabular-nums text-white/48">
                          {item.number}
                        </span>
                        <h3 className="font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
                          {item.title}
                        </h3>
                        <p className="mb-1 max-w-[44ch] text-[14px] leading-[1.48] text-white/64">
                          {item.description}
                        </p>
                        <ul className="grid list-none grid-cols-2 gap-x-[18px] gap-y-[7px] max-[900px]:gap-x-[10px] max-[900px]:gap-y-[5px]">
                          {item.checks.map((checkLabel) => (
                            <li
                              key={checkLabel}
                              className="flex min-w-0 items-center gap-2 text-[13px] text-white/82"
                            >
                              <LucideIcon
                                name="check"
                                size={14}
                                className="shrink-0 text-accent-soft"
                              />
                              <span className="truncate">{checkLabel}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="relative grid aspect-[4/3] max-h-[min(450px,calc(100%-8px))] w-full place-items-center overflow-hidden rounded-[clamp(18px,1.8vw,24px)] border border-white/12 bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#eceffb_62%,#dde2f7_100%)] shadow-[0_26px_70px_rgba(0,0,0,0.38)] max-[900px]:aspect-[16/9] max-[900px]:max-h-[185px] max-[900px]:rounded-2xl"
                  id="ht-visual"
                >
                  {HERO_EXPERTISE.map((item, idx) => (
                    <div
                      key={item.id}
                      ref={(el) => {
                        artRefs.current[idx] = el;
                      }}
                      className={cn(
                        "ht-art col-start-1 row-start-1 flex items-center justify-center p-[clamp(20px,3vw,40px)] will-change-[opacity] [&_svg]:block [&_svg]:h-[min(82%,320px)] [&_svg]:w-[min(82%,380px)] [&_svg]:overflow-visible",
                        idx === 0 ? "opacity-100" : "opacity-0"
                      )}
                      data-art={idx}
                    >
                      <HeroExpertiseSvg id={item.id} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-5 border-t border-white/10 pt-[14px]">
                <div
                  className="grid flex-1 max-w-[660px] grid-cols-4 gap-6 max-[640px]:gap-2"
                  id="ht-steps"
                >
                  {HERO_EXPERTISE.map((item, idx) => (
                    <button
                      key={item.id}
                      ref={(el) => {
                        stepBtnRefs.current[idx] = el;
                      }}
                      type="button"
                      className={cn(
                        "ht-step-btn flex cursor-pointer flex-col gap-[6px] text-left text-[12px] whitespace-nowrap text-white/45 transition-colors hover:text-white",
                        idx === 0 && "on"
                      )}
                      data-step={idx}
                      onClick={() => jumpToExpertiseStep(idx)}
                    >
                      <span className="truncate">{item.number} · {item.label}</span>
                      <i className="relative block h-[2px] w-full overflow-hidden rounded-full bg-white/16">
                        <em />
                      </i>
                    </button>
                  ))}
                </div>
                <span
                  ref={hintRef}
                  className="text-[12px] tabular-nums whitespace-nowrap text-white/52 max-[900px]:hidden"
                  id="ht-hint"
                >
                  01 / 04 · Web &amp; WordPress
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={fadeBotRef}
          className="relative z-2 flex flex-wrap items-end justify-between gap-[18px] border-t border-line pt-4 will-change-[opacity]"
        >
          <div
            className="flex flex-wrap gap-[clamp(14px,2.2vw,30px)]"
            aria-label="Studio & client timezones"
          >
            {STUDIO_TIMEZONES.map((tz) => (
              <div key={tz.timezone} className="flex flex-col gap-[2px]">
                <span className="flex items-center gap-[6px] text-[12px] text-mute">
                  <i
                    className={cn(
                      "inline-block h-[6px] w-[6px] rounded-full",
                      tz.isPrimary ? "bg-live" : "bg-line"
                    )}
                  />
                  {tz.cityLabel}
                </span>
                <span className="text-[15px] font-medium tabular-nums tracking-[-0.02em]">
                  {times[tz.timezone] ?? "--:--"}
                </span>
              </div>
            ))}
          </div>
          <RatingBadges />
        </div>
      </div>
    </header>
  );
}
