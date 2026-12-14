import Link from "next/link";
import { cn } from "@/utils/cn";

export function StatusMeta({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "meta inline-flex items-center gap-[10px] text-[14px] text-mute",
        className
      )}
    >
      <i className="block w-2 h-2 rounded-full bg-live" />
      <span>{children}</span>
    </p>
  );
}

export function BreadcrumbPill({ currentLabel }: { currentLabel: string }) {
  return (
    <div className="inline-flex items-center gap-2 text-[13px] text-mute border border-line rounded-full px-[14px] py-[6px] bg-white/85">
      <Link href="/" className="transition-colors hover:text-accent">
        Home
      </Link>
      <span>/</span>
      <strong className="font-medium text-ink">{currentLabel}</strong>
    </div>
  );
}
