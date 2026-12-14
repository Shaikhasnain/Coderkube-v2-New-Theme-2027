"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DECADE_MILESTONES, STUDIO_GUILD_BADGES } from "@/data/company";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";

export function DecadeTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const friseRef = useRef<HTMLDivElement | null>(null);
  const bigRef = useRef<HTMLParagraphElement | null>(null);
  const lineRefs = useRef<Array<HTMLLIElement | null>>([]);
  const { reducedMotion, scrollToTarget } = useSmoothScroll();

  const jumpToMilestone = (idx: number) => {
    const el = lineRefs.current[idx];
    if (!el) return;
    const targetY =
      el.getBoundingClientRect().top +
      window.scrollY -
      window.innerHeight * 0.5 +
      el.offsetHeight / 2;
    scrollToTarget(targetY, { duration: 0.85 });
  };

  useEffect(() => {
    const frise = friseRef.current;
    const big = bigRef.current;
    const lines = lineRefs.current.filter(
      (el): el is HTMLLIElement => el !== null
    );
    if (!frise || !lines.length) return;

    let centres: number[] = [];
    let H = 1;
    let cur = -2;
    let rafPending = false;
    let rafId = 0;

    const setIdx = (k: number) => {
      if (k === cur) return;
      cur = k;
      lines.forEach((l, i) => {
        l.classList.toggle("is-lu", i <= k);
        l.classList.toggle("is-cur", i === k);
      });
      const y = k < 0 ? 0 : centres[k];
      frise.style.setProperty("--y", `${y.toFixed(1)}px`);
      frise.style.setProperty("--p", (y / H).toFixed(4));
      frise.style.setProperty("--k", String(Math.max(0, k)));
      frise.classList.toggle("is-parti", k >= 0);
      if (big) big.style.setProperty("--k", String(Math.max(0, k)));
    };

    const updateOnScroll = () => {
      if (reducedMotion) return;
      const marker =
        window.innerHeight * 0.58 - frise.getBoundingClientRect().top;
      let k = -1;
      centres.forEach((c, i) => {
        if (c <= marker) k = i;
      });
      setIdx(k);
    };

    const measureFrise = () => {
      frise.classList.toggle("is-vivant", !reducedMotion);
      centres = lines.map((l) => l.offsetTop + l.offsetHeight / 2);
      H = Math.max(1, frise.offsetHeight);
      cur = -2;
      if (reducedMotion) setIdx(lines.length - 1);
      else updateOnScroll();
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        rafId = window.requestAnimationFrame(() => {
          rafPending = false;
          updateOnScroll();
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureFrise);
    document.fonts?.ready.then(measureFrise);
    measureFrise();

    let revealCtx: gsap.Context | null = null;
    if (!reducedMotion) {
      revealCtx = gsap.context(() => {
        gsap.from(".ck-an", {
          y: 26,
          opacity: 0,
          stagger: 0.05,
          duration: 0.65,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: frise, start: "top 86%", once: true },
        });
      }, sectionRef);
    }

    return () => {
      revealCtx?.revert();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureFrise);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="border-t border-line px-[5vw] py-[clamp(74px,10vh,114px)]"
      id="studio"
    >
      <SectionLabel index="05" title="Studio & Decade Story" />
      <div className="mb-[clamp(28px,4.5vw,56px)]">
        <SplitHeading
          text="CoderKube through the years"
          emphasisWord="years"
          className="max-w-[14ch] text-[clamp(2.2rem,5vw,5.1rem)]"
        />
      </div>

      <div className="grid grid-cols-12 items-start gap-x-[clamp(18px,2.4vw,36px)] gap-y-12 max-[920px]:grid-cols-1">
        <div className="sticky top-[108px] col-span-5 grid gap-[clamp(24px,3vw,44px)] max-[920px]:static max-[920px]:col-span-full">
          <div className="grid max-w-[44ch] gap-4 text-mute">
            <p className="font-display text-[clamp(1.3rem,2vw,1.75rem)] font-medium leading-[1.25] tracking-[-0.03em] text-ink">
              We believe in long-term digital engineering.
            </p>
            <p>
              Headquartered in Adajan, Surat with over 75 integrated developers,
              designers, QA engineers, and digital strategists working across
              India, the UK, US, Europe, and Australia.
            </p>
            <p>
              Curious, reliable, and deeply committed to craft — we take pride
              in shipping custom digital products and standing behind their
              performance long after launch.
            </p>
          </div>

          <p
            ref={bigRef}
            className="flex select-none items-start font-display text-[clamp(4.8rem,8.6vw,10.4rem)] font-medium leading-none tracking-[-0.055em] tabular-nums text-ink max-[920px]:hidden"
            aria-hidden="true"
            data-an-big
          >
            <span className="block h-[1em] overflow-hidden">
              <span className="ck-an-big__piste flex flex-col" id="ck-year-piste">
                {DECADE_MILESTONES.map((m) => (
                  <span key={m.year} className="block h-[1em]">
                    {m.year}
                  </span>
                ))}
              </span>
            </span>
            <svg
              className="ck-an-star ml-[0.08em] mt-[0.1em] h-[0.22em] w-[0.22em] flex-none text-ember"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
          </p>
        </div>

        <div
          ref={friseRef}
          className="ck-frise relative col-start-7 col-end-[-1] max-[920px]:col-span-full"
          data-frise
          id="ck-frise"
        >
          <svg
            className="ck-frise-beacon pointer-events-none absolute top-0 left-0 z-2 h-5 w-5 text-ember opacity-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 0l2.8 9.2L24 12l-9.2 2.8L12 24l-2.8-9.2L0 12l9.2-2.8z" />
          </svg>

          <ol className="list-none border-t border-line" id="ck-frise-list">
            {DECADE_MILESTONES.map((m, idx) => (
              <li
                key={m.year}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                className={cn(
                  "ck-an grid cursor-pointer grid-cols-[minmax(84px,1.5fr)_5fr] items-baseline gap-[clamp(14px,2.2vw,32px)] border-b border-line py-[clamp(22px,2.8vw,36px)] pl-[clamp(28px,3.4vw,52px)] transition-colors duration-300 hover:bg-[#fafaff] max-[560px]:grid-cols-1 max-[560px]:gap-y-2 max-[560px]:pl-6",
                  m.accent && "ck-an--accent"
                )}
                onClick={() => jumpToMilestone(idx)}
              >
                <time
                  className="ck-an__yr font-display text-[clamp(1.45rem,2.2vw,2.15rem)] font-medium leading-none tracking-[-0.035em] tabular-nums text-ink transition-colors duration-450"
                  dateTime={m.year}
                >
                  {m.year}
                </time>
                <div className="ck-an__body transition-transform duration-750 ease-[cubic-bezier(.22,1,.36,1)]">
                  <h3
                    className={cn(
                      "ck-an__t mb-1 font-display font-medium tracking-[-0.02em] transition-colors duration-450",
                      m.accent
                        ? "text-[clamp(1.25rem,1.9vw,1.68rem)] text-accent"
                        : "text-[clamp(1.12rem,1.65vw,1.48rem)] leading-[1.28] text-ink"
                    )}
                  >
                    {m.title}
                  </h3>
                  <p className="ck-an__d max-w-[48ch] text-[14.5px] leading-[1.5] text-mute transition-all duration-450">
                    {m.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="col-start-7 col-end-[-1] grid gap-[18px] pl-[clamp(28px,3.4vw,52px)] max-[920px]:col-span-full max-[560px]:pl-6">
          <h3 className="font-display text-[clamp(1.2rem,1.8vw,1.55rem)] font-medium leading-[1.2] tracking-[-0.03em]">
            Inside our 75+ maker studio in Surat
          </h3>
          <div className="flex flex-wrap gap-2">
            {STUDIO_GUILD_BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-[7px] rounded-full border border-line bg-surface-soft px-[14px] py-[7px] text-[13px] font-medium text-ink"
              >
                <i className="h-[6px] w-[6px] rounded-full bg-accent" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
