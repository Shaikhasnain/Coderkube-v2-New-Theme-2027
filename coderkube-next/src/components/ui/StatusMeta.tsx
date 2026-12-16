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

export function BreadcrumbPill({
  currentLabel,
  parent,
}: {
  currentLabel: string;
  parent?: { label: string; href: string };
}) {
  return (
    <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-line bg-white/85 px-[14px] py-[6px] text-[13px] text-mute">
      <Link href="/" className="link-sweep transition-colors hover:text-accent">
        Home
      </Link>
      {parent ? (
        <>
          <span>/</span>
          <Link href={parent.href} className="link-sweep transition-colors hover:text-accent">
            {parent.label}
          </Link>
        </>
      ) : null}
      <span>/</span>
      <strong className="truncate max-w-[26ch] font-medium text-ink">
        {currentLabel}
      </strong>
    </div>
  );
}
