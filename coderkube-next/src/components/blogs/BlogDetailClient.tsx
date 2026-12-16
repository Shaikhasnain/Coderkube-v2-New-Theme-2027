"use client";

import Link from "next/link";
import type { BlogArticle } from "@/data/blogs";
import type { BlogDetailContent } from "@/data/blogDetails";
import { HOME_TOP_MARQUEE } from "@/data/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/RollText";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

interface BlogDetailClientProps {
  article: BlogArticle;
  detail: BlogDetailContent;
  nextArticle: BlogArticle;
  relatedArticles: BlogArticle[];
}

export function BlogDetailClient({
  article,
  detail,
  nextArticle,
  relatedArticles,
}: BlogDetailClientProps) {
  const { canHover } = useSmoothScroll();

  return (
    <PageShell route="blogs" pageClassName="page-blogs">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(36px,5.5vh,64px))] pb-[clamp(48px,7vh,84px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            {article.topicLabel} · {article.readTime} · {detail.publishedDate}
          </StatusMeta>
          <BreadcrumbPill
            parent={{ label: "Blogs", href: "/blogs" }}
            currentLabel={article.title}
          />
        </div>

        <div className="relative z-2 flex flex-col gap-5">
          <SectionLabel
            index={article.number}
            title={article.topicLabel}
            className="mb-0"
          />
          <h1 className="big max-w-[18ch] text-[clamp(2.3rem,5.4vw,4.85rem)] font-medium leading-[1.03] tracking-[-0.045em]">
            {article.title}
            <BrandCube variant="headline" />
          </h1>
          <p className="max-w-[58ch] text-[18.5px] leading-[1.56] text-mute">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <div className="flex flex-wrap items-center gap-3 text-[14px]">
              <strong className="font-medium text-ink">{detail.author}</strong>
              <span className="text-mute">·</span>
              <span className="text-mute">{detail.authorRole}</span>
            </div>
            <Link
              href="/blogs"
              className="pill-interactive group inline-flex h-[42px] items-center gap-2 rounded-full border border-line bg-paper px-4 text-[13.5px] font-medium text-ink hover:border-ink hover:text-accent"
            >
              <LucideIcon
                name="arrow-left"
                size={14}
                className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
              />
              <RollText label="All insights" />
            </Link>
          </div>
        </div>
      </header>

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <section
          id="articles"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(56px,8vh,86px)] pb-[calc(clamp(62px,8vh,92px)+var(--sheet-r))]"
        >
          <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-start gap-[clamp(24px,4.5vw,56px)] max-[860px]:grid-cols-1">
            <div>
              <SectionLabel
                index="02"
                title="Executive Takeaways"
                theme="dark"
              />
              <h2 className="font-display text-[clamp(1.7rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                Key principles covered in this guide
              </h2>
            </div>

            <ul className="grid gap-3.5 rounded-[22px] border border-white/14 bg-white/[0.04] p-[clamp(22px,3vw,32px)]">
              {article.takeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] leading-[1.55] text-white/88"
                >
                  <LucideIcon
                    name="check"
                    size={16}
                    className="mt-0.5 shrink-0 text-accent-soft"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="topics"
          className="sheet-light px-[5vw] py-[clamp(68px,10vh,112px)]"
        >
          <div className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] items-start gap-[clamp(28px,5vw,72px)] max-[920px]:grid-cols-1">
            <aside className="sticky top-[98px] flex flex-col gap-5 border-t border-line pt-5 max-[920px]:static">
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-mute">
                In This Article
              </span>
              <nav aria-label="Article sections" className="grid gap-2.5">
                {detail.sections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="link-sweep group inline-flex w-fit items-baseline gap-2.5 text-[14px] text-mute transition-colors hover:text-accent"
                  >
                    <span className="text-[11.5px] font-medium tabular-nums text-accent transition-transform duration-300 group-hover:translate-x-0.5">
                      0{idx + 1}
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                ))}
              </nav>
              <div className="border-t border-line pt-5">
                <p className="mb-3 text-[14px] leading-[1.5] text-mute">
                  Planning a similar build or architectural audit?
                </p>
                <CtaButton
                  href="/contact-us"
                  label="Talk to an architect"
                  compact
                />
              </div>
            </aside>

            <div className="max-w-[66ch] space-y-12">
              {detail.sections.map((sec, idx) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="space-y-4 border-t border-line pt-6"
                >
                  <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent tabular-nums">
                    Section 0{idx + 1}
                  </span>
                  <h2 className="font-display text-[clamp(1.65rem,3vw,2.45rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[16.5px] leading-[1.68] text-[#3b3b38]"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets?.length ? (
                    <ul className="grid gap-2.5 rounded-[18px] border border-line bg-surface-soft p-5">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-ink"
                        >
                          <LucideIcon
                            name="plus"
                            size={14}
                            className="mt-1 shrink-0 text-accent"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}

              {relatedArticles.length ? (
                <div className="border-t border-line pt-8">
                  <span className="mb-4 block text-[12px] font-medium uppercase tracking-[0.06em] text-mute">
                    Related in {article.topicLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-4 max-[620px]:grid-cols-1">
                    {relatedArticles.map((rel) => (
                      <Link
                        key={rel.id}
                        href={rel.href}
                        className="group rounded-[18px] border border-line bg-surface-soft p-5 transition-colors hover:border-accent hover:bg-tint-blue-soft"
                      >
                        <span className="text-[11.5px] font-medium text-accent">
                          {rel.number} · {rel.readTime}
                        </span>
                        <h3 className="mt-2 font-display text-[17px] font-medium leading-[1.25] tracking-[-0.025em] text-ink group-hover:text-accent">
                          {rel.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <BridgeLink
          href={nextArticle.href}
          prompt={`Continue reading · ${nextArticle.readTime}`}
          emphasis={`Next: ${nextArticle.title}`}
        />
      </main>
    </PageShell>
  );
}
