"use client";

import Link from "next/link";
import { FOOTER_COLUMNS, LEGAL_LINKS, OFFICE_ADDRESS } from "@/data/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { CtaButton } from "@/components/ui/CtaButton";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BrandCube } from "@/components/ui/BrandCube";
import { RollText } from "@/components/ui/RollText";

export function Footer() {
  const { scrollToTarget } = useSmoothScroll();

  return (
    <footer className="relative z-4 -mt-[var(--sheet-r)] flex flex-col gap-[clamp(40px,6vh,68px)] rounded-t-[clamp(28px,3.6vw,48px)] border-t border-line bg-paper px-[5vw] pt-[clamp(64px,8.5vh,104px)] pb-9 text-ink shadow-[0_-22px_54px_rgba(20,20,20,0.16)]">
      <div className="ft-top grid grid-cols-[1fr_1.15fr] items-start gap-[clamp(28px,5vw,70px)] border-b border-line pb-[clamp(32px,5vh,52px)] max-[820px]:grid-cols-1">
        <div className="flex flex-col items-start gap-[18px]">
          <div
            className="inline-flex min-w-[240px] items-center gap-[14px] rounded-[18px] border border-dashed border-ink/24 bg-white/72 px-[18px] py-3 transition-colors duration-300 hover:border-accent"
            aria-label="Company logo space"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-ink text-white">
              <BrandCube monochrome className="h-[22px] w-[22px] text-white" />
            </span>
            <div>
              <strong className="inline-flex items-center text-[19px] font-semibold leading-[1.1] tracking-[-0.04em]">
                CoderKube
                <BrandCube variant="wordmark" />
              </strong>
              <small className="mt-0.5 block text-[12px] text-mute">
                Reserved space for company logo
              </small>
            </div>
          </div>
          <p className="max-w-[34ch] text-[15px] text-mute">
            Trusted IT Experts &amp; Consultants Since 2015 · Adajan, Surat ·
            Working Globally.
          </p>
        </div>

        <div>
          <h3 className="mb-3 max-w-[16em] text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.04em]">
            We would love to hear from you.
          </h3>
          <p className="mb-5 max-w-[40ch] text-mute">
            Feel free to reach out if you want to collaborate with us, or simply
            have a chat about your next product.
          </p>
          <CtaButton
            href="/#quote"
            label="Become a Client"
          />
        </div>
      </div>

      <div className="ft-cols grid grid-cols-[repeat(auto-fit,minmax(175px,1fr))] gap-8">
        <div>
          <h4 className="mb-[14px] text-[14px] font-normal text-mute">
            Office
          </h4>
          <p className="text-[15px] text-ink">
            {OFFICE_ADDRESS.company}
            <br />
            {OFFICE_ADDRESS.street}
          </p>
          <ul className="mt-3 list-none">
            <li className="mb-[7px] text-[15px]">
              <a
                href={OFFICE_ADDRESS.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-roll-link relative inline-block text-ink"
              >
                <RollText label="Get Directions" cloneClassName="text-accent" />
              </a>
            </li>
            <li className="mb-[7px] text-[15px]">
              <Link
                href={OFFICE_ADDRESS.australiaHref}
                className="footer-roll-link relative inline-block text-ink"
              >
                <RollText
                  label="CoderKube in Australia"
                  cloneClassName="text-accent"
                />
              </Link>
            </li>
          </ul>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.heading}>
            <h4 className="mb-[14px] text-[14px] font-normal text-mute">
              {column.heading}
            </h4>
            <ul className="list-none">
              {column.links.map((link) => (
                <li key={link.label} className="mb-[7px] text-[15px]">
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-roll-link relative inline-block text-ink"
                    >
                      <RollText label={link.label} cloneClassName="text-accent" />
                    </a>
                  ) : link.href.startsWith("#") ? (
                    <a
                      href={link.href}
                      className="footer-roll-link relative inline-block text-ink"
                    >
                      <RollText label={link.label} cloneClassName="text-accent" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="footer-roll-link relative inline-block text-ink"
                    >
                      <RollText label={link.label} cloneClassName="text-accent" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="ft-bot flex flex-wrap items-center justify-between gap-[14px] border-t border-line pt-5 text-[14px] text-mute">
        <span>© 2026 CoderKube Technologies · All rights reserved</span>
        <div className="flex flex-wrap gap-[10px]">
          {LEGAL_LINKS.map((item, idx) => (
            <span key={item.label} className="inline-flex gap-[10px]">
              {idx > 0 ? "·" : null}
              {item.href.startsWith("/") ? (
                <Link
                  href={item.href}
                  className="footer-roll-link relative inline-block text-mute"
                >
                  <RollText label={item.label} cloneClassName="text-accent" />
                </Link>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-roll-link relative inline-block text-mute"
                >
                  <RollText label={item.label} cloneClassName="text-accent" />
                </a>
              )}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="pill-interactive group inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-line bg-paper px-3 py-[6px] text-[12.5px] text-ink hover:border-ink hover:bg-ink hover:text-white"
          id="ft-top-btn"
          onClick={() => scrollToTarget(0, { duration: 1.4 })}
        >
          <RollText label="Back to top" />{" "}
          <span
            className="ico transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <LucideIcon name="arrow-up" size={13} />
          </span>
        </button>
      </div>
    </footer>
  );
}
