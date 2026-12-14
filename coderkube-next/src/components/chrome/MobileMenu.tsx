"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { PageRouteKey } from "@/types/site";
import { getMobileLinks } from "@/data/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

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
  const links = getMobileLinks(route);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      if (!open) return;
    }

    lockScroll(open);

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
    "font-medium text-[clamp(2rem,8.5vw,3.4rem)] leading-[1.2] tracking-[-0.04em] transition-colors hover:text-accent";

  return (
    <div
      id="menu"
      ref={menuRef}
      aria-hidden={!open}
      inert={!open || undefined}
      className="fixed inset-0 z-40 flex flex-col justify-center gap-[6px] bg-paper px-[8vw] [clip-path:circle(0%_at_calc(100%-60px)_40px)] invisible"
    >
      {links.map((item) =>
        item.href.startsWith("#") ? (
          <a key={item.label} href={item.href} onClick={onClose} className={linkCls}>
            {item.label}
          </a>
        ) : (
          <Link key={item.label} href={item.href} onClick={onClose} className={linkCls}>
            {item.label}
          </Link>
        )
      )}
    </div>
  );
}
