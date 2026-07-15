"use client";

import Button from "@/components/ui/Button";

export default function ContactForm() {
  return (
    <form
      className="flex flex-col gap-6 bg-ivory-300 p-8 md:p-10"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid sm:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-caption uppercase tracking-[0.15em] text-muted">
            Name
          </span>
          <input
            type="text"
            required
            className="bg-transparent border-b border-ink-900/20 py-2.5 text-body focus:outline-none focus:border-gold-dark"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-caption uppercase tracking-[0.15em] text-muted">
            Email
          </span>
          <input
            type="email"
            required
            className="bg-transparent border-b border-ink-900/20 py-2.5 text-body focus:outline-none focus:border-gold-dark"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-caption uppercase tracking-[0.15em] text-muted">
          Subject
        </span>
        <input
          type="text"
          className="bg-transparent border-b border-ink-900/20 py-2.5 text-body focus:outline-none focus:border-gold-dark"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-caption uppercase tracking-[0.15em] text-muted">
          Message
        </span>
        <textarea
          rows={5}
          required
          className="bg-transparent border-b border-ink-900/20 py-2.5 text-body focus:outline-none focus:border-gold-dark resize-none"
        />
      </label>
      <Button variant="solid" tone="dark" className="self-start mt-2">
        Send Message
      </Button>
    </form>
  );
}
