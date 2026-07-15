import { cn } from "@/lib/utils";
import Eyebrow from "./Eyebrow";
import TextReveal from "./TextReveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <TextReveal
        as="h2"
        className={cn(
          "font-serif text-display-lg leading-[1.05]",
          light ? "text-text-on-dark" : "text-text-on-light"
        )}
      >
        {title}
      </TextReveal>
      {description && (
        <p
          className={cn(
            "text-body-lg max-w-xl",
            light ? "text-text-on-dark/70" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
