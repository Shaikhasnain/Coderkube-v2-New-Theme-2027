import { cn } from "@/utils/cn";

interface RollTextProps {
  label: string;
  className?: string;
  cloneClassName?: string;
}

export function RollText({ label, className, cloneClassName }: RollTextProps) {
  return (
    <span className={cn("roll-text", className)}>
      <span className="roll-text-item roll-text-main">{label}</span>
      <span
        className={cn("roll-text-item roll-text-clone", cloneClassName)}
        aria-hidden="true"
      >
        {label}
      </span>
    </span>
  );
}
