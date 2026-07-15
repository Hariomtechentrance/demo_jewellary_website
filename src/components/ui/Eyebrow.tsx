import { cn } from "@/lib/utils";

export default function Eyebrow({
  children,
  className,
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-block text-overline uppercase tracking-[0.25em] font-medium",
        light ? "text-gold-light" : "text-gold-dark",
        className
      )}
    >
      {children}
    </span>
  );
}
