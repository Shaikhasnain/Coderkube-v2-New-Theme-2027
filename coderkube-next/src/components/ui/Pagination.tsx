"use client";

import { cn } from "@/utils/cn";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { BrandCube } from "@/components/ui/BrandCube";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startItem: number;
  endItem: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  variant?: "dark" | "light";
  ariaLabel?: string;
  className?: string;
}

function buildPageNumbers(
  current: number,
  total: number
): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }

  const pages: Array<number | "ellipsis"> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push("ellipsis");
  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }
  if (right < total - 1) pages.push("ellipsis");
  pages.push(total);

  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  startItem,
  endItem,
  itemLabel = "items",
  onPageChange,
  variant = "dark",
  ariaLabel = "Pagination",
  className,
}: PaginationProps) {
  if (totalItems === 0 || totalPages <= 1) return null;

  const pages = buildPageNumbers(currentPage, totalPages);
  const isDark = variant === "dark";
  const progressPct = Math.min(100, Math.max(0, (currentPage / totalPages) * 100));

  const circleBtn = cn(
    "pill-interactive grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border disabled:cursor-not-allowed disabled:opacity-30",
    isDark
      ? "border-white/22 bg-transparent text-white group-hover:border-white group-hover:bg-white group-hover:text-ink"
      : "border-line bg-paper text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-white"
  );

  return (
    <div
      className={cn(
        "mt-[clamp(44px,6.5vh,76px)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "relative mb-[clamp(22px,3.2vh,34px)] h-[1.5px] w-full overflow-hidden",
          isDark ? "bg-white/16" : "bg-line"
        )}
      >
        <div
          className={cn(
            "h-full transition-[width] duration-450 ease-[cubic-bezier(.22,1,.36,1)]",
            isDark ? "bg-accent-soft" : "bg-accent"
          )}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <nav
        aria-label={ariaLabel}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="group inline-flex cursor-pointer items-center gap-3 text-[13.5px] font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span className={circleBtn} aria-hidden="true">
            <LucideIcon
              name="arrow-left"
              size={15}
              className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
            />
          </span>
          <span
            className={cn(
              "max-[540px]:hidden",
              isDark ? "text-white/75 group-hover:text-white" : "text-mute group-hover:text-ink"
            )}
          >
            Previous
          </span>
        </button>

        <div className="flex flex-col items-center gap-1.5">
          <ul className="flex list-none items-center gap-[clamp(14px,2.4vw,28px)]">
            {pages.map((entry, idx) =>
              entry === "ellipsis" ? (
                <li
                  key={`ellipsis-${idx}`}
                  aria-hidden="true"
                  className={cn(
                    "text-[18px]",
                    isDark ? "text-white/40" : "text-mute"
                  )}
                >
                  …
                </li>
              ) : (
                <li key={entry}>
                  <button
                    type="button"
                    onClick={() => onPageChange(entry)}
                    aria-label={`Page ${entry}`}
                    aria-current={entry === currentPage ? "page" : undefined}
                    className={cn(
                      "pill-interactive inline-flex cursor-pointer items-start gap-1 rounded-lg px-1 font-display text-[clamp(1.45rem,2.4vw,2.15rem)] font-medium leading-none tracking-[-0.04em] tabular-nums",
                      entry === currentPage
                        ? isDark
                          ? "text-white"
                          : "text-ink"
                        : isDark
                          ? "text-white/36 hover:text-white/75"
                          : "text-mute/55 hover:text-ink"
                    )}
                  >
                    <span>{String(entry).padStart(2, "0")}</span>
                    {entry === currentPage ? (
                      <BrandCube
                        className={cn(
                          "mt-[2px] h-[11px] w-[11px]",
                          isDark && "[--cube-top:#5CB2E1] [--cube-side:#178BCC]"
                        )}
                      />
                    ) : null}
                  </button>
                </li>
              )
            )}
          </ul>
          <span
            className={cn(
              "text-[12px] tabular-nums",
              isDark ? "text-white/50" : "text-mute"
            )}
          >
            {String(startItem).padStart(2, "0")}–{String(endItem).padStart(2, "0")} of{" "}
            {String(totalItems).padStart(2, "0")} {itemLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="group inline-flex cursor-pointer items-center gap-3 text-[13.5px] font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span
            className={cn(
              "max-[540px]:hidden",
              isDark ? "text-white/75 group-hover:text-white" : "text-mute group-hover:text-ink"
            )}
          >
            Next
          </span>
          <span className={circleBtn} aria-hidden="true">
            <LucideIcon
              name="arrow-right"
              size={15}
              className="transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5"
            />
          </span>
        </button>
      </nav>
    </div>
  );
}
