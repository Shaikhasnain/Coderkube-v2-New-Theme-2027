"use client";

import { cn } from "@/utils/cn";
import { LucideIcon } from "@/components/ui/LucideIcon";

export type ShowcaseViewMode = "mosaic" | "grid";

interface ViewModeToggleProps {
  mode: ShowcaseViewMode;
  onChange: (next: ShowcaseViewMode) => void;
  variant?: "dark" | "light";
  className?: string;
}

export function ViewModeToggle({
  mode,
  onChange,
  variant = "dark",
  className,
}: ViewModeToggleProps) {
  const isDark = variant === "dark";

  const activeCls = isDark
    ? "bg-white text-ink border-white shadow-[0_6px_18px_rgba(255,255,255,0.14)]"
    : "bg-ink text-white border-ink shadow-[0_6px_18px_rgba(20,20,20,0.12)]";

  const idleCls = isDark
    ? "bg-transparent text-white/70 border-white/18 hover:border-white/45 hover:text-white"
    : "bg-paper text-mute border-line hover:border-ink hover:text-ink";

  return (
    <div
      role="group"
      aria-label="Layout view mode"
      className={cn("inline-flex items-center gap-2", className)}
    >
      <button
        type="button"
        onClick={() => onChange("mosaic")}
        aria-pressed={mode === "mosaic"}
        className={cn(
          "pill-interactive inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium uppercase tracking-[0.06em]",
          mode === "mosaic" ? activeCls : idleCls
        )}
      >
        <LucideIcon name="layout-template" size={14} />
        <span>Mosaic</span>
      </button>
      <button
        type="button"
        onClick={() => onChange("grid")}
        aria-pressed={mode === "grid"}
        className={cn(
          "pill-interactive inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium uppercase tracking-[0.06em]",
          mode === "grid" ? activeCls : idleCls
        )}
      >
        <LucideIcon name="layout-grid" size={14} />
        <span>Grid</span>
      </button>
    </div>
  );
}
