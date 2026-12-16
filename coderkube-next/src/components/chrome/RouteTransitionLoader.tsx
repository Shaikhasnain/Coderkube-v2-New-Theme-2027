"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { BrandCube } from "@/components/ui/BrandCube";

const BLADE_COUNT = 5;

type CkWindow = Window & {
  __ckSpaNav?: boolean;
};

export function RouteTransitionLoader() {
  const pathname = usePathname();
  const router = useRouter();
  const { reducedMotion } = useSmoothScroll();

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const bladesRef = useRef<Array<HTMLDivElement | null>>([]);
  const markRef = useRef<HTMLDivElement | null>(null);
  const slashRef = useRef<HTMLElement | null>(null);

  const prevPathnameRef = useRef<string>(pathname);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const failsafeTimerRef = useRef<number | null>(null);
  const phaseRef = useRef<"idle" | "entering" | "closed" | "exiting">("idle");

  const [visible, setVisible] = useState(false);

  const clearFailsafe = useCallback(() => {
    if (failsafeTimerRef.current !== null) {
      window.clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
  }, []);

  const runExitReveal = useCallback(() => {
    clearFailsafe();
    if (reducedMotion) {
      phaseRef.current = "idle";
      setVisible(false);
      return;
    }

    const blades = bladesRef.current.filter(Boolean) as HTMLDivElement[];
    const mark = markRef.current;
    if (!blades.length) {
      phaseRef.current = "idle";
      setVisible(false);
      return;
    }

    phaseRef.current = "exiting";
    activeTlRef.current?.kill();

    const tl = gsap.timeline({
      onStart: () => {
        window.dispatchEvent(new CustomEvent("ck:shutter-peel"));
      },
      onComplete: () => {
        phaseRef.current = "idle";
        setVisible(false);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      },
    });

    if (mark) {
      tl.to(mark, {
        y: -16,
        opacity: 0,
        scale: 0.94,
        duration: 0.2,
        ease: "power3.in",
      });
    }

    gsap.set(blades, { transformOrigin: "top center" });
    tl.to(
      blades,
      {
        scaleY: 0,
        duration: 0.48,
        stagger: { amount: 0.16, from: "start" },
        ease: "power4.inOut",
      },
      mark ? 0.08 : 0
    );

    activeTlRef.current = tl;
  }, [reducedMotion, clearFailsafe]);

  const startShutterNavigate = useCallback(
    (targetUrl: string) => {
      if (reducedMotion) {
        router.push(targetUrl);
        return;
      }

      clearFailsafe();
      (window as CkWindow).__ckSpaNav = true;
      phaseRef.current = "entering";
      setVisible(true);
      router.prefetch(targetUrl);

      failsafeTimerRef.current = window.setTimeout(() => {
        if (phaseRef.current === "entering" || phaseRef.current === "closed") {
          runExitReveal();
        }
      }, 1600);

      requestAnimationFrame(() => {
        const blades = bladesRef.current.filter(Boolean) as HTMLDivElement[];
        const mark = markRef.current;
        const slash = slashRef.current;
        if (!blades.length) {
          router.push(targetUrl);
          return;
        }

        activeTlRef.current?.kill();
        gsap.set(blades, { scaleY: 0, transformOrigin: "bottom center" });
        if (mark) gsap.set(mark, { y: 14, opacity: 0, scale: 0.96 });
        if (slash) gsap.set(slash, { scaleY: 0, transformOrigin: "bottom center" });

        const tl = gsap.timeline({
          onComplete: () => {
            phaseRef.current = "closed";
            router.push(targetUrl);
          },
        });

        tl.to(blades, {
          scaleY: 1,
          duration: 0.34,
          stagger: { amount: 0.12, from: "start" },
          ease: "power4.inOut",
        });

        if (mark) {
          tl.to(
            mark,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.24,
              ease: "power3.out",
            },
            0.25
          );
        }

        if (slash) {
          tl.to(
            slash,
            {
              scaleY: 1,
              duration: 0.2,
              ease: "power3.out",
            },
            0.27
          );
        }

        activeTlRef.current = tl;
      });
    },
    [reducedMotion, router, clearFailsafe, runExitReveal]
  );

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (
        reducedMotion ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let resolved: URL;
      try {
        resolved = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (resolved.origin !== window.location.origin) return;
      if (resolved.pathname === window.location.pathname) return;

      event.preventDefault();
      startShutterNavigate(`${resolved.pathname}${resolved.search}${resolved.hash}`);
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, [reducedMotion, startShutterNavigate]);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (reducedMotion) return;

    if (phaseRef.current === "closed" || phaseRef.current === "entering") {
      const raf = requestAnimationFrame(() => {
        runExitReveal();
      });
      return () => cancelAnimationFrame(raf);
    }

    // Handles browser Back/Forward (popstate) cleanly with an instant-closed -> peel reveal
    (window as CkWindow).__ckSpaNav = true;
    setVisible(true);
    requestAnimationFrame(() => {
      const blades = bladesRef.current.filter(Boolean) as HTMLDivElement[];
      const mark = markRef.current;
      if (blades.length) {
        gsap.set(blades, { scaleY: 1, transformOrigin: "top center" });
      }
      if (mark) {
        gsap.set(mark, { y: 0, opacity: 1, scale: 1 });
      }
      runExitReveal();
    });
  }, [pathname, reducedMotion, runExitReveal]);

  useEffect(() => {
    return () => {
      clearFailsafe();
      activeTlRef.current?.kill();
    };
  }, [clearFailsafe]);

  if (!visible) return null;

  return (
    <div
      ref={wrapRef}
      id="route-loader"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[98]"
    >
      <div className="grid h-full w-full grid-cols-5">
        {Array.from({ length: BLADE_COUNT }, (_, idx) => (
          <div
            key={idx}
            ref={(el) => {
              bladesRef.current[idx] = el;
            }}
            style={{ transform: "scaleY(0)" }}
            className="relative h-full w-full border-r border-white/[0.06] bg-ink last:border-r-0 will-change-transform"
          >
            <span className="absolute inset-x-0 top-0 h-[2px] bg-accent" />
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />
          </div>
        ))}
      </div>

      <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
        <div
          ref={markRef}
          style={{ opacity: 0 }}
          className="flex items-baseline gap-1 select-none"
        >
          <span className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold tracking-[-0.045em] text-white">
            CoderKube
          </span>
          <span
            ref={slashRef}
            className="ml-1 inline-flex items-center [--cube-top:#5CB2E1] [--cube-side:#178BCC]"
          >
            <BrandCube className="h-[clamp(1.7rem,3.6vw,2.75rem)] w-[clamp(1.7rem,3.6vw,2.75rem)] -mt-[0.18em]" />
          </span>
        </div>
      </div>
    </div>
  );
}
