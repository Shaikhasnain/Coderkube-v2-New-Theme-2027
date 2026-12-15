"use client";

import { cn } from "@/utils/cn";
import { LucideIcon } from "@/components/ui/LucideIcon";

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

  const navBtnBase =
    "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-all duration-250 cursor-pointer disabled:cursor-not-allowed disabled:opacity-35";

  const navBtnTone = isDark
    ? "border-white/20 bg-white/[0.04] text-white hover:border-white hover:bg-white hover:text-ink"
    : "border-line bg-paper text-ink hover:border-ink hover:bg-ink hover:text-white";

  return (
    <div
      className={cn(
        "mt-[clamp(36px,5.5vh,60px)] flex flex-wrap items-center justify-between gap-4 border-t pt-[clamp(24px,3.5vh,36px)]",
        isDark ? "border-white/14" : "border-line",
        className
      )}
    >
      <p
        className={cn(
          "text-[13.5px] tabular-nums",
          isDark ? "text-white/62" : "text-mute"
        )}
      >
        Showing{" "}
        <strong className={cn("font-medium", isDark ? "text-white" : "text-ink")}>
          {String(startItem).padStart(2, "0")}–{String(endItem).padStart(2, "0")}
        </strong>{" "}
        of {String(totalItems).padStart(2, "0")} {itemLabel}
      </p>

      <nav aria-label={ariaLabel} className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className={cn(navBtnBase, navBtnTone)}
        >
          <LucideIcon name="arrow-left" size={14} />
          <span className="max-[480px]:hidden">Prev</span>
        </button>

        <ul className="flex list-none items-center gap-1.5">
          {pages.map((entry, idx) =>
            entry === "ellipsis" ? (
              <li
                key={`ellipsis-${idx}`}
                aria-hidden="true"
                className={cn(
                  "px-1.5 text-[13px]",
                  isDark ? "text-white/45" : "text-mute"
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
                    "grid h-10 min-w-10 cursor-pointer place-items-center rounded-full border px-2.5 text-[13px] font-medium tabular-nums transition-all duration-250",
                    entry === currentPage
                      ? isDark
                        ? "border-white bg-white text-ink shadow-[0_6px_18px_rgba(255,255,255,0.16)]"
                        : "border-ink bg-ink text-white shadow-[0_6px_18px_rgba(20,20,20,0.16)]"
                      : isDark
                        ? "border-white/18 bg-transparent text-white/75 hover:border-white/50 hover:text-white"
                        : "border-line bg-paper text-mute hover:border-ink hover:text-ink"
                  )}
                >
                  {String(entry).padStart(2, "0")}
                </button>
              </li>
            )
          )}
        </ul>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className={cn(navBtnBase, navBtnTone)}
        >
          <span className="max-[480px]:hidden">Next</span>
          <LucideIcon name="arrow-right" size={14} />
        </button>
      </nav>
    </div>
  );
}
