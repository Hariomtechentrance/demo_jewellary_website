import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  variant?: "solid" | "outline" | "ghost";
  tone?: "dark" | "light";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  onClick?: never;
};

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 px-8 py-3.5 text-caption font-medium uppercase tracking-[0.15em] transition-colors duration-300 rounded-none";

const variants = {
  solid: {
    dark: "bg-ink-900 text-text-on-dark hover:bg-ink-800",
    light: "bg-gold text-ink-900 hover:bg-gold-light",
  },
  outline: {
    dark: "border border-ink-900/30 text-text-on-light hover:border-ink-900 hover:bg-ink-900 hover:text-text-on-dark",
    light:
      "border border-ivory-200/40 text-text-on-dark hover:border-ivory-200 hover:bg-ivory-200 hover:text-text-on-light",
  },
  ghost: {
    dark: "text-text-on-light hover:text-gold-dark",
    light: "text-text-on-dark hover:text-gold-light",
  },
};

export default function Button({
  variant = "solid",
  tone = "dark",
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    base,
    variants[variant][tone],
    variant === "solid" && "btn-sheen",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
