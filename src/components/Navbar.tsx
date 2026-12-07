"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { navLinks, site, defaultWhatsAppMessage, whatsappLink } from "@/data/site";
import { destinations, regions } from "@/data/destinations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || !isHome || open;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "hidden border-b transition-colors duration-500 lg:block",
            solid
              ? "border-forest-900/10 bg-cream text-muted"
              : "border-white/10 bg-forest-950/25 text-white/75 backdrop-blur-sm",
          )}
        >
          <div className="container-px flex h-9 items-center justify-between text-[0.7rem] tracking-wide">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {site.address.street}, {site.address.locality}, {site.address.region}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {site.hours}
              </span>
            </div>
            <div className="flex items-center gap-5">
              <a href={site.phoneHref} className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-70">
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {site.phone}
              </a>
              <a
                href={whatsappLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-70"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#4ade80]" />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "transition-all duration-500",
            solid ? "glass border-b border-forest-900/10 shadow-[0_8px_40px_-24px_rgba(5,26,20,0.55)]" : "bg-transparent",
          )}
        >
          <div className="container-px flex h-[4.6rem] items-center justify-between gap-6">
            <Link href="/" aria-label="Al Tamimi Travels — home" className="shrink-0">
              <Logo variant={solid ? "dark" : "light"} compact />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) =>
                link.href === "/destinations" ? (
                  <div key={link.href} className="group relative">
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition-colors",
                        solid
                          ? isActive(link.href)
                            ? "bg-forest-900/5 text-forest-900"
                            : "text-forest-900/70 hover:text-forest-900"
                          : isActive(link.href)
                            ? "bg-white/10 text-white"
                            : "text-white/80 hover:text-white",
                      )}
                      aria-haspopup="true"
                    >
                      {link.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />
                    </Link>

                    <div className="invisible absolute left-1/2 top-full z-50 w-[540px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="overflow-hidden rounded-3xl border border-forest-900/10 bg-cream p-6 shadow-[0_30px_80px_-30px_rgba(5,26,20,0.5)]">
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                          <p className="col-span-2 mb-2 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold-dark">
                            Where would you like to go?
                          </p>
                          {regions.map((region) => {
                            const regionDest = destinations.find((d) => d.region === region.id && d.featured);
                            return (
                              <Link
                                key={region.id}
                                href={regionDest ? `/destinations/${regionDest.slug}` : "/destinations"}
                                className="group/item rounded-xl px-3 py-2.5 transition-colors hover:bg-forest-900/5"
                              >
                                <span className="flex items-center justify-between text-sm font-semibold text-forest-900">
                                  {region.label}
                                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover/item:opacity-60" />
                                </span>
                                <span className="mt-0.5 block text-[0.7rem] leading-snug text-muted">
                                  {region.blurb}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-forest-900/10 pt-4">
                          <span className="text-[0.72rem] text-muted">33 handpicked places across Kerala</span>
                          <Link
                            href="/destinations"
                            className="inline-flex items-center gap-1 text-[0.75rem] font-bold text-forest-800 link-underline"
                          >
                            View all destinations
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition-colors",
                      solid
                        ? isActive(link.href)
                          ? "bg-forest-900/5 text-forest-900"
                          : "text-forest-900/70 hover:text-forest-900"
                        : isActive(link.href)
                          ? "bg-white/10 text-white"
                          : "text-white/80 hover:text-white",
                    )}
                    aria-current={isActive(link.href) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={site.phoneHref}
                className={cn(
                  "hidden items-center gap-2 rounded-full border px-3.5 py-2 text-[0.78rem] font-semibold transition-colors xl:inline-flex",
                  solid
                    ? "border-forest-900/15 text-forest-900 hover:border-forest-900/40"
                    : "border-white/25 text-white hover:bg-white/10",
                )}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {site.phone}
              </a>
              <Button href="/plan-your-trip" size="sm" className="hidden sm:inline-flex">
                Plan Your Trip
              </Button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                  solid ? "border-forest-900/15 text-forest-900" : "border-white/30 text-white",
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-forest-950/60 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-forest-950 text-cream shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-x-0" : "translate-x-full",
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <Logo variant="light" compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "group flex items-center justify-between border-b border-white/10 py-3.5 font-display text-2xl transition-colors",
                      isActive(link.href) ? "text-gold-light" : "text-cream hover:text-gold-light",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-sans text-[0.6rem] tracking-widest text-white/35">
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold-light">
                Talk to a Kerala specialist
              </p>
              <a href={site.phoneHref} className="mt-2 flex items-center gap-2 font-display text-xl text-cream">
                <Phone className="h-4 w-4 text-gold" />
                {site.phone}
              </a>
              <p className="mt-1 text-xs text-white/50">{site.hours}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button href={whatsappLink(defaultWhatsAppMessage)} variant="whatsapp" size="sm">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </Button>
                <Button href="/plan-your-trip" size="sm">
                  Plan trip
                </Button>
              </div>
            </div>
          </nav>

          <div className="border-t border-white/10 px-6 py-4 text-[0.7rem] text-white/45">
            {site.address.full}
          </div>
        </div>
      </div>
    </>
  );
}
