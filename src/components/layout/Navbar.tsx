"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// Routes that open with a full-bleed dark hero image, where the navbar
// should start transparent-on-dark and solidify once the user scrolls.
const DARK_HERO_ROUTES = ["/", "/about", "/bespoke", "/boutiques", "/shop"];

export default function Navbar() {
  const pathname = usePathname();
  const hasDarkHero = DARK_HERO_ROUTES.includes(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!hasDarkHero) return;
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasDarkHero]);

  const transparent = hasDarkHero && !scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        transparent
          ? "bg-transparent py-6"
          : "bg-ivory-200/90 backdrop-blur-md border-b border-ink-900/10 py-4 shadow-[0_1px_0_0_rgba(0,0,0,0.02)]"
      )}
    >
      <nav className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between">
        <Link
          href="/"
          className={cn(
            "font-serif text-2xl tracking-wide transition-colors duration-500",
            transparent ? "text-text-on-dark" : "text-text-on-light"
          )}
        >
          {siteConfig.shortName}
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative py-1 text-caption uppercase tracking-[0.15em] transition-colors duration-300",
                transparent
                  ? "text-text-on-dark/80 hover:text-gold-light"
                  : "text-text-on-light/80 hover:text-gold-dark"
              )}
            >
              {item.label}
              <span
                className={cn(
                  "absolute left-0 -bottom-0.5 h-px w-0 transition-all duration-300 ease-out group-hover:w-full",
                  transparent ? "bg-gold-light" : "bg-gold-dark"
                )}
              />
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
          className={cn(
            "lg:hidden transition-colors duration-300",
            transparent ? "text-text-on-dark" : "text-text-on-light"
          )}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-ivory-200 border-t border-ink-900/10"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-headline font-serif text-text-on-light border-b border-ink-900/5 last:border-none"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
