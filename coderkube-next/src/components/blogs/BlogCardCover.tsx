import type { BlogArticle } from "@/data/blogs";
import { BrandCube } from "@/components/ui/BrandCube";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { cn } from "@/utils/cn";

const COVER_SURFACES = [
  "bg-tint-blue text-ink",
  "bg-[#161b2e] text-white",
  "bg-tint-peach text-ink",
  "bg-tint-sage text-ink",
  "bg-surface-warm text-ink",
] as const;

export function BlogCardCover({
  article,
  index,
  featuredWide = false,
  className,
}: {
  article: BlogArticle;
  index: number;
  featuredWide?: boolean;
  className?: string;
}) {
  const numIdx = Math.max(0, Number.parseInt(article.number, 10) - 1) || index;
  const surface = COVER_SURFACES[numIdx % COVER_SURFACES.length];
  const isDarkSurface = surface.includes("text-white");

  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-[20px] p-[clamp(18px,2.2vw,28px)]",
        surface,
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-14 -bottom-14 h-52 w-52 rounded-full opacity-35 blur-2xl",
          isDarkSurface ? "bg-accent" : "bg-accent-soft"
        )}
      />

      <div className="relative z-1 flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em]",
            isDarkSurface
              ? "border border-white/16 bg-white/10 text-accent-soft"
              : "border border-ink/10 bg-paper/82 text-ink backdrop-blur-sm"
          )}
        >
          <BrandCube monochrome={isDarkSurface} className="h-3 w-3" />
          <span>{article.topicLabel}</span>
        </span>

        <span
          className={cn(
            "text-[12px] font-medium tabular-nums",
            isDarkSurface ? "text-white/55" : "text-mute"
          )}
        >
          #{article.number}
        </span>
      </div>

      <div
        aria-hidden="true"
        className={cn(
          "relative z-1 my-auto grid gap-2.5 rounded-[16px] border p-4 shadow-[0_14px_34px_rgba(20,20,20,0.08)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02]",
          featuredWide ? "max-w-[82%] p-5" : "w-full",
          isDarkSurface
            ? "border-white/14 bg-white/[0.06]"
            : "border-ink/10 bg-paper/92"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isDarkSurface ? "bg-accent-soft" : "bg-ember"
              )}
            />
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isDarkSurface ? "bg-white/25" : "bg-ink/20"
              )}
            />
          </div>
          <span
            className={cn(
              "text-[10.5px] font-medium uppercase tracking-[0.06em]",
              isDarkSurface ? "text-white/50" : "text-mute"
            )}
          >
            {article.topic === "architecture"
              ? "System Spec"
              : article.topic === "uiux"
                ? "Design Tokens"
                : "Engineering"}
          </span>
        </div>

        <ul className="grid gap-1.5">
          {article.takeaways.slice(0, featuredWide ? 3 : 2).map((point) => (
            <li
              key={point}
              className={cn(
                "flex items-center gap-2 text-[12px] leading-[1.35]",
                isDarkSurface ? "text-white/84" : "text-ink/84"
              )}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="truncate">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-1 flex items-center justify-between gap-3 pt-2">
        <span
          className={cn(
            "text-[11.5px] font-medium",
            isDarkSurface ? "text-white/60" : "text-mute"
          )}
        >
          {article.readTime}
        </span>

        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper text-ink shadow-[0_8px_20px_rgba(20,20,20,0.16)] transition-all duration-350 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-108 group-hover:bg-accent group-hover:text-white group-hover:-rotate-45"
        >
          <LucideIcon name="arrow-right" size={16} />
        </span>
      </div>
    </div>
  );
}
