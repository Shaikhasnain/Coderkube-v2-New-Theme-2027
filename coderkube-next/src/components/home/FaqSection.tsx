"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FAQ_ITEMS } from "@/data/home";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".faq details", {
        y: 26,
        opacity: 0,
        stagger: 0.06,
        duration: 0.65,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: section, start: "top 86%", once: true },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="faq border-t border-line px-[5vw] py-[clamp(70px,10vh,110px)]"
      id="faq"
    >
      <SectionLabel index="09" title="Questions" />
      <SplitHeading
        text="Good to know before we talk"
        className="mb-[clamp(32px,5vh,56px)] text-[clamp(2.4rem,7vw,7rem)]"
      />

      <div>
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.question}
            open={item.defaultOpen}
            className="border-t border-line py-6 last:border-b"
            onToggle={() => {
              window.setTimeout(() => ScrollTrigger.refresh(), 380);
            }}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.03em] transition-colors duration-300 hover:text-accent [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                className="faq-ic grid h-[30px] w-[30px] flex-none place-items-center transition-transform duration-400 ease-[cubic-bezier(.22,1,.36,1)]"
                aria-hidden="true"
              >
                <LucideIcon name="plus" size={20} />
              </span>
            </summary>
            <p className="max-w-[62ch] pt-3 text-mute">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
