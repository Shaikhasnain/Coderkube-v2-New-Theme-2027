"use client";

import Link from "next/link";
import { SERVICE_OFFERINGS } from "@/data/services";
import { CASE_STUDIES } from "@/data/caseStudies";
import { BLOG_ARTICLES } from "@/data/blogs";
import { HEADER_NAV_LINKS } from "@/data/site";
import { PageShell } from "@/components/chrome/PageShell";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export function HtmlSitemapClient() {
  const coreRoutes = [
    ...HEADER_NAV_LINKS.map(({ label, href }) => ({ label, href })),
    { label: "CoderKube in Australia", href: "/australia" },
    { label: "Hire Dedicated Developers", href: "/hire-developers" },
    { label: "Work Archive", href: "/work" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ];

  return (
    <PageShell route="site-map" pageClassName="page-site-map">
      <header
        id="top"
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,80px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Website Directory · Every Page, Service, Study &amp; Insight
          </StatusMeta>
          <BreadcrumbPill currentLabel="Sitemap" />
        </div>

        <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <SectionLabel index="01" title="Directory" className="mb-3" />
            <h1 className="big max-w-[14ch] text-[clamp(2.8rem,6.4vw,6.2rem)] font-medium leading-[1] tracking-[-0.048em]">
              Sitemap
              <BrandCube variant="headline" />
            </h1>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-[1.55] text-mute">
            Complete structured index of CoderKube pages, core capabilities,
            case studies, insights, and legal notices.
          </p>
        </div>
      </header>

      <main>
        <section
          id="routes"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(28px,4.5vh,48px)] border-b border-white/12 pb-[clamp(24px,4vh,36px)]">
            <SectionLabel index="02" title="Site Index" theme="dark" />
            <SplitHeading
              text="Browse every page cleanly"
              className="max-w-[15ch] text-[clamp(2.2rem,5.4vw,4.8rem)] text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-[clamp(20px,3vw,36px)] max-[900px]:grid-cols-1">
            <div className="rounded-[22px] border border-white/14 bg-white/[0.035] p-[clamp(22px,3vw,32px)]">
              <span className="mb-4 block text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-soft">
                01 · Core &amp; Legal Pages ({coreRoutes.length})
              </span>
              <ul className="grid gap-2.5">
                {coreRoutes.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-2 text-[15px] text-white/86 transition-colors hover:bg-white/[0.06] hover:text-accent-soft"
                    >
                      <span>{item.label}</span>
                      <LucideIcon
                        name="arrow-right"
                        size={14}
                        className="text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-accent-soft"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-white/14 bg-white/[0.035] p-[clamp(22px,3vw,32px)]">
              <span className="mb-4 block text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-soft">
                02 · Service Disciplines ({SERVICE_OFFERINGS.length})
              </span>
              <ul className="grid gap-2.5">
                {SERVICE_OFFERINGS.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      href={`/services/${svc.id}`}
                      className="group flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-2 text-[15px] text-white/86 transition-colors hover:bg-white/[0.06] hover:text-accent-soft"
                    >
                      <span>
                        <small className="mr-2 tabular-nums text-accent-soft">
                          {svc.number}
                        </small>
                        {svc.title}
                      </span>
                      <LucideIcon
                        name="arrow-right"
                        size={14}
                        className="text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-accent-soft"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-white/14 bg-white/[0.035] p-[clamp(22px,3vw,32px)]">
              <span className="mb-4 block text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-soft">
                03 · Deep-Dive Case Studies ({CASE_STUDIES.length})
              </span>
              <ul className="grid gap-2.5">
                {CASE_STUDIES.map((study) => (
                  <li key={study.id}>
                    <Link
                      href={study.href}
                      className="group flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-2 text-[15px] text-white/86 transition-colors hover:bg-white/[0.06] hover:text-accent-soft"
                    >
                      <span>
                        <small className="mr-2 tabular-nums text-accent-soft">
                          {study.number}
                        </small>
                        {study.title} · {study.domain}
                      </span>
                      <LucideIcon
                        name="arrow-right"
                        size={14}
                        className="text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-accent-soft"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-white/14 bg-white/[0.035] p-[clamp(22px,3vw,32px)]">
              <span className="mb-4 block text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-soft">
                04 · Insights &amp; Articles ({BLOG_ARTICLES.length})
              </span>
              <ul className="grid max-h-[340px] gap-1.5 overflow-y-auto pr-1">
                {BLOG_ARTICLES.map((article) => (
                  <li key={article.id}>
                    <Link
                      href={article.href}
                      className="group flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-1.5 text-[14px] text-white/84 transition-colors hover:bg-white/[0.06] hover:text-accent-soft"
                    >
                      <span className="truncate">
                        <small className="mr-2 tabular-nums text-accent-soft">
                          {article.number}
                        </small>
                        {article.title}
                      </span>
                      <LucideIcon
                        name="arrow-right"
                        size={13}
                        className="shrink-0 text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-accent-soft"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <BridgeLink
          href="/contact-us"
          prompt="Ready to discuss your website, app, or engineering team?"
          emphasis="Next: Contact Us"
        />
      </main>
    </PageShell>
  );
}
