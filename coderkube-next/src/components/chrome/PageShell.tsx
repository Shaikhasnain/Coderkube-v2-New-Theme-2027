"use client";

import { useCallback, useRef, useState } from "react";
import type { PageRouteKey } from "@/types/site";
import { CLOSING_DARK_MARQUEE } from "@/data/site";
import { useSectionReveals } from "@/hooks/useSectionReveals";
import { cn } from "@/utils/cn";
import { NoiseOverlay } from "./NoiseOverlay";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { ScrollIndicator } from "./ScrollIndicator";
import { Navbar } from "./Navbar";
import { MobileMenu } from "./MobileMenu";
import { ContactCtaCanvas } from "./ContactCtaCanvas";
import { Marquee } from "./Marquee";
import { Footer } from "./Footer";

interface PageShellProps {
  route: PageRouteKey;
  pageClassName:
    | "page-home"
    | "page-company"
    | "page-australia"
    | "page-portfolio"
    | "page-case-studies"
    | "page-services"
    | "page-hire-developers"
    | "page-career"
    | "page-blogs"
    | "page-contact-us"
    | "page-legal"
    | "page-site-map"
    | "page-work";
  heroDark?: boolean;
  children: React.ReactNode;
}

export function PageShell({
  route,
  pageClassName,
  heroDark = false,
  children,
}: PageShellProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useSectionReveals(shellRef);

  return (
    <div ref={shellRef} className={cn(pageClassName)}>
      <NoiseOverlay />
      <ScrollIndicator route={route} heroDark={heroDark} />
      <Navbar
        route={route}
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        burgerRef={burgerRef}
        heroDark={heroDark}
      />
      <ScrollProgressBar />
      <MobileMenu
        route={route}
        open={menuOpen}
        onClose={closeMenu}
        burgerRef={burgerRef}
      />
      {children}
      <ContactCtaCanvas />
      <Marquee
        items={CLOSING_DARK_MARQUEE}
        speedDirection={-1}
        variant="dark"
      />
      <Footer />
    </div>
  );
}
