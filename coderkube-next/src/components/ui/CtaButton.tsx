import Link from "next/link";
import { cn } from "@/utils/cn";
import { LucideIcon } from "./LucideIcon";
import { RollText } from "./RollText";

type CtaVariant = "dark" | "light" | "light-soft";

interface CtaButtonProps {
  href: string;
  label: string;
  variant?: CtaVariant;
  className?: string;
  compact?: boolean;
  external?: boolean;
  id?: string;
  onClick?: () => void;
}

const VARIANT_CLASSES: Record<CtaVariant, { button: string; badge: string }> = {
  dark: {
    button: "bg-ink text-white hover:bg-accent hover:text-white",
    badge: "bg-white text-ink group-hover:text-accent",
  },
  light: {
    button: "bg-paper text-ink hover:bg-accent hover:text-white",
    badge:
      "bg-ink text-white group-hover:bg-white group-hover:text-accent",
  },
  "light-soft": {
    button: "bg-paper text-ink hover:bg-tint-blue hover:text-ink",
    badge: "bg-ink text-white",
  },
};

export function CtaButton({
  href,
  label,
  variant = "dark",
  className,
  compact = false,
  external = false,
  id,
  onClick,
}: CtaButtonProps) {
  const styles = VARIANT_CLASSES[variant];
  const baseClasses = cn(
    "cta group inline-flex items-center whitespace-nowrap rounded-full font-medium leading-none tracking-[-0.01em] cursor-pointer transition-colors duration-300",
    styles.button,
    compact
      ? "gap-2 p-[4px_4px_4px_14px] text-[13px]"
      : "gap-[14px] py-2 pr-2 pl-5 text-[15px]",
    className
  );

  const badgeClasses = cn(
    "btn-ico inline-grid place-items-center shrink-0 rounded-full transition-all duration-350 ease-[cubic-bezier(.22,1,.36,1)]",
    styles.badge,
    compact ? "w-[26px] h-[26px]" : "w-[34px] h-[34px]"
  );

  const content = (
    <>
      <RollText label={label} />{" "}
      <span className={badgeClasses} aria-hidden="true">
        <LucideIcon
          name="arrow-right"
          size={compact ? 12.5 : 14}
          className="transition-transform duration-360 ease-[cubic-bezier(.22,1,.36,1)]"
        />
      </span>
    </>
  );

  if (external || href.startsWith("http")) {
    return (
      <a
        id={id}
        className={baseClasses}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a id={id} className={baseClasses} href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link id={id} className={baseClasses} href={href} onClick={onClick}>
      {content}
    </Link>
  );
}
