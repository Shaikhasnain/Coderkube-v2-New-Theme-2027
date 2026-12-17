"use client";

import Link from "next/link";
import type {
  ServiceDetailSupplement,
  ServiceOfferingDetail,
} from "@/types/services";
import { SERVICE_OFFERINGS } from "@/data/services";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { PageShell } from "@/components/chrome/PageShell";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/RollText";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

interface ServiceDetailClientProps {
  service: ServiceOfferingDetail;
  supplement: ServiceDetailSupplement;
  nextService: ServiceOfferingDetail;
}

export function ServiceDetailClient({
  service,
  supplement,
  nextService,
}: ServiceDetailClientProps) {
  const { canHover } = useSmoothScroll();

  return (
    <PageShell route="services" pageClassName="page-services">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,40px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(36px,5.5vh,64px))] pb-[clamp(48px,7vh,84px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Service {service.number} · {service.eyebrow} · Working Globally
          </StatusMeta>
          <BreadcrumbPill
            parent={{ label: "Services", href: "/services" }}
            currentLabel={service.title}
          />
        </div>

        <div className="relative z-2 grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-end gap-[clamp(28px,5vw,60px)] max-[920px]:grid-cols-1 max-[920px]:items-start">
          <div>
            <SectionLabel
              index={service.number}
              title={service.eyebrow}
              className="mb-3"
            />
            <h1 className="big max-w-[14ch] text-[clamp(2.5rem,6vw,5.6rem)] font-medium leading-[1] tracking-[-0.045em]">
              {service.title}
              <BrandCube variant="headline" />
            </h1>
            <p className="mt-5 max-w-[46ch] text-[18px] leading-[1.52] text-ink">
              {service.tagline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <CtaButton
                href={`/contact-us?service=${encodeURIComponent(
                  service.id === "web-designing"
                    ? "UI/UX Design"
                    : service.id === "mobile-apps"
                      ? "Mobile Apps"
                      : service.id === "digital-marketing"
                        ? "SEO & Digital Marketing"
                        : "Web Development"
                )}&brief=${encodeURIComponent(
                  `Interested in scoping a ${service.title} engagement.`
                )}#inquiry`}
                label={`Scope ${service.title.split(" ")[0]} project`}
              />
              <Link
                href="/services"
                className="pill-interactive group inline-flex h-[46px] items-center gap-2 rounded-full border border-line bg-paper px-5 text-[14.5px] font-medium text-ink hover:border-ink hover:text-accent"
              >
                <LucideIcon
                  name="arrow-left"
                  size={14}
                  className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
                />
                <RollText label="All 08 services" />
              </Link>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 rounded-[24px] border border-line bg-tint-blue-soft p-[clamp(24px,3vw,34px)]">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-accent">
                  Proven Benchmark
                </span>
                <b className="mt-1 block font-display text-[clamp(2.4rem,4.5vw,3.8rem)] font-medium leading-[0.95] tracking-[-0.05em] text-ink tabular-nums">
                  {service.outcomeStat}
                </b>
                <span className="mt-1 block text-[14px] text-[#4e4e4a]">
                  {service.outcomeLabel}
                </span>
              </div>
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-line bg-paper text-ink"
                aria-hidden="true"
              >
                <LucideIcon name={service.icon} size={20} />
              </span>
            </div>

            <p className="text-[15px] leading-[1.6] text-[#4e4e4a]">
              {service.summary}
            </p>
          </aside>
        </div>
      </header>

      {/* <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} /> */}

      <main>
        <section
          id="capabilities"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="mb-[clamp(28px,4.5vh,48px)] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-end gap-8 border-b border-white/12 pb-[clamp(26px,4vh,40px)] max-[860px]:grid-cols-1">
            <div>
              <SectionLabel
                index="02"
                title="Capabilities & Stack"
                theme="dark"
              />
              <SplitHeading
                text="Included deliverables & production tooling"
                className="max-w-[16ch] text-[clamp(2.1rem,5vw,4.4rem)] text-white"
              />
            </div>
            <p className="max-w-[40ch] text-[15.5px] leading-[1.6] text-white/70">
              Dedicated engineers, designers, and QA specialists collaborating
              transparently across your timezone.
            </p>
          </div>

          <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-[clamp(24px,4vw,52px)] max-[900px]:grid-cols-1">
            <div className="rounded-[24px] border border-white/14 bg-white/[0.04] p-[clamp(24px,3.2vw,38px)]">
              <span className="mb-4 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                What’s Included ({service.capabilities.length})
              </span>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-3.5 max-[560px]:grid-cols-1">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-[14.5px] text-white/88"
                  >
                    <LucideIcon
                      name="check"
                      size={15}
                      className="mt-0.5 shrink-0 text-accent-soft"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-white/12 pt-5">
                <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.06em] text-white/58">
                  Core Stack &amp; Tooling
                </span>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/18 bg-white/[0.05] px-3.5 py-1.5 text-[13px] text-white/84"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/14 bg-white/[0.04] p-[clamp(24px,3.2vw,38px)]">
              <span className="mb-4 block text-[12px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                Ideal For Teams Who Need
              </span>
              <ul className="grid gap-4">
                {supplement.idealFor.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-0.5 text-[12px] font-medium text-accent-soft tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-[15px] leading-[1.58] text-white/82">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="assurance"
          className="sheet-light px-[5vw] py-[clamp(72px,10.5vh,114px)]"
        >
          <div className="mb-[clamp(28px,4.5vh,46px)]">
            <SectionLabel index="03" title="How We Deliver" />
            <SplitHeading
              text="Structured execution from brief to scale"
              className="max-w-[16ch] text-[clamp(2.1rem,5vw,4.4rem)]"
            />
          </div>

          <div className="grid grid-cols-4 gap-px border border-line bg-line max-[980px]:grid-cols-2 max-[580px]:grid-cols-1">
            {supplement.process.map((step, idx) => (
              <article
                key={step.title}
                className="flex flex-col justify-between gap-6 bg-paper p-[clamp(20px,2.6vw,30px)]"
              >
                <span className="text-[12.5px] font-medium tabular-nums text-accent">
                  0{idx + 1}
                </span>
                <div>
                  <h2 className="font-display text-[clamp(1.25rem,1.9vw,1.55rem)] font-medium tracking-[-0.03em] text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.58] text-mute">
                    {step.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-[clamp(48px,7vh,76px)] grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-[clamp(24px,4.5vw,56px)] border-t border-line pt-[clamp(42px,6vh,68px)] max-[900px]:grid-cols-1">
            <div>
              <SectionLabel index="04" title="Common Questions" />
              <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.8rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink">
                Clarity before your first sprint
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {SERVICE_OFFERINGS.map((item) => (
                  <Link
                    key={item.id}
                    href={`/services/${item.id}`}
                    className={cn(
                      "pill-interactive rounded-full border px-3 py-1.5 text-[12.5px] font-medium",
                      item.id === service.id
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-surface-soft text-mute hover:border-ink hover:text-ink"
                    )}
                  >
                    {item.number} · {item.title.split(" ")[0]}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-line">
              {supplement.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-line py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium tracking-[-0.02em] text-ink transition-colors duration-250 hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white group-open:rotate-45">
                      <LucideIcon name="plus" size={14} />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.6] text-mute">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <BridgeLink
          href={`/services/${nextService.id}`}
          prompt={`Continue exploring our ${nextService.eyebrow} discipline.`}
          emphasis={`Next: ${nextService.title}`}
        />
      </main>
    </PageShell>
  );
}
