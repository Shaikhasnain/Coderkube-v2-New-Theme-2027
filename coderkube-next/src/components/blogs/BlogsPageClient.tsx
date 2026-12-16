"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HOME_TOP_MARQUEE } from "@/data/site";
import { BLOG_ARTICLES, type BlogTopicKey } from "@/data/blogs";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { usePagination } from "@/hooks/usePagination";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import {
  ViewModeToggle,
  type ShowcaseViewMode,
} from "@/components/ui/ViewModeToggle";
import { Pagination } from "@/components/ui/Pagination";
import { CtaButton } from "@/components/ui/CtaButton";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";
import { BlogCardCover } from "./BlogCardCover";

const TOPIC_OPTIONS: Array<FilterBarOption<BlogTopicKey>> = [
  { key: "all", label: "All (15)" },
  { key: "engineering", label: "Engineering" },
  { key: "architecture", label: "Architecture" },
  { key: "uiux", label: "UI/UX Design" },
];

function getMosaicSpan(idx: number, count: number): string {
  if (count === 1) return "col-span-12";
  if (count === 2) {
    return idx === 0
      ? "col-span-7 max-[860px]:col-span-12"
      : "col-span-5 max-[860px]:col-span-12";
  }
  if (count === 3) {
    return "col-span-4 max-[980px]:col-span-6 max-[620px]:col-span-12";
  }

  const slot = idx % 5;
  const pairIndex = Math.floor(idx / 5);
  if (slot === 0) {
    return pairIndex % 2 === 0
      ? "col-span-7 max-[980px]:col-span-12"
      : "col-span-5 max-[980px]:col-span-12";
  }
  if (slot === 1) {
    return pairIndex % 2 === 0
      ? "col-span-5 max-[980px]:col-span-12"
      : "col-span-7 max-[980px]:col-span-12";
  }
  return "col-span-4 max-[980px]:col-span-6 max-[620px]:col-span-12";
}

export function BlogsPageClient() {
  const { canHover } = useSmoothScroll();
  const [topic, setTopic] = useState<BlogTopicKey>("all");
  const [viewMode, setViewMode] = useState<ShowcaseViewMode>("mosaic");

  const visibleArticles = useMemo(
    () =>
      BLOG_ARTICLES.filter(
        (article) => topic === "all" || article.topic === topic
      ),
    [topic]
  );

  const {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
    resetPage,
  } = usePagination(visibleArticles, {
    pageSize: 12,
    scrollTarget: "#articles",
  });

  return (
    <PageShell route="blogs" pageClassName="page-blogs">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,80px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Editorial Insights · Web Engineering, SaaS &amp; Product UX
          </StatusMeta>
          <BreadcrumbPill currentLabel="Blogs" />
        </div>

        <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <SectionLabel index="01" title="Blogs & Insights" className="mb-3" />
            <h1 className="big max-w-[14ch] text-[clamp(2.8rem,6.4vw,6.2rem)] font-medium leading-[1] tracking-[-0.048em]">
              News &amp; Insights
              <BrandCube variant="headline" />
            </h1>
          </div>
          <div className="flex max-w-[38ch] flex-col items-start gap-4">
            <p className="text-[16px] leading-[1.55] text-mute">
              Articles, architecture methods, and engineering playbooks from our
              product design and development team since 2015.
            </p>
            <CtaButton href="/contact-us" label="Discuss a topic" />
          </div>
        </div>
      </header>

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <section
          id="articles"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(62px,9vh,104px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(28px,4.4vh,46px)] flex flex-wrap items-center justify-between gap-4 border-b border-white/14 pb-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-white/52">
                Category
              </span>
              <FilterBar
                options={TOPIC_OPTIONS}
                activeKey={topic}
                onSelect={(next) => {
                  setTopic(next);
                  resetPage();
                }}
                ariaLabel="Filter articles by topic"
                variant="pills-dark"
              />
              <span className="text-[13px] text-white/50 tabular-nums">
                {visibleArticles.length}{" "}
                {visibleArticles.length === 1 ? "article" : "articles"}
              </span>
            </div>

            <ViewModeToggle
              mode={viewMode}
              onChange={(next) => setViewMode(next)}
              variant="dark"
            />
          </div>

          <div
            id="topics"
            className={cn(
              viewMode === "mosaic"
                ? "grid grid-cols-12 gap-x-[clamp(18px,2vw,26px)] gap-y-[clamp(32px,4.8vh,54px)]"
                : "grid grid-cols-3 gap-x-[clamp(18px,2vw,26px)] gap-y-[clamp(32px,4.8vh,52px)] max-[1020px]:grid-cols-2 max-[640px]:grid-cols-1"
            )}
          >
            {paginatedItems.map((article, idx) => {
              const slot = idx % 5;
              const pairIndex = Math.floor(idx / 5);
              const isMosaicWide =
                viewMode === "mosaic" &&
                ((slot === 0 && pairIndex % 2 === 0) ||
                  (slot === 1 && pairIndex % 2 === 1)) &&
                paginatedItems.length !== 3;

              return (
                <article
                  key={article.id}
                  className={cn(
                    "group min-w-0",
                    viewMode === "mosaic" &&
                      getMosaicSpan(idx, paginatedItems.length)
                  )}
                >
                  <Link href={article.href} className="block">
                    <BlogCardCover
                      article={article}
                      index={idx}
                      featuredWide={isMosaicWide}
                      className={cn(
                        "card-interactive",
                        viewMode === "mosaic"
                          ? slot < 2 && paginatedItems.length !== 3
                            ? "h-[clamp(270px,30vw,390px)] max-[640px]:h-[260px]"
                            : "h-[clamp(230px,22vw,300px)] max-[640px]:h-[250px]"
                          : "h-[clamp(230px,21vw,280px)]"
                      )}
                    />

                    <div className="pt-4">
                      <div className="mb-2 flex items-center gap-2 text-[12.5px] text-white/58">
                        <span>{article.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-accent-soft">
                          Article {article.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.topicLabel}</span>
                      </div>
                      <h2
                        className={cn(
                          "font-display font-medium leading-[1.18] tracking-[-0.032em] text-white transition-colors duration-250 group-hover:text-accent-soft",
                          isMosaicWide
                            ? "max-w-[26ch] text-[clamp(1.35rem,2.1vw,1.85rem)]"
                            : "text-[clamp(1.15rem,1.65vw,1.42rem)]"
                        )}
                      >
                        {article.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 max-w-[54ch] text-[14px] leading-[1.55] text-white/62">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            startItem={startItem}
            endItem={endItem}
            itemLabel="articles"
            onPageChange={goToPage}
            variant="dark"
            ariaLabel="Blog articles pagination"
          />
        </section>

        <BridgeLink
          href="/services"
          prompt="Looking for a senior team to turn these patterns into production software?"
          emphasis="Next: Our Services"
        />
      </main>
    </PageShell>
  );
}
