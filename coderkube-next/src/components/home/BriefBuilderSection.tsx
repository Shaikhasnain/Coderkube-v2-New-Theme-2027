"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRIEF_SERVICE_OPTIONS, BRIEF_TIMELINE_OPTIONS } from "@/data/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";

interface BriefBuilderSectionProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
}

export function BriefBuilderSection({
  selectedServices,
  onToggleService,
}: BriefBuilderSectionProps) {
  const { reducedMotion } = useSmoothScroll();
  const [timeline, setTimeline] = useState(BRIEF_TIMELINE_OPTIONS[1]);
  const [copiedBanner, setCopiedBanner] = useState(false);
  const [copiedBtn, setCopiedBtn] = useState(false);

  const briefTextRef = useRef<HTMLParagraphElement | null>(null);
  const firstRenderRef = useRef(true);
  const bannerTimerRef = useRef<number>(0);
  const btnTimerRef = useRef<number>(0);

  const briefSentence = selectedServices.length
    ? `We’d like help with ${selectedServices
        .join(", ")
        .replace(/, ([^,]*)$/, " and $1")}. Timeline: ${timeline.toLowerCase()}.`
    : "Pick at least one service to start your brief.";

  const squadLabel =
    selectedServices.length > 2
      ? "Dedicated Cross-Functional Pod"
      : selectedServices.includes("UI/UX Design") &&
          selectedServices.includes("Digital Product")
        ? "Design + Full-Stack Squad"
        : selectedServices.includes("E-commerce Development")
          ? "Shopify / Commerce Specialists"
          : selectedServices.includes("SEO")
            ? "Growth & Strategy Lead"
            : "Product Specialist Team";

  const kickoffLabel = timeline.includes("soon")
    ? "Kickoff within 5 business days"
    : timeline.includes("1–3")
      ? "Target kickoff in 2–6 weeks"
      : "Discovery call & roadmap first";

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    if (!reducedMotion && briefTextRef.current) {
      gsap.fromTo(
        briefTextRef.current,
        { opacity: 0.25, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, overwrite: "auto" }
      );
    }
  }, [briefSentence, reducedMotion]);

  useEffect(() => {
    return () => {
      window.clearTimeout(bannerTimerRef.current);
      window.clearTimeout(btnTimerRef.current);
    };
  }, []);

  const handleCopy = async (fromBtn = false) => {
    try {
      await navigator.clipboard.writeText(briefSentence);
      setCopiedBanner(true);
      window.clearTimeout(bannerTimerRef.current);
      bannerTimerRef.current = window.setTimeout(
        () => setCopiedBanner(false),
        2600
      );

      if (fromBtn) {
        setCopiedBtn(true);
        window.clearTimeout(btnTimerRef.current);
        btnTimerRef.current = window.setTimeout(() => setCopiedBtn(false), 2200);
      }
    } catch {
      // Clipboard API unavailable
    }
  };

  const mappedContactService = selectedServices.includes("E-commerce Development")
    ? "Shopify / E-Commerce"
    : selectedServices.includes("UI/UX Design")
      ? "UI/UX Design"
      : selectedServices.includes("SEO")
        ? "SEO & Digital Marketing"
        : "Web Development";

  const sendHref = `/contact-us?service=${encodeURIComponent(mappedContactService)}&timeline=${encodeURIComponent(timeline)}&brief=${encodeURIComponent(briefSentence)}#inquiry`;

  return (
    <section
      className="border-t border-line px-[5vw] py-[clamp(70px,10vh,110px)]"
      id="quote"
    >
      <SectionLabel index="10" title="Need to get in touch?" />
      <SplitHeading
        text="Build your brief in 30 seconds"
        className="mb-[clamp(28px,4.5vh,50px)] text-[clamp(2.4rem,7vw,7rem)]"
      />

      <div className="grid grid-cols-[1.2fr_1fr] gap-[4vw] max-[820px]:grid-cols-1">
        <div>
          <h3 className="mb-3 text-[16px] font-medium text-mute">
            Choose the service that fits your needs
          </h3>
          <div className="mb-[34px] flex flex-wrap gap-2" id="o1">
            {BRIEF_SERVICE_OPTIONS.map((opt) => {
              const active = selectedServices.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onToggleService(opt)}
                  className={cn(
                    "pill-interactive cursor-pointer rounded-full border px-5 py-[9px] text-[16px] font-medium",
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line text-ink hover:border-ink"
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <h3 className="mb-3 text-[16px] font-medium text-mute">
            When do you need it?
          </h3>
          <div className="mb-[34px] flex flex-wrap gap-2" id="o2">
            {BRIEF_TIMELINE_OPTIONS.map((opt) => {
              const active = timeline === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTimeline(opt)}
                  className={cn(
                    "pill-interactive cursor-pointer rounded-full border px-5 py-[9px] text-[16px] font-medium",
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line text-ink hover:border-ink"
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="out flex min-h-[310px] flex-col justify-between gap-6 rounded-[24px] bg-accent p-[clamp(24px,3vw,42px)] text-white">
          <span
            className="self-start rounded-full border border-white/22 bg-white/14 px-[14px] py-[6px] text-[13px] text-white"
            id="out-meta"
          >
            {squadLabel} · {kickoffLabel}
          </span>

          <div className="flex flex-wrap gap-[6px]" id="out-tags">
            {selectedServices.length ? (
              selectedServices.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-white/14 px-[10px] py-1 text-[12px] text-white/92"
                >
                  {s}
                </span>
              ))
            ) : (
              <span className="rounded-full bg-white/14 px-[10px] py-1 text-[12px] text-white/92">
                No service selected
              </span>
            )}
            <span className="rounded-full bg-white/14 px-[10px] py-1 text-[12px] text-white/92">
              {timeline}
            </span>
          </div>

          <p
            ref={briefTextRef}
            id="brief"
            className="font-display text-[clamp(1.4rem,2.5vw,2.3rem)] font-medium leading-[1.15] tracking-[-0.03em]"
          >
            {briefSentence}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <CtaButton
              id="go"
              href={sendHref}
              label="Send this brief"
              variant="light-soft"
              className="m-0 self-start"
              onClick={() => {
                void handleCopy(false);
              }}
            />
            <button
              type="button"
              id="copy-btn"
              onClick={() => void handleCopy(true)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-[7px] rounded-full border px-4 py-[10px] text-[13.5px] font-medium text-white transition-all duration-250",
                copiedBtn
                  ? "border-white bg-white/24"
                  : "border-white/36 bg-white/8 hover:border-white hover:bg-white/20"
              )}
            >
              <LucideIcon name={copiedBtn ? "check" : "copy"} size={14} />
              <span>{copiedBtn ? "Copied" : "Copy brief"}</span>
            </button>
            <span
              id="copied"
              role="status"
              aria-live="polite"
              className={cn(
                "text-[14px] text-white/88 transition-opacity duration-250",
                copiedBanner ? "opacity-100" : "opacity-0"
              )}
            >
              Brief copied to clipboard
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
