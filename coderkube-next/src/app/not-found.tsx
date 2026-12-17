import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandCube } from "@/components/ui/BrandCube";
import { CtaButton } from "@/components/ui/CtaButton";
import { RollText } from "@/components/ui/RollText";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BreadcrumbPill, StatusMeta } from "@/components/ui/StatusMeta";

export default function NotFound() {
  return (
    <PageShell route="home" pageClassName="page-home">
      <header
        id="top"
        className="co-hero relative flex min-h-[78svh] flex-col justify-between gap-10 overflow-hidden px-[5vw] pt-[calc(74px+clamp(40px,6vh,72px))] pb-[clamp(56px,8vh,96px)]"
      >
        <div className="relative z-2 flex flex-wrap items-center justify-between gap-[14px]">
          <StatusMeta>Error 404 · Page not found</StatusMeta>
          <BreadcrumbPill currentLabel="404 Not Found" />
        </div>

        <div className="relative z-2 my-auto flex flex-col gap-6">
          <SectionLabel index="404" title="Route Unavailable" className="mb-0" />
          <h1 className="big max-w-[14ch] text-[clamp(3rem,8vw,7.4rem)] font-medium leading-[0.98] tracking-[-0.05em]">
            This route doesn’t exist
            <BrandCube variant="headline" />
          </h1>
          <p className="max-w-[44ch] text-[17px] leading-[1.58] text-mute">
            The page you requested may have moved or been archived. Jump back to
            our homepage, explore services, or review recent client work below.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <CtaButton href="/" label="Back to homepage" />
            <Link
              href="/services"
              className="pill-interactive group inline-flex h-[46px] items-center gap-2 rounded-full border border-line bg-paper px-5 text-[14.5px] font-medium text-ink hover:border-ink hover:text-accent"
            >
              <RollText label="Explore services" />
              <LucideIcon
                name="arrow-right"
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/portfolio"
              className="pill-interactive group inline-flex h-[46px] items-center gap-2 rounded-full border border-line bg-paper px-5 text-[14.5px] font-medium text-ink hover:border-ink hover:text-accent"
            >
              <RollText label="View portfolio" />
            </Link>
          </div>
        </div>
      </header>
    </PageShell>
  );
}
