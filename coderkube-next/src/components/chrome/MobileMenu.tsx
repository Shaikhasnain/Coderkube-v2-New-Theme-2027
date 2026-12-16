"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { PageRouteKey } from "@/types/site";
import { getMobileLinks } from "@/data/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/utils/cn";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { RollText } from "@/components/ui/RollText";

interface MobileMenuProps {
  route: PageRouteKey;
  open: boolean;
  onClose: () => void;
  burgerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  route,
  open,
  onClose,
  burgerRef,
}: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(false);
  const { reducedMotion, lockScroll } = useSmoothScroll();
  const [servicesExpanded, setServicesExpanded] = useState(false);

  const links = getMobileLinks(route);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      if (!open) return;
    }

    lockScroll(open);
    if (!open) {
      setServicesExpanded(false);
    }

    if (reducedMotion) {
      el.style.visibility = open ? "visible" : "hidden";
      el.style.clipPath = open
        ? "circle(150% at calc(100% - 60px) 40px)"
        : "circle(0% at calc(100% - 60px) 40px)";
      return;
    }

    if (open) {
      gsap.set(el, { visibility: "visible" });
    }

    gsap.to(el, {
      clipPath: open
        ? "circle(150% at calc(100% - 60px) 40px)"
        : "circle(0% at calc(100% - 60px) 40px)",
      duration: 0.75,
      ease: "power4.inOut",
      onComplete: () => {
        if (!open) gsap.set(el, { visibility: "hidden" });
      },
    });
  }, [open, reducedMotion, lockScroll]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        onClose();
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, burgerRef]);

  const linkCls =
    "nav-mob-link inline-flex items-center font-medium text-[clamp(1.85rem,7.2vw,3.1rem)] leading-[1.2] tracking-[-0.04em] transition-colors duration-300";

  return (
    <div
      id="menu"
      ref={menuRef}
      aria-hidden={!open}
      inert={!open || undefined}
      className="fixed inset-0 z-40 flex flex-col justify-center gap-[6px] overflow-y-auto bg-paper px-[8vw] py-24 [clip-path:circle(0%_at_calc(100%-60px)_40px)] invisible"
    >
      {links.map((item) => {
        const isCurrent = item.routeKey === route;
        const activeCls = isCurrent ? "text-accent" : "text-ink";
        const content = (
          <RollText label={item.label} cloneClassName="text-accent" />
        );

        if (item.subItems?.length) {
          return (
            <div key={item.label} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4">
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={onClose}
                  className={cn(linkCls, activeCls)}
                >
                  {content}
                </Link>
                <button
                  type="button"
                  aria-expanded={servicesExpanded}
                  aria-controls="mob-services-list"
                  aria-label="Toggle services submenu"
                  onClick={() => setServicesExpanded((prev) => !prev)}
                  className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/16 bg-white/75 text-ink transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white active:scale-95"
                >
                  <LucideIcon
                    name="chevron-down"
                    size={18}
                    className={cn(
                      "transition-transform duration-300",
                      servicesExpanded && "rotate-180"
                    )}
                  />
                </button>
              </div>

              <div
                id="mob-services-list"
                hidden={!servicesExpanded}
                className="mb-2 grid grid-cols-2 gap-x-4 gap-y-2 rounded-[18px] border border-ink/12 bg-white/70 p-3.5 max-[540px]:grid-cols-1"
              >
                {item.subItems.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={onClose}
                    className="flex items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-[14px] font-medium text-ink transition-all duration-200 hover:translate-x-0.5 hover:bg-white hover:text-accent"
                  >
                    <span className="text-[11px] font-semibold text-accent tabular-nums">
                      {sub.number}
                    </span>
                    <span className="truncate">{sub.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        }

        return item.href.startsWith("#") ? (
          <a
            key={item.label}
            href={item.href}
            aria-current={isCurrent ? "page" : undefined}
            onClick={onClose}
            className={cn(linkCls, activeCls)}
          >
            {content}
          </a>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            aria-current={isCurrent ? "page" : undefined}
            onClick={onClose}
            className={cn(linkCls, activeCls)}
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}
