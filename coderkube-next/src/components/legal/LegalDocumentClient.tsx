"use client";

import type { LegalDocumentData } from "@/data/legal";
import { PageShell } from "@/components/chrome/PageShell";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export function LegalDocumentClient({ doc }: { doc: LegalDocumentData }) {
  const isPrivacy = doc.slug === "privacy-policy";
  const alternateHref = isPrivacy
    ? "/terms-and-conditions"
    : "/privacy-policy";
  const alternateLabel = isPrivacy ? "Terms & Conditions" : "Privacy Policy";

  return (
    <PageShell route={doc.routeKey} pageClassName="page-legal">
      <header
        id="top"
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,80px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            CoderKube Technologies · {doc.effectiveDate}
          </StatusMeta>
          <BreadcrumbPill currentLabel={doc.title} />
        </div>

        <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <SectionLabel index="01" title={doc.eyebrow} className="mb-3" />
            <h1 className="big max-w-[14ch] text-[clamp(2.8rem,6.4vw,6.2rem)] font-medium leading-[1] tracking-[-0.048em]">
              {doc.title}
              <BrandCube variant="headline" />
            </h1>
          </div>
          <p className="max-w-[40ch] text-[16px] leading-[1.55] text-mute">
            {doc.subtitle}
          </p>
        </div>
      </header>

      <main>
        <section
          id="document"
          className="border-t border-line px-[5vw] py-[clamp(64px,9vh,104px)]"
        >
          <div className="grid grid-cols-[minmax(0,0.68fr)_minmax(0,1.32fr)] items-start gap-[clamp(28px,5vw,72px)] max-[920px]:grid-cols-1">
            <aside className="sticky top-[98px] flex flex-col gap-5 border-t border-line pt-5 max-[920px]:static">
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-mute">
                Document Index
              </span>
              <nav aria-label="Document sections" className="grid gap-2.5">
                {doc.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="link-sweep group inline-flex w-fit items-baseline gap-2.5 text-[14px] text-mute transition-colors hover:text-accent"
                  >
                    <span className="text-[11.5px] font-medium tabular-nums text-accent transition-transform duration-300 group-hover:translate-x-0.5">
                      {sec.number}
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                ))}
              </nav>

              <div className="border-t border-line pt-5">
                <p className="mb-3 text-[13.5px] leading-[1.5] text-mute">
                  Questions about our terms or data protection practices?
                </p>
                <CtaButton
                  href="/contact-us"
                  label="Contact Studio HQ"
                  compact
                />
              </div>
            </aside>

            <div className="max-w-[66ch] space-y-10">
              {doc.sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="space-y-4 border-t border-line pt-6"
                >
                  <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent tabular-nums">
                    Clause {sec.number}
                  </span>
                  <h2 className="font-display text-[clamp(1.55rem,2.8vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[16px] leading-[1.66] text-[#3b3b38]"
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
                            name="check"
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
            </div>
          </div>
        </section>

        <BridgeLink
          href={alternateHref}
          prompt={`Review our ${alternateLabel.toLowerCase()} documentation next.`}
          emphasis={`Next: ${alternateLabel}`}
        />
      </main>
    </PageShell>
  );
}
