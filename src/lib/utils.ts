import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge doesn't know about our custom @theme font-size scale
// (display-2xl, headline, etc.) or color tokens, so without this it
// misclassifies e.g. "text-display-lg" as a text-color utility and
// silently drops it when merged alongside "text-text-on-light".
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-2xl",
            "display-xl",
            "display-lg",
            "headline",
            "body-lg",
            "body",
            "caption",
            "overline",
          ],
        },
      ],
      "text-color": [
        {
          text: [
            "ink-900",
            "ink-800",
            "ink-700",
            "ivory-100",
            "ivory-200",
            "ivory-300",
            "gold",
            "gold-light",
            "gold-dark",
            "text-on-dark",
            "text-on-light",
            "muted",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
