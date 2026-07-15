"use client";

import Button from "@/components/ui/Button";

export default function NewsletterForm() {
  return (
    <form
      className="mt-4 w-full max-w-md flex flex-col sm:flex-row gap-3"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        className="flex-1 bg-transparent border border-ivory-200/25 px-5 py-3.5 text-body text-text-on-dark placeholder:text-text-on-dark/40 focus:outline-none focus:border-gold"
      />
      <Button variant="solid" tone="light" className="shrink-0">
        Subscribe
      </Button>
    </form>
  );
}
