"use client";

import { PageShell } from "@/components/chrome/PageShell";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { WorkIntroHeader } from "./WorkIntroHeader";
import { WorkGallerySection } from "./WorkGallerySection";
import { BuildCraftGrid } from "./BuildCraftGrid";

export function WorkPageClient() {
  return (
    <PageShell route="portfolio" pageClassName="page-work">
      <WorkIntroHeader />

      <main>
        <WorkGallerySection />

        <BuildCraftGrid />

        <BridgeLink
          href="/#quote"
          prompt="Ready to map out your next web or mobile build?"
          emphasis="Next: Build Your Brief"
        />
      </main>
    </PageShell>
  );
}
