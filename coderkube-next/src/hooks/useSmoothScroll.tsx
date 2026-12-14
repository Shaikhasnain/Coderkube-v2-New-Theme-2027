"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });
}

interface ScrollToOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}

interface SmoothScrollContextValue {
  reducedMotion: boolean;
  canHover: boolean;
  scrollToTarget: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions
  ) => void;
  lockScroll: (locked: boolean) => void;
  refreshScrollTriggers: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  reducedMotion: false,
  canHover: true,
  scrollToTarget: () => {},
  lockScroll: () => {},
  refreshScrollTriggers: () => {},
});

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const [canHover, setCanHover] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({ lerp: 0.09 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToTarget = useCallback(
    (
      target: string | number | HTMLElement,
      options: ScrollToOptions = {}
    ) => {
      const { offset = 0, duration = 1.25, immediate = false } = options;
      const lenis = lenisRef.current;

      if (typeof target === "string" && target.startsWith("#")) {
        const el = document.querySelector<HTMLElement>(target);
        if (!el) return;
        if (lenis && !reducedMotion) {
          lenis.scrollTo(el, { offset, duration, immediate });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({
            top,
            behavior: reducedMotion || immediate ? "auto" : "smooth",
          });
        }
        return;
      }

      if (lenis && !reducedMotion) {
        lenis.scrollTo(target, { offset, duration, immediate });
      } else if (typeof target === "number") {
        window.scrollTo({
          top: target,
          behavior: reducedMotion || immediate ? "auto" : "smooth",
        });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({
          behavior: reducedMotion || immediate ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion]
  );

  const lockScroll = useCallback((locked: boolean) => {
    if (locked) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
    }
  }, []);

  const refreshScrollTriggers = useCallback(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const handleHashClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.hash.length <= 1) return;
      const section = document.querySelector<HTMLElement>(anchor.hash);
      if (!section) return;
      event.preventDefault();
      scrollToTarget(section, { offset: -60, duration: 1.25 });
    };

    document.addEventListener("click", handleHashClick);
    return () => document.removeEventListener("click", handleHashClick);
  }, [scrollToTarget]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    let raf = 0;
    const timer = window.setTimeout(() => {
      raf = window.requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    }, 120);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    let timer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        raf = window.requestAnimationFrame(() => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      }, 80);
    };

    window.addEventListener("load", scheduleRefresh, { once: true });
    window.addEventListener("pageshow", scheduleRefresh);
    if (document.fonts) {
      document.fonts.ready.then(scheduleRefresh);
    }
    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(raf);
      window.removeEventListener("load", scheduleRefresh);
      window.removeEventListener("pageshow", scheduleRefresh);
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      reducedMotion,
      canHover,
      scrollToTarget,
      lockScroll,
      refreshScrollTriggers,
    }),
    [reducedMotion, canHover, scrollToTarget, lockScroll, refreshScrollTriggers]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
