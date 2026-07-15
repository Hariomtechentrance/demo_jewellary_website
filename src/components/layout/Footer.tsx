import Link from "next/link";
import { Gem, Mail, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { categoryLabels } from "@/lib/products";
import { FacebookIcon, InstagramIcon, PinterestIcon } from "@/components/ui/SocialIcons";
import FooterNewsletterForm from "./FooterNewsletterForm";

const trustBadges = [
  { icon: ShieldCheck, label: "Lifetime Guarantee" },
  { icon: Truck, label: "Fully Insured Shipping" },
  { icon: Gem, label: "Complimentary Resizing" },
];

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.social.pinterest, label: "Pinterest", Icon: PinterestIcon },
  { href: siteConfig.social.facebook, label: "Facebook", Icon: FacebookIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900 text-text-on-dark">
      <div className="border-b border-ivory-200/10">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center sm:justify-start gap-3">
              <Icon size={20} className="text-gold shrink-0" />
              <span className="text-caption uppercase tracking-[0.1em] text-text-on-dark/70">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] gap-12">
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-3 w-fit">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold text-gold font-serif text-lg">
              MA
            </span>
            <span className="font-serif text-2xl tracking-wide">
              {siteConfig.name}
            </span>
          </Link>
          <p className="text-body text-text-on-dark/60 max-w-sm">
            {siteConfig.description}
          </p>

          <ul className="flex flex-col gap-3 mt-2">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-gold mt-1 shrink-0" />
              <span className="text-body text-text-on-dark/70">
                {siteConfig.address}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold shrink-0" />
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="text-body text-text-on-dark/70 hover:text-gold-light transition-colors"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold shrink-0" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-body text-text-on-dark/70 hover:text-gold-light transition-colors"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-3 mt-2">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center border border-ivory-200/20 text-text-on-dark/70 hover:border-gold hover:text-gold transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-overline uppercase tracking-[0.2em] text-gold">
            Collections
          </span>
          <ul className="flex flex-col gap-3">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <li key={key}>
                <Link
                  href={`/shop?category=${key}`}
                  className="text-body text-text-on-dark/70 hover:text-gold-light transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-overline uppercase tracking-[0.2em] text-gold">
            Maison
          </span>
          <ul className="flex flex-col gap-3">
            {siteConfig.footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-body text-text-on-dark/70 hover:text-gold-light transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-overline uppercase tracking-[0.2em] text-gold">
            Stay Connected
          </span>
          <p className="text-body text-text-on-dark/60">
            New arrivals, private viewings, and atelier stories — no more than
            twice a month.
          </p>
          <FooterNewsletterForm />
        </div>
      </div>

      <div className="border-t border-ivory-200/10">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-caption text-text-on-dark/40">
          <span>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            {siteConfig.legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-text-on-dark/70 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
