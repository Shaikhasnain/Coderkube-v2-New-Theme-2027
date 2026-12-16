"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOME_PROJECTS } from "@/data/home";
import type { HomeProjectCategory } from "@/types/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";
import { HomeProjectDevice } from "@/components/sections/ProjectMockup";

const WORK_FILTER_OPTIONS: Array<FilterBarOption<HomeProjectCategory>> = [
  { key: "all", label: "All (4)" },
  { key: "mobile", label: "Mobile Apps" },
  { key: "web", label: "Web & E-Commerce" },
  { key: "uiux", label: "UI/UX Design" },
];

const CARD_TINTS = {
  c1: "bg-tint-blue",
  c2: "bg-tint-peach",
  c3: "bg-tint-sage",
  c4: "bg-surface-warm",
};

export function HomeWorkPiste() {
  const workRef = useRef<HTMLElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLElement | null>(null);
  const curRef = useRef<HTMLDivElement | null>(null);

  const { reducedMotion, canHover, scrollToTarget } = useSmoothScroll();
  const [filter, setFilter] = useState<HomeProjectCategory>("all");

  const visibleCount = HOME_PROJECTS.filter(
    (p) => filter === "all" || p.categories.includes(filter)
  ).length;

  const stepByRef = useRef<((dir: 1 | -1) => void) | null>(null);

  useEffect(() => {
    const work = workRef.current;
    const scene = sceneRef.current;
    const intro = introRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    const cu = curRef.current;
    if (!work || !scene || !intro || !rail || !track || !bar) return;

    if (cu) gsap.set(cu, { scale: 0 });
    gsap.set(bar, { width: "100%", transformOrigin: "0 50%", scaleX: 0.14 });

    let isPilote = false;
    let dist = 0;
    let pisteST: ScrollTrigger | null = null;
    let tg = 0;
    let dn = false;
    let mv = false;
    let sx = 0;
    let sl = 0;
    let raf = 0;

    const setBar = (p: number) =>
      gsap.set(bar, { scaleX: Math.max(0.14, Math.min(1, p)) });

    const applyPisteProgress = (p: number) => {
      const pp = Math.max(0, Math.min(1, p));
      rail.style.transform = `translate3d(${(-pp * dist).toFixed(1)}px,0,0)`;
      const q = Math.min(1, pp / 0.28);
      intro.style.opacity = (1 - q * 0.88).toFixed(3);
      intro.style.transform = `translate3d(${(-q * 28).toFixed(1)}px,0,0) scale(${(1 - q * 0.06).toFixed(4)})`;
      setBar(pp);
    };

    const calcPisteDims = () => {
      const desktop = !reducedMotion && window.innerWidth > 900;
      if (desktop) {
        isPilote = true;
        work.classList.add("is-pilote");
        rail.scrollLeft = 0;
        dist = Math.max(
          0,
          Math.ceil(rail.scrollWidth - (scene.clientWidth || window.innerWidth))
        );
        const run = Math.max(dist, scene.offsetHeight || window.innerHeight);
        work.style.height = `${run + (scene.offsetHeight || window.innerHeight)}px`;
      } else {
        isPilote = false;
        work.classList.remove("is-pilote");
        work.style.height = "";
        rail.style.transform = "";
        intro.style.opacity = "";
        intro.style.transform = "";
        setBar(rail.scrollLeft / (rail.scrollWidth - rail.clientWidth || 1));
      }
    };

    const measurePiste = () => {
      calcPisteDims();
      if (!reducedMotion && !pisteST) {
        pisteST = ScrollTrigger.create({
          trigger: work,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (isPilote) applyPisteProgress(self.progress);
          },
          onRefresh: (self) => {
            if (isPilote) applyPisteProgress(self.progress);
          },
        });
      }
      if (isPilote && pisteST) {
        applyPisteProgress(pisteST.progress || 0);
      }
    };

    const maxScroll = () => rail.scrollWidth - rail.clientWidth;
    const progFallback = () => setBar(rail.scrollLeft / (maxScroll() || 1));

    const tick = () => {
      const d = tg - rail.scrollLeft;
      rail.scrollLeft += d * 0.12;
      progFallback();
      if (Math.abs(d) > 0.5 || dn) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onRailScroll = () => {
      if (!isPilote && !raf) {
        tg = rail.scrollLeft;
        progFallback();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isPilote || e.pointerType !== "mouse") return;
      dn = true;
      mv = false;
      sx = e.clientX;
      sl = rail.scrollLeft;
      tg = sl;
      track.classList.add("dg");
      const target = e.target as HTMLElement | null;
      if (cu && canHover && !target?.closest(".wc-img")) {
        gsap.to(cu, { scale: 0.75, duration: 0.25 });
      }
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dn) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 5) mv = true;
      tg = Math.max(0, Math.min(maxScroll(), sl - dx * 1.15));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dn) return;
      dn = false;
      track.classList.remove("dg");
      const target = e.target as HTMLElement | null;
      if (
        cu &&
        !isPilote &&
        canHover &&
        track.matches(":hover") &&
        !target?.closest(".wc-img")
      ) {
        gsap.to(cu, { scale: 1, duration: 0.25 });
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (mv) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    stepByRef.current = (dir: 1 | -1) => {
      const card = track.querySelector<HTMLElement>(".wc:not(.is-hidden)");
      const stepW = card ? card.offsetWidth + 28 : 380;
      if (isPilote && pisteST && dist > 0) {
        const curP = pisteST.progress || 0;
        const nextP = Math.max(0, Math.min(1, curP + (stepW / dist) * dir));
        const targetY = pisteST.start + nextP * (pisteST.end - pisteST.start);
        scrollToTarget(targetY, { duration: 0.85 });
        return;
      }
      tg = Math.max(0, Math.min(maxScroll(), rail.scrollLeft + stepW * dir));
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    rail.addEventListener("scroll", onRailScroll, { passive: true });
    track.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    track.addEventListener("click", onClickCapture, true);

    const cleanups: Array<() => void> = [];

    track.querySelectorAll<HTMLElement>(".wc-img").forEach((a) => {
      const onEnter = (e: PointerEvent) => {
        setPointerVars({
          currentTarget: a,
          clientX: e.clientX,
          clientY: e.clientY,
        } as unknown as React.PointerEvent<HTMLElement>);
        if (cu && canHover)
          gsap.to(cu, { scale: 0, duration: 0.25, overwrite: true });
      };
      const onLeave = (e: PointerEvent) => {
        setPointerVars({
          currentTarget: a,
          clientX: e.clientX,
          clientY: e.clientY,
        } as unknown as React.PointerEvent<HTMLElement>);
        if (cu && !isPilote && canHover && track.matches(":hover")) {
          gsap.to(cu, { scale: 1, duration: 0.3, overwrite: true });
        }
      };
      a.addEventListener("pointerenter", onEnter);
      a.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        a.removeEventListener("pointerenter", onEnter);
        a.removeEventListener("pointerleave", onLeave);
      });
    });

    if (cu && canHover && !reducedMotion) {
      const xTo = gsap.quickTo(cu, "x", { duration: 0.35, ease: "power3" });
      const yTo = gsap.quickTo(cu, "y", { duration: 0.35, ease: "power3" });
      const onWinMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const onTrackEnter = () => {
        if (!work.classList.contains("is-pilote")) {
          gsap.to(cu, { scale: 1, duration: 0.35, ease: "back.out(2)" });
        }
      };
      const onTrackLeave = () => {
        gsap.to(cu, { scale: 0, duration: 0.25 });
      };
      window.addEventListener("mousemove", onWinMove);
      track.addEventListener("mouseenter", onTrackEnter);
      track.addEventListener("mouseleave", onTrackLeave);
      cleanups.push(() => {
        window.removeEventListener("mousemove", onWinMove);
        track.removeEventListener("mouseenter", onTrackEnter);
        track.removeEventListener("mouseleave", onTrackLeave);
      });
    }

    const revealCtx = gsap.context(() => {
      if (reducedMotion) return;
      gsap.from(".piste-desc, .wk-filters, .piste-all", {
        y: 18,
        opacity: 0,
        stagger: 0.06,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: work, start: "top 82%", once: true },
      });

      track.querySelectorAll<HTMLElement>(".wc").forEach((card) => {
        const wrap = card.querySelector<HTMLElement>(".mock-wrap");
        const m = card.querySelector<HTMLElement>(".mock");
        const im = card.querySelector<HTMLElement>(".wc-img");
        if (!wrap || !m || !im) return;
        const r0 = m.classList.contains("br") ? -3 : 5;
        gsap.set(m, { rotation: r0 });
        gsap.to(wrap, {
          y: -8,
          duration: 2.6 + Math.random() * 1.2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });

        const onImEnter = () =>
          gsap.to(m, {
            yPercent: -10,
            rotation: 0,
            duration: 0.7,
            overwrite: "auto",
          });
        const onImLeave = () =>
          gsap.to(m, {
            yPercent: 0,
            rotation: r0,
            x: 0,
            duration: 0.7,
            overwrite: "auto",
          });
        const onImMove = (e: PointerEvent) => {
          const r = im.getBoundingClientRect();
          gsap.to(m, {
            x: ((e.clientX - r.left) / r.width - 0.5) * 24,
            duration: 0.5,
            overwrite: "auto",
          });
        };

        im.addEventListener("pointerenter", onImEnter);
        im.addEventListener("pointerleave", onImLeave);
        im.addEventListener("pointermove", onImMove);
        cleanups.push(() => {
          im.removeEventListener("pointerenter", onImEnter);
          im.removeEventListener("pointerleave", onImLeave);
          im.removeEventListener("pointermove", onImMove);
        });
      });
    }, work);

    measurePiste();
    const onRefreshInit = () => calcPisteDims();
    const onResize = () => ScrollTrigger.refresh();
    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(raf);
      rail.removeEventListener("scroll", onRailScroll);
      track.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      track.removeEventListener("click", onClickCapture, true);
      cleanups.forEach((fn) => fn());
      pisteST?.kill();
      revealCtx.revert();
    };
  }, [reducedMotion, canHover, scrollToTarget]);

  const handleFilterClick = (nextFilter: HomeProjectCategory) => {
    setFilter(nextFilter);
    window.requestAnimationFrame(() => {
      if (railRef.current) railRef.current.scrollLeft = 0;
      ScrollTrigger.refresh();
      if (workRef.current?.classList.contains("is-pilote")) {
        const topY =
          workRef.current.getBoundingClientRect().top + window.scrollY;
        scrollToTarget(topY, { duration: 0.6 });
      }
      if (!reducedMotion && trackRef.current) {
        gsap.fromTo(
          trackRef.current.querySelectorAll(".wc:not(.is-hidden)"),
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.45,
            clearProps: "transform,opacity",
          }
        );
      }
    });
  };

  return (
    <>
      <div
        id="cur"
        ref={curRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] grid h-[92px] w-[92px] -mt-[46px] -ml-[46px] place-items-center rounded-full bg-accent p-[14px] text-center text-[14px] font-medium leading-[1.15] text-white"
      >
        Drag
      </div>

      <section
        ref={workRef}
        className="work sheet-dark piste"
        id="work"
        data-nav-theme="dark"
        data-piste
      >
        <div className="piste-scene" ref={sceneRef} data-piste-scene>
          <header
            className="piste-intro mb-7 flex flex-col items-start gap-[14px] px-[5vw]"
            ref={introRef}
            data-piste-intro
          >
            <SectionLabel index="03" title="Our work" theme="dark" />
            <SplitHeading
              text="A Glimpse of Our Work"
              className="text-[clamp(2rem,4vw,3.9rem)] leading-[1.03]"
            />
            <p className="piste-desc max-w-[32ch] text-[15px] leading-[1.52] text-white/65">
              Since 2015, we’ve shipped 500+ web, mobile, and e-commerce builds
              for clients across the globe.
            </p>

            <FilterBar
              options={WORK_FILTER_OPTIONS}
              activeKey={filter}
              onSelect={handleFilterClick}
              ariaLabel="Filter projects"
              variant="pills-dark"
              className="wk-filters"
            />

            <Link
              className="piste-all group inline-flex items-center gap-[6px] border-b border-white/35 pb-[3px] text-[13px] font-medium text-white transition-colors hover:border-accent-soft hover:text-accent-soft"
              href="/work"
            >
              View all projects{" "}
              <span
                className="ico transition-transform group-hover:translate-x-[3px]"
                aria-hidden="true"
              >
                <LucideIcon name="arrow-right" size={13} />
              </span>
            </Link>
          </header>

          <div
            className="piste-rail overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            ref={railRef}
            data-piste-rail
          >
            <div
              className="wk-track flex w-max cursor-grab gap-[clamp(18px,2vw,30px)] px-[5vw] select-none active:cursor-grabbing max-[900px]:grid max-[900px]:w-auto max-[900px]:grid-cols-1 max-[900px]:gap-7"
              id="wk"
              ref={trackRef}
              data-cur
            >
              {HOME_PROJECTS.map((project) => {
                const isHidden =
                  filter !== "all" && !project.categories.includes(filter);
                return (
                  <article
                    key={project.id}
                    className={cn(
                      "wc grid w-[clamp(300px,31vw,460px)] shrink-0 gap-2 max-[900px]:w-full",
                      isHidden && "is-hidden"
                    )}
                    data-cat={project.categories.join(" ")}
                  >
                    <a
                      className={cn(
                        "wc-img has-sheen group relative mb-2 grid aspect-[4/3.6] place-items-center overflow-hidden rounded-[22px] text-ink",
                        CARD_TINTS[project.cardClass],
                        "[--sheen-r:260px] [--sheen-c:rgba(23,139,204,0.14)]"
                      )}
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="sr-only">{project.title} case study</span>
                      <span
                        aria-hidden="true"
                        className="absolute top-[18px] left-[18px] z-2 text-[13px] font-medium text-ink/70"
                      >
                        {project.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute top-[18px] right-[18px] z-2 text-[12px] uppercase tracking-[0.04em] text-ink/70"
                      >
                        {project.categoryLabel}
                      </span>

                      <div className="mock-wrap" aria-hidden="true">
                        <HomeProjectDevice variant={project.mockVariant} />
                      </div>

                      <div
                        aria-hidden="true"
                        className="rv absolute inset-x-[14px] bottom-[14px] z-3 flex items-center justify-between gap-[10px] rounded-[14px] bg-white/90 px-4 py-3 text-ink opacity-0 backdrop-blur-[14px] translate-y-3 transition-all duration-400 ease-[cubic-bezier(.22,1,.36,1)]"
                      >
                        <div className="flex flex-wrap gap-[5px]">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-surface-soft px-[9px] py-1 text-[11px] text-mute"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex shrink-0 items-center gap-[6px] text-[13px] font-medium text-accent">
                          <em className="not-italic">View case study</em>
                          <b className="grid h-6 w-6 place-items-center rounded-full bg-accent text-white">
                            <LucideIcon name="arrow-up-right" size={12} />
                          </b>
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center justify-between gap-[10px]">
                      <h3 className="text-[clamp(1.2rem,1.8vw,1.6rem)] font-medium tracking-[-0.025em] text-white">
                        {project.title}
                      </h3>
                      <span className="text-white/55" aria-hidden="true">
                        <LucideIcon name="arrow-up-right" size={16} />
                      </span>
                    </div>
                    <span className="text-[12.5px] tracking-[0.02em] text-white/55">
                      {project.subtitle}
                    </span>
                    <p className="text-[14.5px] leading-[1.5] text-white/65">
                      {project.description}
                    </p>
                  </article>
                );
              })}

              <div className="wc-end grid w-[clamp(280px,26vw,380px)] shrink-0 content-between rounded-[22px] border border-white/14 bg-[radial-gradient(circle_at_80%_20%,rgba(23,139,204,0.28),transparent_58%),rgba(255,255,255,0.03)] p-[clamp(26px,3vw,40px)] max-[900px]:w-full">
                <div>
                  <b className="block text-[clamp(3.2rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.05em] text-white">
                    500<em className="not-italic text-accent-soft">+</em>
                  </b>
                  <p className="mt-[14px] max-w-[26ch] text-[15px] text-white/65">
                    More client builds across WordPress, Shopify, Laravel, React
                    &amp; Mobile.
                  </p>
                </div>
                <CtaButton
                  href="https://coderkube.com/portfolio/"
                  label="Full Portfolio"
                  variant="light"
                  external
                  className="mt-5 w-fit"
                />
              </div>
            </div>
          </div>

          <div className="wk-foot mt-6 flex items-center gap-[18px] px-[5vw]">
            <div className="flex gap-2">
              <button
                type="button"
                id="wk-prev"
                aria-label="Previous project"
                onClick={() => stepByRef.current?.(-1)}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/22 text-white transition-all hover:border-white hover:bg-white hover:text-ink"
              >
                <LucideIcon name="arrow-left" size={16} />
              </button>
              <button
                type="button"
                id="wk-next"
                aria-label="Next project"
                onClick={() => stepByRef.current?.(1)}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/22 text-white transition-all hover:border-white hover:bg-white hover:text-ink"
              >
                <LucideIcon name="arrow-right" size={16} />
              </button>
            </div>
            <div className="relative h-[2px] flex-1 overflow-hidden bg-white/14">
              <i ref={barRef} data-piste-bar />
            </div>
            <span className="cnt text-[14px] tabular-nums text-white/60" id="wk-cnt">
              ({visibleCount}) Selected works
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
