import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

const notFoundWhatsApp = whatsappLink(
  "Hello Al Tamimi Travels, I was looking for something on your website but could not find it.",
);

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-forest-950 py-24 text-cream">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-forest-700/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-px relative">
        <div className="max-w-2xl">
          <p className="font-display text-[5rem] leading-none text-gold/30 sm:text-[7rem]">404</p>
          <span className="eyebrow eyebrow-light">Lost on the backroads</span>
          <h1 className="mt-4 text-[2.4rem] leading-[1.05] text-white sm:text-[3.4rem]">
            This page took a
            <span className="block italic text-gold-light">different turn.</span>
          </h1>
          <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-white/65">
            The link may be old or the page may have moved. Let&apos;s get you back to planning a
            Kerala holiday — or ask us directly and we will point you the right way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="primary">
              Back to home <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/packages" variant="light">
              <Compass className="h-4 w-4" /> Explore packages
            </Button>
            <Button href={notFoundWhatsApp} variant="whatsapp">
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.78rem] text-white/55">
            <Link href="/destinations" className="inline-flex items-center gap-1.5 hover:text-gold-light">
              <MapPin className="h-3.5 w-3.5" /> Destinations
            </Link>
            <Link href="/experiences" className="hover:text-gold-light">
              Experiences
            </Link>
            <Link href="/gallery" className="hover:text-gold-light">
              Gallery
            </Link>
            <Link href="/contact" className="hover:text-gold-light">
              Contact
            </Link>
            <Link href="/faq" className="hover:text-gold-light">
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
