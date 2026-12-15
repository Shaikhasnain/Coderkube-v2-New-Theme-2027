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
import { SplitHeading } from "@/components/ui/SplitHeading";
import { FilterBar, type FilterBarOption } from "@/components/ui/FilterBar";
import { Pagination } from "@/components/ui/Pagination";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

const TOPIC_OPTIONS: Array<FilterBarOption<BlogTopicKey>> = [
  { key: "all", label: "All Articles (9)" },
  { key: "engineering", label: "Engineering" },
  { key: "architecture", label: "SaaS & Architecture" },
  { key: "uiux", label: "UI/UX Design" },
];

export function BlogsPageClient() {
  const { canHover } = useSmoothScroll();
  const [topic, setTopic] = useState<BlogTopicKey>("all");
  const [selectedId, setSelectedId] = useState(BLOG_ARTICLES[0].id);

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
    pageSize: 3,
    scrollTarget: "#topics",
  });

  const featured =
    visibleArticles.find((a) => a.id === selectedId) ?? visibleArticles[0];

  return (
    <PageShell route="blogs" pageClassName="page-blogs">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,42px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,84px)]"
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
            <h1 className="big max-w-[14ch] text-[clamp(2.5rem,5.8vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.045em]">
              Notes on software architecture, UX &amp; scale
              <BrandCube variant="headline" />
            </h1>
          </div>
          <div className="flex max-w-[38ch] flex-col items-start gap-4">
            <p className="text-[16px] leading-[1.55] text-mute">
              Practical lessons from shipping custom web systems, SaaS
              architectures, design systems, and e-commerce builds since 2015.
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
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(28px,4.5vh,48px)] flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-[clamp(26px,4vh,40px)]">
            <div>
              <SectionLabel index="02" title="Featured Spotlight" theme="dark" />
              <SplitHeading
                text="Deep engineering & design playbooks"
                className="max-w-[14ch] text-[clamp(2.3rem,6.2vw,5.8rem)] text-white"
              />
            </div>

            <FilterBar
              options={TOPIC_OPTIONS}
              activeKey={topic}
              onSelect={(next) => {
                setTopic(next);
                resetPage();
                const first = BLOG_ARTICLES.find(
                  (a) => next === "all" || a.topic === next
                );
                if (first) setSelectedId(first.id);
              }}
              ariaLabel="Filter articles by topic"
              variant="pills-dark"
            />
          </div>

          {featured ? (
            <div className="mb-10 grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-8 rounded-[26px] border border-white/16 bg-white/[0.045] p-[clamp(24px,3.6vw,44px)] max-[900px]:grid-cols-1">
              <div className="flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-white/65">
                  <span className="rounded-full border border-accent-soft/35 bg-accent/20 px-3 py-1 font-medium text-accent-soft">
                    {featured.topicLabel}
                  </span>
                  <span>{featured.readTime}</span>
                  <span>Article {featured.number}</span>
                </div>
                <h3 className="font-display text-[clamp(1.7rem,3vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                  {featured.title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/75">
                  {featured.excerpt}
                </p>
                <div className="pt-1">
                  <CtaButton
                    href={featured.href}
                    label="Read full article"
                    variant="light"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-white/12 bg-black/25 p-6">
                <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                  Key engineering takeaways
                </span>
                <ul className="grid gap-3">
                  {featured.takeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-white/85"
                    >
                      <LucideIcon
                        name="check"
                        size={15}
                        className="mt-0.5 shrink-0 text-accent-soft"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div
            id="topics"
            className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-2 max-[640px]:grid-cols-1"
          >
            {paginatedItems.map((article) => {
              const selected = featured?.id === article.id;
              return (
                <article
                  key={article.id}
                  className={cn(
                    "group flex flex-col justify-between gap-5 rounded-[22px] border p-6 transition-colors duration-300",
                    selected
                      ? "border-accent-soft/60 bg-white/[0.08]"
                      : "border-white/12 bg-white/[0.03] hover:border-white/28 hover:bg-white/[0.055]"
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[12.5px] text-white/55">
                      <span className="font-medium text-accent-soft">
                        {article.number} · {article.topicLabel}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-[clamp(1.2rem,1.75vw,1.48rem)] font-medium leading-[1.2] tracking-[-0.03em] text-white">
                      {article.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-white/68">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedId(article.id)}
                      className="cursor-pointer text-[13.5px] font-medium text-white transition-colors hover:text-accent-soft"
                    >
                      {selected ? "Selected above" : "Preview takeaways"}
                    </button>
                    <Link
                      href={article.href}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent-soft hover:text-white"
                    >
                      <span>Read article</span>
                      <LucideIcon name="arrow-right" size={14} />
                    </Link>
                  </div>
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
