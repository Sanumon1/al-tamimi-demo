import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { faqs } from "@/data/faqs";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Kerala Travel FAQs — Booking, Pricing & Pickups",
  description:
    "Answers to common questions about booking a Kerala holiday with Al Tamimi Travels: pricing, customisation, airport pickups, best season, honeymoons, groups and payment.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Kerala Travel FAQs | Al Tamimi Travels",
    description:
      "Everything you need to know before booking a Kerala holiday with our team in Mukkom, Kozhikode.",
    images: ["/images/thekkady.jpg"],
  },
};

const faqWhatsApp = whatsappLink(
  "Hello Al Tamimi Travels, I have a question about booking a Kerala trip.",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        image="/images/thekkady.jpg"
        imageAlt="Periyar Lake winding through the forest in Thekkady, Kerala"
        eyebrow="Good to know"
        title={
          <>
            Questions,
            <span className="block italic text-gold-light">answered honestly.</span>
          </>
        }
        description="Pricing, pickups, customisation, the best season and how booking works — the things travellers ask us most."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
      />

      <section className="container-px py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Before you book"
              title={
                <>
                  The short
                  <span className="block italic text-forest-700">answers.</span>
                </>
              }
              description="If your question is not here, message us. A real person from the team will reply — usually within 30 minutes during office hours."
            />

            <Reveal delay={100} className="mt-7 rounded-2xl bg-forest-900 p-5 text-cream">
              <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                <MessageCircle className="h-3.5 w-3.5" /> Still unsure?
              </p>
              <p className="mt-2 font-display text-xl">Ask us anything.</p>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-white/60">
                No question is too small. Tell us what you are weighing up and we will give you a
                straight answer.
              </p>
              <div className="mt-4 space-y-2">
                <Button href={faqWhatsApp} variant="whatsapp" size="sm" className="w-full">
                  <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp the team
                </Button>
                <Button href={site.phoneHref} variant="light" size="sm" className="w-full">
                  <Phone className="h-3.5 w-3.5" /> {site.phone}
                </Button>
              </div>
              <p className="mt-3 text-[0.68rem] text-white/40">{site.hours}</p>
            </Reveal>

            <Reveal delay={150} className="mt-4 rounded-2xl border border-forest-900/10 bg-white p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Prefer to browse?
              </p>
              <div className="mt-3 space-y-2.5">
                <Link
                  href="/packages"
                  className="group flex items-center justify-between gap-2 text-[0.82rem] font-semibold text-forest-900"
                >
                  Compare holiday packages
                  <ArrowUpRight className="h-3.5 w-3.5 text-forest-900/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/destinations"
                  className="group flex items-center justify-between gap-2 text-[0.82rem] font-semibold text-forest-900"
                >
                  Explore Kerala destinations
                  <ArrowUpRight className="h-3.5 w-3.5 text-forest-900/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/plan-your-trip"
                  className="group flex items-center justify-between gap-2 text-[0.82rem] font-semibold text-forest-900"
                >
                  Plan a custom trip
                  <ArrowUpRight className="h-3.5 w-3.5 text-forest-900/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <FaqAccordion items={faqs} />
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-cream-dark px-5 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-lg text-forest-950">Ready when you are.</p>
                <p className="mt-1 text-[0.78rem] text-muted">
                  Share your dates and we will suggest a route.
                </p>
              </div>
              <Button href="/plan-your-trip" variant="dark" size="sm">
                Plan my trip <Compass className="h-3.5 w-3.5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
