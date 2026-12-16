import { RATING_PLATFORMS } from "@/data/site";
import { cn } from "@/utils/cn";
import { LucideIcon } from "./LucideIcon";

export function StarsRow({
  count = 5,
  size = 14,
}: {
  count?: number;
  size?: number;
}) {
  return (
    <span
      role="img"
      className="stars inline-flex items-center gap-[2px] text-accent leading-none"
      aria-label={`${count} stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <LucideIcon
          key={idx}
          name="star"
          size={size}
          className="fill-current stroke-current"
        />
      ))}
    </span>
  );
}

export function RatingBadges({
  pillLayout = false,
}: {
  pillLayout?: boolean;
}) {
  return (
    <div className="rates flex flex-wrap gap-2">
      {RATING_PLATFORMS.map((platform) => (
        <a
          key={platform.name}
          href={platform.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "pill-interactive group border border-line bg-paper text-[13px] hover:border-ink hover:shadow-[0_6px_16px_rgba(20,20,20,0.06)]",
            pillLayout
              ? "inline-flex items-center gap-[7px] rounded-full px-3 py-[6px]"
              : "flex flex-col gap-[3px] rounded-[14px] px-3 py-[7px]"
          )}
        >
          <StarsRow count={platform.stars} size={12} />
          <span>{platform.name}</span>
        </a>
      ))}
    </div>
  );
}
