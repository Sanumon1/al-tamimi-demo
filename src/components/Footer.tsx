import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from "@/components/icons";
import { site, defaultWhatsAppMessage, whatsappLink, navLinks } from "@/data/site";
import { featuredDestinations } from "@/data/destinations";
import { featuredPackages } from "@/data/packages";

const exploreLinks = [
  { href: "/destinations", label: "All destinations" },
  { href: "/packages", label: "Holiday packages" },
  { href: "/experiences", label: "Kerala experiences" },
  { href: "/gallery", label: "Photo gallery" },
  { href: "/plan-your-trip", label: "Plan your trip" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-cream">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-forest-700/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-px relative">
        <div className="flex flex-col gap-8 border-b border-white/10 py-12 sm:flex-row sm:items-end sm:justify-between lg:py-16">
          <div className="max-w-xl">
            <span className="eyebrow eyebrow-light">Your journey, our passion</span>
            <h2 className="mt-4 font-display text-[2.2rem] leading-[1.05] text-cream sm:text-[3rem]">
              Let&apos;s plan a Kerala trip
              <span className="block italic text-gold-light">you will talk about for years.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/plan-your-trip"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-light"
            >
              Plan your trip
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={whatsappLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#4ade80]" />
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Al Tamimi Travels — home">
              <Logo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              A local travel studio in Mukkom, Kozhikode, designing thoughtful Kerala holidays —
              from weekend escapes in Wayanad to complete backwater-to-beach journeys.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={site.phoneHref} className="flex items-center gap-3 text-white/75 transition-colors hover:text-gold-light">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
                  <Phone className="h-3.5 w-3.5 text-gold" />
                </span>
                {site.phone}
              </a>
              <a
                href={whatsappLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/75 transition-colors hover:text-gold-light"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
                  <WhatsAppIcon className="h-4 w-4 text-[#4ade80]" />
                </span>
                {site.whatsapp} · WhatsApp
              </a>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/75 transition-colors hover:text-gold-light"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                </span>
                <span>
                  {site.address.street}, {site.address.locality}
                  <br />
                  {site.address.region} {site.address.postalCode}, India
                </span>
              </a>
              <div className="flex items-center gap-3 text-white/55">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                </span>
                {site.hours}
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Al Tamimi Travels on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold-light"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Al Tamimi Travels on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold-light"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold-light"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-[0.66rem] font-bold uppercase tracking-[0.22em] text-gold-light">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.66rem] font-bold uppercase tracking-[0.22em] text-gold-light">
              Popular destinations
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {featuredDestinations.map((destination) => (
                <li key={destination.slug}>
                  <Link
                    href={`/destinations/${destination.slug}`}
                    className="text-sm text-white/60 transition-colors hover:text-cream"
                  >
                    {destination.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.66rem] font-bold uppercase tracking-[0.22em] text-gold-light">
              Popular packages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {featuredPackages.slice(0, 5).map((pkg) => (
                <li key={pkg.slug}>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="group flex items-start justify-between gap-3 text-sm text-white/60 transition-colors hover:text-cream"
                  >
                    <span>
                      {pkg.title}
                      <span className="mt-0.5 block text-[0.68rem] text-white/35">{pkg.duration}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/packages"
              className="mt-4 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-gold-light link-underline"
            >
              See all packages <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[0.72rem] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved. · Mukkom, Kozhikode, Kerala.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/image-credits" className="transition-colors hover:text-white/70">
              Photography credits
            </Link>
            <Link href="/faq" className="transition-colors hover:text-white/70">
              FAQs
            </Link>
            <a href="/sitemap.xml" className="transition-colors hover:text-white/70">
              Sitemap
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3 w-3" aria-hidden="true" />
              <a href={whatsappLink("Hello Al Tamimi Travels, I have a question.")} target="_blank" rel="noopener noreferrer" className="hover:text-white/70">
                Message us
              </a>
            </span>
          </div>
        </div>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-forest-700 via-gold to-forest-700" />
    </footer>
  );
}
