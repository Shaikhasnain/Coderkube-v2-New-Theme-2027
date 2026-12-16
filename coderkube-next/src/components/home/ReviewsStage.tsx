"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { CLIENT_REVIEWS } from "@/data/home";
import type { ReviewPlatform } from "@/types/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { StarsRow } from "@/components/ui/RatingBadges";
import { LucideIcon } from "@/components/ui/LucideIcon";

type PlatformFilter = "all" | ReviewPlatform;

const FILTER_OPTIONS: Array<{ key: PlatformFilter; label: string }> = [
  { key: "all", label: "All (8)" },
  { key: "Upwork", label: "Upwork (2)" },
  { key: "Google", label: "Google (6)" },
];

export function ReviewsStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLQuoteElement | null>(null);
  const nameRef = useRef<HTMLElement | null>(null);
  const srcRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef(false);

  const { reducedMotion } = useSmoothScroll();
  const [platform, setPlatform] = useState<PlatformFilter>("all");
  const [activePos, setActivePos] = useState(0);

  const visibleIndices = useMemo(
    () =>
      CLIENT_REVIEWS.map((r, i) =>
        platform === "all" || r.platform === platform ? i : -1
      ).filter((i) => i >= 0),
    [platform]
  );

  const safePos = visibleIndices.length
    ? ((activePos % visibleIndices.length) + visibleIndices.length) %
      visibleIndices.length
    : 0;
  const currentReview =
    CLIENT_REVIEWS[visibleIndices[safePos] ?? 0] ?? CLIENT_REVIEWS[0];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(stage, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: stage, start: "top 88%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasAnimatedRef.current || reducedMotion) return;
    const targets = [quoteRef.current, nameRef.current, srcRef.current].filter(
      Boolean
    );
    gsap.killTweensOf(targets);
    gsap.fromTo(
      targets,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [safePos, platform, reducedMotion]);

  const handleFilterChange = (next: PlatformFilter) => {
    hasAnimatedRef.current = true;
    setPlatform(next);
    setActivePos(0);
  };

  const goToPos = (nextPos: number) => {
    hasAnimatedRef.current = true;
    const len = visibleIndices.length || 1;
    setActivePos(((nextPos % len) + len) % len);
  };

  const posDisplay = safePos < 9 ? `0${safePos + 1}` : String(safePos + 1);
  const totDisplay = `/ ${visibleIndices.length < 10 ? `0${visibleIndices.length}` : visibleIndices.length}`;
  const progressScale = ((safePos + 1) / (visibleIndices.length || 1)).toFixed(
    4
  );

  return (
    <section
      ref={sectionRef}
      className="border-t border-line px-[5vw] py-[clamp(74px,10vh,114px)]"
      id="reviews"
    >
      <div className="mb-[clamp(28px,4.5vh,46px)] flex flex-wrap items-end justify-between gap-[30px]">
        <div>
          <SectionLabel index="08" title="Client Reviews" />
          <SplitHeading
            text="What Our Clients Say"
            className="text-[clamp(2.4rem,7vw,6.6rem)]"
          />
        </div>

        <div className="flex flex-col items-end gap-3 max-[900px]:items-start">
          <div className="inline-flex items-center gap-2 text-[14px] text-mute">
            <StarsRow count={5} size={13} />
            <span>5.0 Verified Average</span>
          </div>

          <div
            className="rev-filters flex flex-wrap gap-[18px]"
            id="rev-filters"
            role="group"
            aria-label="Filter reviews by platform"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={cn(
                  "relative cursor-pointer border-0 bg-none py-1 text-[14px] font-medium transition-colors duration-250",
                  platform === opt.key ? "on text-ink" : "text-mute hover:text-ink"
                )}
                onClick={() => handleFilterChange(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className="rev-stage grid grid-cols-[minmax(220px,0.52fr)_minmax(0,1.48fr)] items-start gap-[clamp(28px,5vw,72px)] border-t border-line pt-[clamp(28px,4.5vh,48px)] max-[900px]:grid-cols-1 max-[900px]:gap-7"
      >
        <aside className="sticky top-[calc(96px+env(safe-area-inset-top,0px))] flex flex-col gap-5 max-[900px]:static max-[900px]:flex-row max-[900px]:flex-wrap max-[900px]:items-center max-[900px]:justify-between">
          <div className="flex items-baseline gap-[6px] tabular-nums">
            <span
              className="font-display text-[clamp(2.4rem,4.2vw,3.8rem)] font-medium leading-[0.9] tracking-[-0.05em] text-ink"
              id="rev-pos"
            >
              {posDisplay}
            </span>
            <span className="text-[15px] text-mute" id="rev-tot">
              {totDisplay}
            </span>
          </div>

          <div
            className="h-px w-full max-w-[220px] overflow-hidden bg-line max-[900px]:hidden"
            aria-hidden="true"
          >
            <i
              id="rev-bar"
              className="block h-full w-full origin-left bg-accent transition-transform duration-450 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ transform: `scaleX(${progressScale})` }}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              id="rev-prev"
              aria-label="Previous review"
              onClick={() => goToPos(safePos - 1)}
              className="pill-interactive group grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full border border-line text-ink hover:border-ink hover:bg-ink hover:text-white"
            >
              <LucideIcon
                name="arrow-left"
                size={14}
                className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
              />
            </button>
            <button
              type="button"
              id="rev-next"
              aria-label="Next review"
              onClick={() => goToPos(safePos + 1)}
              className="pill-interactive group grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full border border-line text-ink hover:border-ink hover:bg-ink hover:text-white"
            >
              <LucideIcon
                name="arrow-right"
                size={14}
                className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <div
            className="mt-1 flex max-w-[260px] flex-col gap-[2px] max-[900px]:hidden"
            id="rev-index"
            role="tablist"
            aria-label="Client testimonials list"
          >
            {visibleIndices.map((realIdx, pos) => {
              const r = CLIENT_REVIEWS[realIdx];
              const isSelected = pos === safePos;
              return (
                <button
                  key={`${r.author}-${realIdx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 border-0 bg-none py-[6px] text-left text-[14px] transition-all duration-250 hover:translate-x-1 hover:text-ink",
                    isSelected ? "font-medium text-ink" : "text-mute"
                  )}
                  onClick={() => goToPos(pos)}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <i
                      className={cn(
                        "h-[5px] w-[5px] flex-none rounded-full bg-ember transition-opacity",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {r.author}
                  </span>
                  <small className="flex-none text-[12px] text-mute opacity-72">
                    {r.platform}
                  </small>
                </button>
              );
            })}
          </div>
        </aside>

        <div
          className="flex min-h-[clamp(260px,34vh,340px)] flex-col justify-between gap-7"
          id="rev-spot"
          aria-live="polite"
        >
          <div className="flex items-center gap-[14px]">
            <span
              className="font-display text-[clamp(2.8rem,4vw,3.6rem)] font-medium leading-[0.6] tracking-[-0.06em] text-accent select-none"
              aria-hidden="true"
            >
              “
            </span>
            <StarsRow count={5} size={13} />
          </div>

          <blockquote
            ref={quoteRef}
            className="max-w-[38ch] font-display text-[clamp(1.25rem,2.3vw,2.1rem)] font-normal leading-[1.36] tracking-[-0.028em] text-ink"
            id="rev-quote"
          >
            {currentReview.quote}
          </blockquote>

          <div className="flex items-center gap-4 border-t border-line pt-5">
            <strong
              ref={nameRef}
              id="rev-name"
              className="text-[16px] font-medium tracking-[-0.02em]"
            >
              {currentReview.author}
            </strong>
            <small ref={srcRef} id="rev-src" className="text-[14px] text-mute">
              Verified client · {currentReview.platform}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
