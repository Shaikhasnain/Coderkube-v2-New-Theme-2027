import { cn } from "@/utils/cn";

interface SplitHeadingProps {
  text: string;
  emphasisWord?: string;
  className?: string;
  as?: "h1" | "h2";
}

export function SplitHeading({
  text,
  emphasisWord,
  className,
  as = "h2",
}: SplitHeadingProps) {
  const words = text.trim().split(/\s+/);
  const Tag = as;

  return (
    <Tag
      className={cn(
        "big font-medium tracking-[-0.04em] leading-[1.08]",
        className
      )}
    >
      {words.map((word, index) => {
        const isEm =
          emphasisWord && word.toLowerCase() === emphasisWord.toLowerCase();
        return (
          <span key={`${word}-${index}`}>
            {index > 0 ? " " : ""}
            <span className="mask">
              <span>{isEm ? <em className="italic font-normal text-accent">{word}</em> : word}</span>
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
