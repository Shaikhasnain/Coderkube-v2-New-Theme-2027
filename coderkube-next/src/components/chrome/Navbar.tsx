"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PageRouteKey } from "@/types/site";
import { getNavLinks } from "@/data/site";
import { cn } from "@/utils/cn";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { CtaButton } from "@/components/ui/CtaButton";

interface NavbarProps {
  route: PageRouteKey;
  menuOpen: boolean;
  onToggleMenu: () => void;
  burgerRef: React.RefObject<HTMLButtonElement | null>;
  heroDark?: boolean;
}

export function Navbar({
  route,
  menuOpen,
  onToggleMenu,
  burgerRef,
  heroDark = false,
}: NavbarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  const [isPill, setIsPill] = useState(false);
  const [onDark, setOnDark] = useState(false);

  const links = getNavLinks();
  const homeLogoHref = route === "home" ? "#top" : "/";
  const quoteHref = route === "home" ? "#quote" : "/#quote";

  useEffect(() => {
    const nav = navRef.current;
    const bar = barRef.current;
    const logo = logoRef.current;
    const right = rightRef.current;
    if (!nav || !bar || !logo || !right) return;

    const measureNav = () => {
      if (window.innerWidth <= 1040) return;
      const hadPill = nav.classList.contains("is-pill");
      if (hadPill) nav.classList.remove("is-pill");

      const bw = bar.getBoundingClientRect().width;
      const lw = logo.getBoundingClientRect().width;
      const rw = right.getBoundingClientRect().width;
      const pillW = Math.min(bw, Math.round(lw + rw + 68));
      const dl = Math.round((bw - pillW) / 2 + 22);
      const dr = -Math.round((bw - pillW) / 2 + 8);

      bar.style.setProperty("--pill-w", `${pillW}px`);
      bar.style.setProperty("--pill-dl", `${dl}px`);
      bar.style.setProperty("--pill-dr", `${dr}px`);

      if (hadPill) nav.classList.add("is-pill");
    };

    const syncNav = () => {
      const pill = window.innerWidth > 1040 && window.scrollY > 60;
      setIsPill(pill);

      if (!pill) {
        setOnDark(false);
        return;
      }

      let dark = heroDark;
      const darkZones = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"], .cta-big'
      );
      const midY = 44;
      darkZones.forEach((zone) => {
        const rect = zone.getBoundingClientRect();
        if (rect.top < midY && rect.bottom > midY) {
          dark = true;
        }
      });
      setOnDark(dark);
    };

    measureNav();
    syncNav();

    const onResize = () => {
      measureNav();
      syncNav();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", syncNav, { passive: true });
    document.fonts?.ready.then(() => {
      measureNav();
      syncNav();
    });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", syncNav);
    };
  }, [heroDark]);

  return (
    <nav
      ref={navRef}
      id="main-nav"
      aria-label="Primary"
      data-nav
      className={cn(
        "nav fixed top-[env(safe-area-inset-top,0px)] left-0 right-0 z-50 pointer-events-none transition-colors duration-350",
        isPill && "is-pill",
        onDark && "on-dark"
      )}
    >
      <div
        ref={barRef}
        className="nav-bar pointer-events-auto relative mx-[5vw] flex h-[74px] items-center justify-between gap-6"
      >
        {route === "home" ? (
          <a
            ref={logoRef}
            className="logo relative z-1 flex-none whitespace-nowrap text-[20px] font-semibold tracking-[-0.04em]"
            href={homeLogoHref}
          >
            CoderKube<sup className="ml-[2px] text-[1em] font-semibold text-ember">/</sup>
          </a>
        ) : (
          <Link
            ref={logoRef}
            className="logo relative z-1 flex-none whitespace-nowrap text-[20px] font-semibold tracking-[-0.04em]"
            href={homeLogoHref}
          >
            CoderKube<sup className="ml-[2px] text-[1em] font-semibold text-ember">/</sup>
          </Link>
        )}

        <div
          ref={rightRef}
          className="nav-right relative z-1 flex items-center gap-[clamp(12px,1.5vw,22px)]"
        >
          <ul className="flex list-none gap-[clamp(10px,1.25vw,19px)] text-[14px] max-[1040px]:hidden">
            {links.map((item) => {
              const isCurrent = item.routeKey === route;
              const isHash = item.href.startsWith("#");
              const linkCls = "relative py-1 whitespace-nowrap";
              return (
                <li key={item.label}>
                  {isHash ? (
                    <a
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={linkCls}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={linkCls}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <CtaButton
            href={quoteHref}
            label="Get a quote"
            compact
            className="nav-cta max-[1040px]:hidden"
          />

          <button
            ref={burgerRef}
            id="bg"
            type="button"
            className="nav-burger hidden max-[1040px]:inline-flex h-[42px] cursor-pointer items-center gap-[10px] rounded-full border border-line bg-white/90 pr-[6px] pl-4 text-[14px] font-medium transition-colors duration-300"
            aria-expanded={menuOpen}
            aria-controls="menu"
            aria-label="Toggle menu"
            onClick={onToggleMenu}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span
              className="relative grid h-[30px] w-[30px] place-items-center rounded-full bg-ink text-white"
              aria-hidden="true"
            >
              <LucideIcon
                name="menu"
                size={15}
                className="ico-menu absolute transition-all duration-300"
              />
              <LucideIcon
                name="x"
                size={15}
                className="ico-close absolute opacity-0 rotate-[-90deg] scale-[0.6] transition-all duration-300"
              />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
