"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HOME_TOP_MARQUEE } from "@/data/site";
import {
  CONTACT_CHANNELS,
  INQUIRY_BUDGETS,
  INQUIRY_SERVICES,
} from "@/data/contact";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useStudioClock } from "@/hooks/useStudioClock";
import { setPointerVars } from "@/utils/pointer";
import { cn } from "@/utils/cn";
import { PageShell } from "@/components/chrome/PageShell";
import { Marquee } from "@/components/chrome/Marquee";
import { BridgeLink } from "@/components/chrome/BridgeLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { RollText } from "@/components/ui/RollText";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

const CONTACT_TZ = ["Asia/Kolkata", "Australia/Sydney"];

export function ContactPageClient() {
  const { canHover } = useSmoothScroll();
  const times = useStudioClock(CONTACT_TZ);
  const searchParams = useSearchParams();

  const [selectedService, setSelectedService] = useState(INQUIRY_SERVICES[0]);
  const [selectedBudget, setSelectedBudget] = useState(INQUIRY_BUDGETS[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const briefParam = searchParams.get("brief");
    const timelineParam = searchParams.get("timeline");

    if (serviceParam) {
      const matched = INQUIRY_SERVICES.find(
        (item) => item.toLowerCase() === serviceParam.toLowerCase()
      );
      if (matched) setSelectedService(matched);
    }

    if (briefParam) {
      setMessage((prev) =>
        prev.trim()
          ? prev
          : timelineParam
            ? `${briefParam}\nTarget timeline: ${timelineParam}`
            : briefParam
      );
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const compiledBrief = [
    `Hi CoderKube Team,`,
    name ? `Name: ${name}` : null,
    email ? `Email: ${email}` : null,
    `Service: ${selectedService}`,
    `Estimated Budget: ${selectedBudget}`,
    message ? `Details: ${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/918951645105?text=${encodeURIComponent(
    compiledBrief
  )}`;

  return (
    <PageShell route="contact-us" pageClassName="page-contact-us">
      <header
        id="top"
        onMouseMove={canHover ? (e) => setPointerVars(e, "m") : undefined}
        className="co-hero relative flex flex-col gap-[clamp(24px,3.8vh,42px)] overflow-hidden px-[5vw] pt-[calc(74px+clamp(38px,5.8vh,66px))] pb-[clamp(48px,7vh,84px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>
            Surat HQ · {times["Asia/Kolkata"] ?? "--:--"} IST · Australia{" "}
            {times["Australia/Sydney"] ?? "--:--"} AEDT
          </StatusMeta>
          <BreadcrumbPill currentLabel="Contact Us" />
        </div>

        <div className="relative z-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <SectionLabel index="01" title="Contact Us" className="mb-3" />
            <h1 className="big max-w-[14ch] text-[clamp(2.5rem,5.8vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.045em]">
              You didn’t come this far for no reason. Let’s talk
              <BrandCube variant="headline" />
            </h1>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-[1.55] text-mute">
            Share your project goals, timeline, or technical challenge. A senior
            solution architect from our Surat or Australia desk replies within
            one business day.
          </p>
        </div>
      </header>

      <Marquee items={HOME_TOP_MARQUEE} speedDirection={-1} />

      <main>
        <section
          id="inquiry"
          data-nav-theme="dark"
          className="sheet-dark px-[5vw] pt-[clamp(74px,11vh,120px)] pb-[calc(clamp(82px,11vh,126px)+var(--sheet-r))]"
        >
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(28px,5vw,64px)] max-[960px]:grid-cols-1">
            <div>
              <SectionLabel index="02" title="Need to get in touch?" theme="dark" />
              <SplitHeading
                text="Start a conversation"
                className="mb-5 text-[clamp(2.2rem,5vw,4.6rem)] text-white"
              />
              <p className="mb-8 max-w-[40ch] text-[15.5px] leading-[1.6] text-white/70">
                We’d love to hear from you. Fill out the project form, or reach
                our team directly via phone, WhatsApp, or office visit.
              </p>

              <div className="grid gap-3 border-t border-white/12 pt-6">
                {CONTACT_CHANNELS.map((item) => {
                  const channelBody = (
                    <>
                      <div className="min-w-0">
                        <span className="block text-[12px] font-medium uppercase tracking-[0.05em] text-accent-soft">
                          {item.label}
                        </span>
                        <strong className="mt-0.5 block truncate text-[16px] font-medium text-white">
                          {item.value}
                        </strong>
                        <span className="mt-0.5 block text-[13px] text-white/60">
                          {item.hint}
                        </span>
                      </div>
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/18 text-white transition-all duration-300 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent"
                        aria-hidden="true"
                      >
                        <LucideIcon
                          name={item.icon}
                          size={15}
                          className="transition-transform duration-300 group-hover:rotate-[-8deg]"
                        />
                      </span>
                    </>
                  );
                  const cls =
                    "card-interactive group flex items-center justify-between gap-4 rounded-[18px] border border-white/12 bg-white/[0.035] px-5 py-4 hover:border-accent-soft hover:bg-white/[0.07]";

                  return !item.external && item.href.startsWith("/") ? (
                    <Link key={item.number} href={item.href} className={cls}>
                      {channelBody}
                    </Link>
                  ) : (
                    <a
                      key={item.number}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className={cls}
                    >
                      {channelBody}
                    </a>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 rounded-[28px] border border-white/14 bg-white/[0.045] p-[clamp(24px,3.6vw,44px)]"
            >
              <div>
                <span className="mb-2.5 block text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/65">
                  Service scope
                </span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_SERVICES.map((srv) => {
                    const active = selectedService === srv;
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => {
                          setSelectedService(srv);
                          setSubmitted(false);
                        }}
                        className={cn(
                          "pill-interactive cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-medium",
                          active
                            ? "border-white bg-white text-ink"
                            : "border-white/18 text-white/80 hover:border-white/50 hover:text-white"
                        )}
                      >
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-2.5 block text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/65">
                  Estimated budget
                </span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_BUDGETS.map((tier) => {
                    const active = selectedBudget === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => {
                          setSelectedBudget(tier);
                          setSubmitted(false);
                        }}
                        className={cn(
                          "pill-interactive cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-medium",
                          active
                            ? "border-accent bg-accent text-white"
                            : "border-white/18 text-white/80 hover:border-white/50 hover:text-white"
                        )}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 max-[620px]:grid-cols-1">
                <label className="grid gap-2 text-[13.5px] text-white/80">
                  <span>Your name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Alex Morgan"
                    className="rounded-[14px] border border-white/18 bg-black/30 px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-accent-soft focus:outline-none"
                  />
                </label>

                <label className="grid gap-2 text-[13.5px] text-white/80">
                  <span>Work email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="alex@company.com"
                    className="rounded-[14px] border border-white/18 bg-black/30 px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-accent-soft focus:outline-none"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-[13.5px] text-white/80">
                <span>Project details</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Tell us about your product goals, key features, and target launch window..."
                  className="rounded-[14px] border border-white/18 bg-black/30 px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-accent-soft focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="cta group inline-flex cursor-pointer items-center gap-[14px] rounded-full bg-paper py-2 pr-2 pl-5 text-[15px] font-medium leading-none tracking-[-0.01em] text-ink transition-colors duration-300 hover:bg-accent hover:text-white"
                >
                  <RollText label="Send inquiry" />
                  <span
                    className="btn-ico inline-grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-ink text-white transition-all duration-350 ease-[cubic-bezier(.22,1,.36,1)] group-hover:bg-white group-hover:text-accent"
                    aria-hidden="true"
                  >
                    <LucideIcon
                      name="arrow-right"
                      size={14}
                      className="transition-transform duration-360 ease-[cubic-bezier(.22,1,.36,1)]"
                    />
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    role="status"
                    aria-live="polite"
                    className="text-[13.5px] text-accent-soft"
                  >
                    {submitted
                      ? `Brief prepared for ${name || "your project"} (${selectedService} · ${selectedBudget}).`
                      : "Direct response within 1 business day."}
                  </span>
                  {submitted ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-interactive inline-flex items-center gap-1.5 rounded-full border border-accent-soft/50 bg-accent/20 px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:border-white hover:bg-accent"
                    >
                      <span>Send via WhatsApp</span>
                      <LucideIcon name="arrow-up-right" size={13} />
                    </a>
                  ) : null}
                </div>
              </div>
            </form>
          </div>
        </section>

        <section
          id="studios"
          className="sheet-light px-[5vw] py-[clamp(64px,9vh,100px)]"
        >
          <h2 className="sr-only">Global Studios</h2>
          <div className="grid grid-cols-2 gap-6 max-[760px]:grid-cols-1">
            <div className="rounded-[22px] border border-line bg-surface-soft p-7">
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-ember">
                India Headquarters
              </span>
              <h3 className="mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-ink">
                Adajan, Surat
              </h3>
              <p className="mt-2 max-w-[38ch] text-[15px] text-[#4e4e4a]">
                404, Green Atria, Above United Green Hospital, Anand Mahal Road,
                Adajan, Surat, Gujarat 395009
              </p>
            </div>

            <div className="rounded-[22px] border border-line bg-tint-blue-soft p-7">
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
                Global Delivery
              </span>
              <h3 className="mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-ink">
                Australia · UK · USA · EU
              </h3>
              <p className="mt-2 max-w-[38ch] text-[15px] text-[#4e4e4a]">
                Dedicated overlap sprints, weekly demos, and transparent Slack /
                Linear collaboration across international time zones.
              </p>
            </div>
          </div>
        </section>

        <BridgeLink
          href="/services"
          prompt="Still comparing technical capabilities and engagement scopes?"
          emphasis="Next: Our Services"
        />
      </main>
    </PageShell>
  );
}
