"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ADVISOR_CHANNELS,
  SEAN_ADVISOR_PROFILE,
  STRATEGY_CALL_AGENDA,
} from "@/data/australia";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";

export function AustraliaBookingSection() {
  const [embedActive, setEmbedActive] = useState(false);

  return (
    <section
      id="discovery-call"
      className="border-t border-line px-[5vw] py-[clamp(74px,11vh,120px)]"
    >
      <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-start gap-[clamp(28px,5vw,64px)] max-[960px]:grid-cols-1">
        <div>
          <SectionLabel index="06" title="Discovery Call" />
          <SplitHeading
            text="Build Smarter. Scale Faster. Book Your Session With Sean"
            className="mb-5 max-w-[16ch] text-[clamp(2rem,4.6vw,4.1rem)] text-ink"
          />
          <p className="mb-6 max-w-[42ch] text-[15.5px] leading-[1.6] text-mute">
            Schedule a focused 30-minute strategy session to validate technical
            architecture, AI automation opportunities, delivery timelines, and
            investment ranges.
          </p>

          <ul className="mb-7 grid gap-3 border-t border-line pt-6">
            {STRATEGY_CALL_AGENDA.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[14.5px] text-ink"
              >
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tint-blue-soft text-accent"
                  aria-hidden="true"
                >
                  <LucideIcon name="check" size={12} strokeWidth={2.1} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2.5 border-t border-line pt-5">
            {ADVISOR_CHANNELS.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-soft px-3.5 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <LucideIcon name={ch.icon} size={13} />
                <span>{ch.value}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[26px] border border-line bg-surface-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line bg-tint-blue-soft">
                <Image
                  src="/images/sean-martin.png"
                  alt="Sean Martin"
                  width={785}
                  height={614}
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <div>
                <strong className="block text-[14.5px] font-medium text-ink">
                  30-Min Project Discovery &amp; Strategy Call
                </strong>
                <span className="block text-[12px] text-mute">
                  Sean Martin · CleverEdge × CoderKube Australia
                </span>
              </div>
            </div>
            <a
              href={SEAN_ADVISOR_PROFILE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:underline"
            >
              <span>Open Calendly</span>
              <LucideIcon name="arrow-up-right" size={13} />
            </a>
          </div>

          {embedActive ? (
            <iframe
              title="Schedule a 30-Min Strategy Call with Sean Martin"
              src={`${SEAN_ADVISOR_PROFILE.calendlyUrl}?hide_gdpr_banner=1`}
              className="h-[640px] w-full border-0 bg-paper"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-start justify-between gap-6 p-[clamp(24px,3.6vw,40px)]">
              <div className="grid w-full grid-cols-2 gap-3 max-[560px]:grid-cols-1">
                <div className="rounded-[16px] border border-line bg-paper p-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#c83b07]">
                    Session Format
                  </span>
                  <strong className="mt-1 block text-[16px] font-medium text-ink">
                    1-on-1 Advisory Call
                  </strong>
                  <span className="mt-0.5 block text-[13px] text-mute">
                    30 minutes · Sydney AEST/AEDT
                  </span>
                </div>
                <div className="rounded-[16px] border border-line bg-paper p-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                    Key Focus
                  </span>
                  <strong className="mt-1 block text-[16px] font-medium text-ink">
                    SaaS, AI &amp; Custom Build
                  </strong>
                  <span className="mt-0.5 block text-[13px] text-mute">
                    Roadmap, stack &amp; cost clarity
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEmbedActive(true)}
                  className="cta group inline-flex cursor-pointer items-center gap-[14px] rounded-full bg-ink py-2 pr-2 pl-5 text-[14.5px] font-medium leading-none tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-accent"
                >
                  <span>Load Live Booking Calendar</span>
                  <span
                    className="btn-ico inline-grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:text-accent"
                    aria-hidden="true"
                  >
                    <LucideIcon name="calendar" size={14} />
                  </span>
                </button>

                <a
                  href={SEAN_ADVISOR_PROFILE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[46px] items-center gap-2 rounded-full border border-line bg-paper px-5 text-[14px] font-medium text-ink transition-colors hover:border-ink"
                >
                  <span>Open in New Tab</span>
                  <LucideIcon name="arrow-up-right" size={14} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
