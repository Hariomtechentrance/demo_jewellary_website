import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  tone?: "dark" | "light";
};

export default function Marquee({ items, className, tone = "dark" }: MarqueeProps) {
  const content = items.join("   •   ");

  return (
    <div
      className={cn(
        "overflow-hidden whitespace-nowrap border-y py-5",
        tone === "dark"
          ? "border-ivory-200/15 bg-ink-900"
          : "border-ink-900/10 bg-ivory-200",
        className
      )}
    >
      <div className="inline-flex w-max animate-marquee">
        {[0, 1].map((i) => (
          <span
            key={i}
            aria-hidden={i === 1}
            className={cn(
              "mx-6 font-serif italic text-2xl md:text-3xl tracking-wide",
              tone === "dark" ? "text-text-on-dark/80" : "text-text-on-light/70"
            )}
          >
            {content}
          </span>
        ))}
      </div>
    </div>
  );
}
