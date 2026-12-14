"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

interface BridgeLinkProps {
  href: string;
  prompt: string;
  emphasis: string;
}

export function BridgeLink({ href, prompt, emphasis }: BridgeLinkProps) {
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const link = linkRef.current;
    const path = pathRef.current;
    if (!link || !path) return;

    const len = Math.ceil(path.getTotalLength());
    path.style.strokeDasharray = String(len);

    if (reducedMotion) {
      path.style.strokeDashoffset = "0";
      return;
    }

    path.style.strokeDashoffset = String(len);
    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: link,
          start: "top 88%",
          end: "top 35%",
          scrub: true,
        },
      });
    }, link);

    return () => ctx.revert();
  }, [reducedMotion]);

  const cls =
    "bridge group flex items-center justify-between gap-x-6 gap-y-5 border-t border-line px-[5vw] py-[clamp(36px,5.5vh,66px)] text-ink max-[600px]:flex-wrap max-[600px]:gap-3";

  const inner = (
    <>
      <p className="font-display max-w-[18em] text-[clamp(1.35rem,2.7vw,2.35rem)] font-medium leading-[1.14] tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-ember">
        {prompt}
      </p>
      <em className="font-handwritten ml-auto -rotate-[1.5deg] whitespace-nowrap px-1 py-0.5 text-[clamp(1.12rem,1.45vw,1.42rem)] font-semibold not-italic leading-[1.15] tracking-[0.01em] text-accent transition-all duration-350 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-[3px] group-hover:rotate-0 group-hover:text-ember max-[600px]:ml-0">
        {emphasis}
      </em>
      <svg
        className="bridge-svg h-auto w-[min(76px,14vw)] shrink-0 overflow-visible transition-transform duration-400 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1 max-[600px]:ml-auto max-[600px]:w-[64px]"
        viewBox="0 0 84 26"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M4 15 Q42 5 78 14.5 M72.6 7.3 L78 14.5 L69.7 18"
        />
      </svg>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a ref={linkRef} className={cls} href={href}>
        {inner}
      </a>
    );
  }

  return (
    <Link ref={linkRef} className={cls} href={href}>
      {inner}
    </Link>
  );
}
