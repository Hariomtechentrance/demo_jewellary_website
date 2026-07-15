import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy — Maison Averil",
  description: "How Maison Averil collects, uses, and protects your information.",
};

const sections = [
  {
    title: "Information We Collect",
    // PLACEHOLDER: replace with real privacy policy copy before launch.
    body: "We collect information you provide directly to us, such as your name, email, shipping address, and payment details when you make a purchase, request a consultation, or sign up for our mailing list. We also collect limited technical data — like browser type and pages visited — to keep the site secure and improve the shopping experience.",
  },
  {
    title: "How We Use Your Information",
    body: "Your information is used to process orders, schedule consultations, respond to inquiries, and — with your consent — send updates about new collections and private viewings. We never sell your personal information to third parties.",
  },
  {
    title: "Data Retention & Security",
    body: "Order and consultation records are retained as required for warranty and tax purposes. We use industry-standard safeguards to protect your data, including encrypted checkout and restricted internal access.",
  },
  {
    title: "Your Rights",
    body: `You may request access to, correction of, or deletion of your personal information at any time by contacting us at ${siteConfig.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Eyebrow>Legal</Eyebrow>
        <TextReveal as="h1" className="font-serif text-display-lg leading-[1.05] mt-3">
          Privacy Policy
        </TextReveal>
        <p className="text-caption text-muted mt-4">Last updated January 2026</p>

        <div className="flex flex-col gap-10 mt-14">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-headline mb-3">{s.title}</h2>
              <p className="text-body-lg text-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
