"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PageRouteKey } from "@/types/site";
import { getNavLinks } from "@/data/site";
import { cn } from "@/utils/cn";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/RollText";

interface NavbarProps {
  route: PageRouteKey;
  menuOpen: boolean;
  onToggleMenu: () => void;
  burgerRef: React.RefObject<HTMLButtonElement | null>;
  heroDark?: boolean;
}

type PopoverEl = HTMLDivElement & {
  showPopover?: (options?: { source?: HTMLElement }) => void;
  hidePopover?: () => void;
};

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

  const dropdownWrapRef = useRef<HTMLLIElement | null>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<PopoverEl | null>(null);
  const hoverPreviewRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isPill, setIsPill] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const links = getNavLinks();
  const homeLogoHref = route === "home" ? "#top" : "/";
  const quoteHref = route === "home" ? "#quote" : "/#quote";

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const positionPopoverFallback = useCallback(() => {
    const trigger = dropdownTriggerRef.current;
    const popover = popoverRef.current;
    if (!trigger || !popover) return;
    if (typeof CSS !== "undefined" && CSS.supports?.("position-area", "block-end")) {
      popover.style.top = "";
      popover.style.left = "";
      return;
    }
    const trigRect = trigger.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const width = popRect.width || Math.min(640, window.innerWidth - 32);
    const height = popRect.height || 360;
    const pad = 16;

    let left = trigRect.left + trigRect.width / 2 - width / 2;
    left = Math.max(pad, Math.min(left, window.innerWidth - width - pad));

    let top = trigRect.bottom + 14;
    if (top + height > window.innerHeight - pad) {
      top = Math.max(pad, trigRect.top - height - 10);
    }
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }, []);

  const openServicesPopover = useCallback(
    (asPreview: boolean) => {
      clearCloseTimer();
      const pop = popoverRef.current;
      const trig = dropdownTriggerRef.current;
      if (!pop || !trig) return;

      hoverPreviewRef.current = asPreview;
      try {
        if (typeof pop.showPopover === "function" && !pop.matches(":popover-open")) {
          pop.showPopover({ source: trig });
        }
      } catch {
        setServicesOpen(true);
      }
      positionPopoverFallback();
    },
    [clearCloseTimer, positionPopoverFallback]
  );

  const closeServicesPopover = useCallback(() => {
    clearCloseTimer();
    hoverPreviewRef.current = false;
    const pop = popoverRef.current;
    if (!pop) return;
    try {
      if (typeof pop.hidePopover === "function" && pop.matches(":popover-open")) {
        pop.hidePopover();
      } else {
        setServicesOpen(false);
      }
    } catch {
      setServicesOpen(false);
    }
  }, [clearCloseTimer]);

  useEffect(() => {
    const pop = popoverRef.current;
    if (!pop) return;

    const onToggle = (event: Event) => {
      const nextOpen = (event as Event & { newState?: string }).newState === "open";
      setServicesOpen(nextOpen);
      if (!nextOpen) {
        hoverPreviewRef.current = false;
      } else {
        requestAnimationFrame(positionPopoverFallback);
      }
    };

    pop.addEventListener("toggle", onToggle);
    return () => pop.removeEventListener("toggle", onToggle);
  }, [positionPopoverFallback]);

  useEffect(() => {
    if (!servicesOpen) return;
    const syncPos = () => {
      if (window.innerWidth <= 1040) {
        closeServicesPopover();
        return;
      }
      positionPopoverFallback();
    };
    window.addEventListener("resize", syncPos);
    window.addEventListener("scroll", syncPos, { passive: true });
    return () => {
      window.removeEventListener("resize", syncPos);
      window.removeEventListener("scroll", syncPos);
    };
  }, [servicesOpen, closeServicesPopover, positionPopoverFallback]);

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

    let darkZones = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"], .cta-big')
    );
    let prevScrolled = false;
    let prevPill = false;
    let prevDark = heroDark;
    let scrollRaf = 0;

    const syncNav = () => {
      const sy = window.scrollY;
      const scrolled = sy > 16;
      const pill = window.innerWidth > 1040 && sy > 60;
      if (scrolled !== prevScrolled) {
        prevScrolled = scrolled;
        setIsScrolled(scrolled);
      }
      if (pill !== prevPill) {
        prevPill = pill;
        setIsPill(pill);
      }

      let dark = heroDark;
      const midY = 44;
      for (let i = 0; i < darkZones.length; i++) {
        const rect = darkZones[i].getBoundingClientRect();
        if (rect.top < midY && rect.bottom > midY) {
          dark = true;
          break;
        }
      }
      if (dark !== prevDark) {
        prevDark = dark;
        setOnDark(dark);
      }
    };

    const scheduleSyncNav = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        syncNav();
      });
    };

    measureNav();
    syncNav();

    const onResize = () => {
      darkZones = Array.from(
        document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"], .cta-big')
      );
      measureNav();
      syncNav();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", scheduleSyncNav, { passive: true });
    document.fonts?.ready.then(() => {
      darkZones = Array.from(
        document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"], .cta-big')
      );
      measureNav();
      syncNav();
    });

    return () => {
      window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", scheduleSyncNav);
      clearCloseTimer();
    };
  }, [heroDark, route, clearCloseTimer]);

  return (
    <nav
      ref={navRef}
      id="main-nav"
      aria-label="Primary"
      data-nav
      className={cn(
        "nav fixed top-[env(safe-area-inset-top,0px)] left-0 right-0 z-50 pointer-events-none transition-colors duration-350",
        isScrolled && "is-scrolled",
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
            className="logo relative z-1 inline-flex flex-none items-center whitespace-nowrap text-[20px] font-semibold tracking-[-0.04em]"
            href={homeLogoHref}
          >
            CoderKube
            <BrandCube variant="wordmark" />
          </a>
        ) : (
          <Link
            ref={logoRef}
            className="logo relative z-1 inline-flex flex-none items-center whitespace-nowrap text-[20px] font-semibold tracking-[-0.04em]"
            href={homeLogoHref}
          >
            CoderKube
            <BrandCube variant="wordmark" />
          </Link>
        )}

        <div
          ref={rightRef}
          className="nav-right relative z-1 flex items-center gap-[clamp(12px,1.5vw,22px)]"
        >
          <ul className="flex list-none items-center gap-[clamp(11px,1.3vw,20px)] text-[14px] max-[1040px]:hidden">
            {links.map((item) => {
              const isCurrent = item.routeKey === route;
              const isHash = item.href.startsWith("#");
              const linkCls =
                "nav-top-link relative inline-flex items-center py-1 whitespace-nowrap";

              if (item.subItems?.length) {
                return (
                  <li
                    key={item.label}
                    ref={dropdownWrapRef}
                    className="relative flex items-center gap-[3px]"
                    onPointerEnter={(e) => {
                      if (
                        e.pointerType !== "touch" &&
                        window.matchMedia("(hover: hover)").matches
                      ) {
                        openServicesPopover(true);
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== "touch" && hoverPreviewRef.current) {
                        clearCloseTimer();
                        closeTimerRef.current = window.setTimeout(() => {
                          if (hoverPreviewRef.current) {
                            closeServicesPopover();
                          }
                        }, 110);
                      }
                    }}
                    onBlur={(e) => {
                      const next = e.relatedTarget as Node | null;
                      if (
                        next &&
                        !dropdownWrapRef.current?.contains(next) &&
                        !popoverRef.current?.contains(next)
                      ) {
                        closeServicesPopover();
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={linkCls}
                    >
                      <RollText label={item.label} />
                    </Link>

                    <button
                      ref={dropdownTriggerRef}
                      type="button"
                      popoverTarget="services-popover"
                      aria-expanded={servicesOpen}
                      aria-controls="services-popover"
                      aria-label="Toggle services submenu"
                      onClick={(e) => {
                        if (hoverPreviewRef.current && servicesOpen) {
                          e.preventDefault();
                          hoverPreviewRef.current = false;
                          positionPopoverFallback();
                        }
                      }}
                      className={cn(
                        "nav-dropdown-trigger inline-grid h-5 w-5 cursor-pointer place-items-center rounded-full transition-colors duration-250",
                        isCurrent
                          ? "text-accent"
                          : isPill && onDark
                            ? "text-white/75 hover:bg-white/10 hover:text-white"
                            : "text-mute hover:bg-tint-blue-soft hover:text-accent"
                      )}
                    >
                      <LucideIcon
                        name="chevron-down"
                        size={13}
                        className={cn(
                          "transition-transform duration-300",
                          servicesOpen && "rotate-180"
                        )}
                      />
                    </button>

                    <div
                      id="services-popover"
                      ref={popoverRef}
                      {...({ popover: "auto" } as React.HTMLAttributes<HTMLDivElement>)}
                      className={cn(
                        "nav-popover w-[min(650px,calc(100vw-32px))]",
                        onDark && "is-dark"
                      )}
                    >
                      <div
                        className={cn(
                          "flex items-center justify-between gap-4 border-b px-5 py-3.5",
                          onDark ? "border-white/12" : "border-line"
                        )}
                      >
                        <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em]">
                          <BrandCube className="h-[10px] w-[10px] shrink-0" />
                          <span className={onDark ? "text-white/75" : "text-mute"}>
                            Core Services · 08 Disciplines
                          </span>
                        </div>
                        <Link
                          href="/services"
                          onClick={closeServicesPopover}
                          className={cn(
                            "group/all inline-flex items-center gap-1.5 text-[12.5px] font-medium transition-colors",
                            onDark
                              ? "text-accent-soft hover:text-white"
                              : "text-accent hover:text-ink"
                          )}
                        >
                          <RollText label="All Services" />
                          <LucideIcon
                            name="arrow-right"
                            size={13}
                            className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover/all:translate-x-1"
                          />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 p-3">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeServicesPopover}
                            className={cn(
                              "group flex items-start gap-3 rounded-[14px] p-3 transition-colors duration-200",
                              onDark
                                ? "hover:bg-white/[0.08]"
                                : "hover:bg-tint-blue-soft"
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border transition-colors duration-200",
                                onDark
                                  ? "border-white/15 bg-white/[0.06] text-white/85 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                                  : "border-line bg-surface-soft text-ink group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                              )}
                              aria-hidden="true"
                            >
                              <LucideIcon name={sub.icon} size={14} />
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5">
                                <span
                                  className={cn(
                                    "text-[11px] font-medium tabular-nums",
                                    onDark ? "text-accent-soft" : "text-accent"
                                  )}
                                >
                                  {sub.number}
                                </span>
                                <span className="truncate text-[13.5px] font-medium leading-[1.25]">
                                  {sub.label}
                                </span>
                              </span>
                              <span
                                className={cn(
                                  "mt-0.5 block truncate text-[12px] leading-[1.35]",
                                  onDark ? "text-white/60" : "text-mute"
                                )}
                              >
                                {sub.description}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  {isHash ? (
                    <a
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={linkCls}
                    >
                      <RollText label={item.label} />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={linkCls}
                    >
                      <RollText label={item.label} />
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
