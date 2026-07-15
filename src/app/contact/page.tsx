import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Eyebrow from "@/components/ui/Eyebrow";
import TextReveal from "@/components/ui/TextReveal";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact — Maison Averil",
  description: "Get in touch with the Maison Averil atelier.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-16">
        <Eyebrow>Contact</Eyebrow>
        <TextReveal
          as="h1"
          className="font-serif text-display-lg leading-[1.05] mt-3 max-w-xl"
        >
          We&apos;d love to hear from you.
        </TextReveal>
      </div>

      <AnimatedSection className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-[0.9fr_1.1fr] gap-16">
        <div className="flex flex-col gap-10">
          <p className="text-body-lg text-muted leading-relaxed max-w-sm">
            Whether you have a question about a piece, want to schedule a
            private viewing, or are interested in a bespoke commission, our
            team typically responds within one business day.
          </p>

          <ul className="flex flex-col gap-6">
            <li className="flex items-start gap-4">
              <Mail size={20} className="text-gold-dark mt-1" />
              <div>
                <p className="text-caption uppercase tracking-[0.15em] text-muted">
                  Email
                </p>
                <p className="text-body-lg">{siteConfig.email}</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Phone size={20} className="text-gold-dark mt-1" />
              <div>
                <p className="text-caption uppercase tracking-[0.15em] text-muted">
                  Phone
                </p>
                <p className="text-body-lg">{siteConfig.phone}</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <MapPin size={20} className="text-gold-dark mt-1" />
              <div>
                <p className="text-caption uppercase tracking-[0.15em] text-muted">
                  Atelier
                </p>
                <p className="text-body-lg">{siteConfig.address}</p>
              </div>
            </li>
          </ul>
        </div>

        <ContactForm />
      </AnimatedSection>
    </div>
  );
}
