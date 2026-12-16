"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { useSmoothScroll } from "./useSmoothScroll";

export function useSectionReveals(scopeRef: RefObject<HTMLElement | null>) {
  const { reducedMotion, canHover } = useSmoothScroll();

  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      gsap.utils.toArray<HTMLElement>("h2.big").forEach((heading) => {
        const innerSpans = heading.querySelectorAll(".mask > span");
        if (!innerSpans.length) return;
        gsap.from(innerSpans, {
          yPercent: 115,
          duration: 0.95,
          stagger: 0.045,
          ease: "power4.out",
          scrollTrigger: { trigger: heading, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".lbl").forEach((label) => {
        gsap.from(label, {
          x: -20,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: label, start: "top 92%", once: true },
        });
      });

      gsap.utils
        .toArray<HTMLElement>(".sheet-dark, .sheet-light, .cta-big")
        .forEach((sheet) => {
          gsap.to(sheet, {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sheet,
              start: "top 80%",
              end: "top top",
              scrub: true,
            },
          });
        });

      const ctaBigBtn = root.querySelector(".cta-big .cta");
      if (ctaBigBtn) {
        gsap.from(ctaBigBtn, {
          scale: 0.75,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".cta-big", start: "top 84%", once: true },
        });
      }

      const footerTargets = root.querySelectorAll(
        "footer .ft-top, footer .ft-cols li, footer .ft-cols h4"
      );
      if (footerTargets.length) {
        gsap.from(footerTargets, {
          y: 20,
          opacity: 0,
          stagger: 0.025,
          duration: 0.55,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "footer", start: "top 90%", once: true },
        });
      }

      if (canHover) {
        const magnetTargets = root.querySelectorAll<HTMLElement>(
          ".cta:not(.nav-cta), .pill, .pill-link, .poster-pill"
        );
        magnetTargets.forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3.out" });
          const onMove = (e: MouseEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * 0.17);
            yTo((e.clientY - r.top - r.height / 2) * 0.25);
          };
          const onLeave = () => {
            gsap.killTweensOf(el, "x,y");
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.55,
              ease: "elastic.out(1, 0.4)",
            });
          };
          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            gsap.killTweensOf(el, "x,y");
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          });
        });
      }
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [scopeRef, reducedMotion, canHover]);
}
