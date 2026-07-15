"use client";

import { ArrowRight } from "lucide-react";

export default function FooterNewsletterForm() {
  return (
    <form
      className="flex items-center border-b border-ivory-200/25 focus-within:border-gold transition-colors"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        className="flex-1 min-w-0 bg-transparent py-2.5 text-body text-text-on-dark placeholder:text-text-on-dark/40 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="shrink-0 p-2 text-gold hover:text-gold-light transition-colors"
      >
        <ArrowRight size={18} />
      </button>
    </form>
  );
}
