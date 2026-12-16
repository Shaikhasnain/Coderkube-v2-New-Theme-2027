"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/data/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";

interface ServicesSectionProps {
  onSelectBriefCategory: (category: string) => void;
}

export function ServicesSection({
  onSelectBriefCategory,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageMainRef = useRef<HTMLDivElement | null>(null);
  const capsListRef = useRef<HTMLUListElement | null>(null);
  const { reducedMotion, canHover } = useSmoothScroll();

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobOpenIndex, setMobOpenIndex] = useState<number | null>(0);
  const current = SERVICES[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".svc-item", {
        y: 24,
        opacity: 0,
        stagger: 0.05,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#rows", start: "top 88%", once: true },
      });

      gsap.from("#svc-stage", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#svc-stage", start: "top 86%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !stageMainRef.current || !capsListRef.current) return;
    const capItems = capsListRef.current.querySelectorAll("li");
    gsap.killTweensOf([stageMainRef.current, capItems]);
    gsap.fromTo(
      stageMainRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
    );
    gsap.fromTo(
      capItems,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.018,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeIndex, reducedMotion]);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 961px)");
    const onDesktopEnter = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobOpenIndex((prev) => (prev === null ? activeIndex : prev));
      }
    };
    mql.addEventListener("change", onDesktopEnter);
    return () => mql.removeEventListener("change", onDesktopEnter);
  }, [activeIndex]);

  const handleRowClick = (index: number) => {
    const isMob = window.matchMedia("(max-width: 960px)").matches;
    setActiveIndex(index);
    if (isMob) {
      setMobOpenIndex((prev) => (prev === index ? null : index));
      window.setTimeout(() => ScrollTrigger.refresh(), 460);
    } else {
      setMobOpenIndex(index);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="sheet-light px-[5vw] py-[clamp(74px,10vh,110px)]"
      id="services"
    >
      <div className="mb-[clamp(30px,5vh,52px)] flex items-end justify-between gap-[30px] max-[820px]:flex-col max-[820px]:items-start">
        <div>
          <SectionLabel index="04" title="Our Services" />
          <SplitHeading
            text="Our Services For Your Success"
            className="text-[clamp(2.4rem,7vw,7rem)]"
          />
        </div>
        <p className="text-[14px] leading-[1.4] tabular-nums text-mute">
          (09) Core capabilities
          <br />
          Design, build &amp; scale
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-start gap-[clamp(28px,4vw,64px)] max-[960px]:grid-cols-1">
        <div className="border-b border-line" id="rows">
          {SERVICES.map((svc, idx) => {
            const active = mobOpenIndex === idx;

            return (
              <div
                key={svc.name}
                className={cn(
                  "svc-item group relative border-t border-line",
                  active && "on"
                )}
              >
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`svc-mob-${idx}`}
                  onClick={() => handleRowClick(idx)}
                  className={cn(
                    "relative z-1 flex w-full cursor-pointer items-center justify-between gap-4 py-5 px-[10px] text-left transition-[padding] duration-400 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:pr-4 group-hover:pl-[18px]",
                    active && "pr-4 pl-[18px]"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-[clamp(12px,1.8vw,22px)]">
                    <span
                      className={cn(
                        "grid h-6 w-6 flex-none place-items-center transition-all duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:rotate-90 group-hover:scale-110 group-hover:text-ember max-[540px]:hidden",
                        active ? "rotate-90 scale-110 text-ember" : "text-mute"
                      )}
                      aria-hidden="true"
                    >
                      <LucideIcon name={svc.icon} size={22} />
                    </span>
                    <span
                      className={cn(
                        "flex-none text-[13px] font-medium tabular-nums transition-colors duration-300 group-hover:text-ember",
                        active ? "text-ember" : "text-mute"
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        "font-display text-[clamp(1.3rem,2.3vw,2.15rem)] font-medium leading-[1.16] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent",
                        active && "text-accent"
                      )}
                    >
                      {svc.name}
                    </span>
                  </span>

                  <span className="flex flex-none items-center gap-3">
                    <span className="whitespace-nowrap rounded-full border border-line bg-paper px-[11px] py-1 text-[13px] text-mute max-[540px]:hidden">
                      {svc.deliverables.length} capabilities
                    </span>
                    <span
                      className={cn(
                        "grid h-8 w-8 place-items-center rounded-full border transition-all duration-420 ease-[cubic-bezier(.22,1,.36,1)] max-[960px]:!rotate-0",
                        active
                          ? "border-ink bg-ink text-white -rotate-45 max-[960px]:!rotate-90"
                          : "border-line bg-paper"
                      )}
                      aria-hidden="true"
                    >
                      <LucideIcon
                        name="arrow-right"
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-[2px]"
                      />
                    </span>
                  </span>
                </button>

                <div
                  className="svc-mob relative z-1"
                  id={`svc-mob-${idx}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-col gap-4 px-[10px] pt-1 pb-[26px]">
                      <p className="max-w-[44ch] text-[16px] text-[#3b3b38]">
                        {svc.description}
                      </p>
                      <ul className="flex list-none flex-wrap gap-2">
                        {svc.deliverables.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-ink/10 bg-paper px-[14px] py-[7px] text-[14px]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                      <CtaButton
                        href="#quote"
                        label="Start a brief"
                        className="mt-1 self-start"
                        onClick={() =>
                          onSelectBriefCategory(svc.briefCategory)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside
          id="svc-stage"
          aria-live="polite"
          style={{ backgroundColor: current.tint }}
          onMouseMove={canHover ? (e) => setPointerVars(e) : undefined}
          className="has-sheen sticky top-[calc(94px+env(safe-area-inset-top,0px))] flex min-h-[500px] flex-col justify-between gap-7 overflow-hidden rounded-[24px] border border-line p-[clamp(26px,3.2vw,42px)] transition-[background-color,border-color] duration-550 [--sheen-r:420px] [--sheen-c:rgba(255,255,255,0.78)] max-[960px]:hidden"
        >
          <div className="relative z-1 flex flex-wrap items-center justify-between gap-3">
            <span
              className="text-[13px] font-medium tracking-[0.02em] tabular-nums text-ember"
              id="st-idx"
            >
              0{activeIndex + 1} / 0{SERVICES.length}
            </span>
            <span
              className="rounded-full border border-ink/10 bg-white/80 px-[13px] py-[5px] text-[13px] text-ink"
              id="st-tag"
            >
              {current.tag}
            </span>
          </div>

          <div ref={stageMainRef} className="relative z-1">
            <h3
              className="mb-[14px] font-display text-[clamp(1.8rem,2.9vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.04em]"
              id="st-title"
            >
              {current.name}
            </h3>
            <p
              className="max-w-[36ch] text-[18px] leading-[1.48] text-[#3b3b38]"
              id="st-desc"
            >
              {current.description}
            </p>
          </div>

          <div className="relative z-1">
            <span className="mb-3 block text-[13px] text-mute">
              What’s included
            </span>
            <ul
              ref={capsListRef}
              className="flex list-none flex-wrap gap-2"
              id="st-caps"
            >
              {current.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ink/10 bg-paper px-[14px] py-[7px] text-[14px] transition-all duration-250 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-1 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-[18px]">
            <CtaButton
              id="st-cta"
              href="#quote"
              label="Start a brief"
              className="m-0"
              onClick={() => onSelectBriefCategory(current.briefCategory)}
            />
            <span className="text-[13px] text-mute" id="st-note">
              {current.deliverables.length} specialized deliverables
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
