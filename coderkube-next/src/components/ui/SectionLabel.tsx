import { cn } from "@/utils/cn";

interface SectionLabelProps {
  index?: string;
  title: string;
  className?: string;
  theme?: "light" | "dark";
}

export function SectionLabel({
  index,
  title,
  className,
  theme = "light",
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "lbl mb-5 flex items-center gap-[10px] text-[14px] font-medium uppercase tracking-[0.04em] before:content-[''] before:w-2 before:h-2 before:rounded-full before:bg-ember before:shrink-0",
        theme === "dark" ? "text-white/55" : "text-mute",
        className
      )}
    >
      {index ? (
        <>
          <em
            className={cn(
              "not-italic tabular-nums",
              theme === "dark" ? "text-white" : "text-ink"
            )}
          >
            {index}
          </em>{" "}
          · {title}
        </>
      ) : (
        title
      )}
    </div>
  );
}
