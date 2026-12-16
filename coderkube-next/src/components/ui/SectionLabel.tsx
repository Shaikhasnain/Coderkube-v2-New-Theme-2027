import { cn } from "@/utils/cn";
import { BrandCube } from "@/components/ui/BrandCube";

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
        "lbl mb-5 flex items-center gap-[10px] text-[14px] font-medium uppercase tracking-[0.04em]",
        theme === "dark"
          ? "text-white/55 [--cube-top:#5CB2E1] [--cube-side:#178BCC]"
          : "text-mute",
        className
      )}
    >
      <BrandCube variant="label" />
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
