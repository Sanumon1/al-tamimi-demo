import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink, defaultWhatsAppMessage } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Al Tamimi Travels — Mukkom, Kozhikode",
  description:
    "Contact Al Tamimi Travels in Mukkom, Kozhikode. Call or WhatsApp +91 86065 44005, see our location on the map, or send a trip enquiry for a tailored Kerala holiday quote.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Al Tamimi Travels | Mukkom, Kozhikode",
    description:
      "Call or WhatsApp +91 86065 44005 to plan your Kerala holiday with a local team in Mukkom, Kozhikode.",
    images: ["/images/kozhikode.jpg"],
  },
};

const contactWhatsApp = whatsappLink(defaultWhatsAppMessage);

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/kozhikode.jpg"
        imageAlt="Kozhikode coastline and city in Kerala"
        eyebrow="Contact & booking"
        title={
          <>
            Let&apos;s start with
            <span className="block italic text-gold-light">a conversation.</span>
          </>
        }
        description="Call, WhatsApp or drop into our Mukkom office. Tell us your dates and we will take it from there — no forms to chase, no call-centre queues."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={site.phoneHref} variant="light">
            <Phone className="h-4 w-4" /> Call now
          </Button>
          <Button href={contactWhatsApp} variant="whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
          </Button>
        </div>
      </PageHero>

      <section className="container-px py-16 sm:py-20 lg:py-24">
        <div className="grid gap-4 sm:grid-cols-3">
          <Reveal className="h-full">
            <a
              href={site.phoneHref}
              className="group flex h-full flex-col rounded-2xl border border-forest-900/10 bg-white p-6 transition-colors hover:border-forest-900/25"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-cream">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <span className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                Call us
              </span>
              <span className="mt-1 font-display text-xl text-forest-950">{site.phone}</span>
              <span className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                Every day, {site.hours.replace("Mon – Sun · ", "")}
              </span>
              <span className="mt-auto flex items-center gap-1 pt-4 text-[0.72rem] font-semibold text-forest-800">
                Tap to call
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>

          <Reveal delay={80} className="h-full">
            <a
              href={contactWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-forest-900/10 bg-white p-6 transition-colors hover:border-forest-900/25"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1faa54] text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                WhatsApp
              </span>
              <span className="mt-1 font-display text-xl text-forest-950">{site.whatsapp}</span>
              <span className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                Fastest way to reach us. Usually a reply within 30 minutes.
              </span>
              <span className="mt-auto flex items-center gap-1 pt-4 text-[0.72rem] font-semibold text-forest-800">
                Open WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <a
              href={site.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-forest-900/10 bg-white p-6 transition-colors hover:border-forest-900/25"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <span className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                Visit us
              </span>
              <span className="mt-1 font-display text-xl leading-snug text-forest-950">
                {site.address.street}, {site.address.locality}
              </span>
              <span className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                {site.address.region} {site.address.postalCode}, India · on the Kozhikode–Wayanad road
              </span>
              <span className="mt-auto flex items-center gap-1 pt-4 text-[0.72rem] font-semibold text-forest-800">
                Get directions
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Find us"
              title={
                <>
                  A real office,
                  <span className="block italic text-forest-700">a real map pin.</span>
                </>
              }
              description="We are based in Mukkom, about 40 minutes from Kozhikode city and an hour and a half from Wayanad's hill stations. Pop in for a chat, or call ahead so we can keep time aside."
            />

            <Reveal className="mt-7 overflow-hidden rounded-2xl border border-forest-900/10 bg-white" delay={80}>
              <iframe
                title="Al Tamimi Travels location in Mukkom, Kozhikode, Kerala"
                src={site.mapEmbed}
                width="100%"
                height="330"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full grayscale-[0.15]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                <p className="flex items-center gap-2 text-[0.72rem] text-muted">
                  <Navigation className="h-3.5 w-3.5 text-gold-dark" />
                  {site.address.full}
                </p>
                <a
                  href={site.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[0.72rem] font-bold text-forest-800 link-underline"
                >
                  Open in Maps <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </Reveal>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-forest-50 p-5">
                <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest-700">
                  <Clock className="h-3.5 w-3.5" /> Office hours
                </p>
                <p className="mt-2 text-[0.85rem] font-semibold text-forest-950">{site.hours}</p>
                <p className="mt-1 text-[0.75rem] leading-relaxed text-muted">
                  Outside these hours, WhatsApp is still the best way to leave a message — we check it
                  for travelling guests.
                </p>
              </div>
              <div className="rounded-2xl bg-forest-50 p-5">
                <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest-700">
                  <MessageCircle className="h-3.5 w-3.5" /> Before you message
                </p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
                  If you can, include your travel dates, number of travellers and where you land. It
                  helps us reply with a useful plan instead of a list of questions.
                </p>
              </div>
            </div>
          </div>

          <Reveal delay={100}>
            <EnquiryForm
              defaultInterest="Custom Kerala holiday"
              title="Tell us about your Kerala trip"
              description="Send this and WhatsApp will open with your details ready to go. We will reply with a route, stay options and a clear quote."
            />
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-forest-900/10 bg-cream px-4 py-3.5 text-[0.72rem] leading-relaxed text-muted">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
              Planning and revisions are free. There is no obligation to book after an enquiry.
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="container-px flex flex-col items-start justify-between gap-5 rounded-3xl bg-forest-950 px-6 py-8 text-cream sm:flex-row sm:items-center sm:px-9">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-light">
              Already have dates?
            </p>
            <p className="mt-2 font-display text-2xl leading-snug sm:text-[1.8rem]">
              Use the trip planner and we will do the rest.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href="/plan-your-trip">
              Plan your trip <Compass className="h-4 w-4" />
            </Button>
            <Button href="/packages" variant="light">
              Browse packages <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className="container-px">
          <p className="text-[0.7rem] text-muted">
            Looking for photography attribution?{" "}
            <Link href="/image-credits" className="font-semibold text-forest-800 link-underline">
              See image credits
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
