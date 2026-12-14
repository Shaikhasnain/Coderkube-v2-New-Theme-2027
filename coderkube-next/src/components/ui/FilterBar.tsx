"use client";

import { useRef } from "react";
import { cn } from "@/utils/cn";

export interface FilterBarOption<T extends string> {
  key: T;
  label: string;
  badge?: string | number;
}

interface FilterBarProps<T extends string> {
  options: Array<FilterBarOption<T>>;
  activeKey: T;
  onSelect: (key: T) => void;
  ariaLabel: string;
  variant?: "tabs-light" | "pills-dark" | "pills-light";
  useTabRole?: boolean;
  className?: string;
}

export function FilterBar<T extends string>({
  options,
  activeKey,
  onSelect,
  ariaLabel,
  variant = "tabs-light",
  useTabRole = false,
  className,
}: FilterBarProps<T>) {
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (!useTabRole) return;
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = options.length - 1;

    if (next >= 0) {
      e.preventDefault();
      btnRefs.current[next]?.focus();
      onSelect(options[next].key);
    }
  };

  return (
    <div
      role={useTabRole ? "tablist" : "group"}
      aria-label={ariaLabel}
      className={cn(
        "flex flex-wrap",
        variant === "tabs-light"
          ? "gap-[6px] p-[5px] rounded-full bg-surface-soft border border-line"
          : "gap-2",
        className
      )}
    >
      {options.map((opt, idx) => {
        const isActive = opt.key === activeKey;

        const variantClasses =
          variant === "tabs-light"
            ? cn(
                "rounded-full px-[18px] py-[9px] text-[13.5px] font-medium inline-flex items-center gap-[6px] cursor-pointer transition-all duration-250 border border-transparent",
                isActive
                  ? "bg-ink text-white shadow-[0_6px_16px_rgba(20,20,20,0.14)]"
                  : "text-mute hover:text-ink"
              )
            : variant === "pills-dark"
              ? cn(
                  "rounded-full border px-[15px] py-[7px] text-[13px] font-medium cursor-pointer transition-all duration-250",
                  isActive
                    ? "bg-white text-ink border-white"
                    : "border-white/22 text-white/75 hover:border-white hover:text-white"
                )
              : cn(
                  "rounded-full border px-[14px] py-[7px] text-[13px] font-medium cursor-pointer transition-all duration-250",
                  isActive
                    ? "bg-ink text-white border-ink"
                    : "bg-white border-line text-mute hover:border-ink hover:text-ink"
                );

        return (
          <button
            key={opt.key}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            id={useTabRole ? `tab-${opt.key.replace(/[^a-z0-9]/gi, "")}` : undefined}
            role={useTabRole ? "tab" : undefined}
            aria-selected={useTabRole ? isActive : undefined}
            aria-pressed={!useTabRole ? isActive : undefined}
            tabIndex={useTabRole ? (isActive ? 0 : -1) : undefined}
            className={cn(isActive && "on", variantClasses)}
            onClick={() => onSelect(opt.key)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          >
            {opt.label}
            {opt.badge !== undefined ? (
              <small
                className={cn(
                  "text-[11px]",
                  isActive ? "opacity-85" : "opacity-100"
                )}
              >
                {opt.badge}
              </small>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
