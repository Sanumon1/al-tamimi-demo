import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Clock,
  Compass,
  Headphones,
  Heart,
  Leaf,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
} from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { TripSearch } from "@/components/TripSearch";
import { SectionHeading } from "@/components/SectionHeading";
import { DestinationCard } from "@/components/DestinationCard";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GalleryGrid } from "@/components/GalleryGrid";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/icons";
import { featuredDestinations, destinations } from "@/data/destinations";
import { featuredPackages, packages } from "@/data/packages";
import { experiences } from "@/data/experiences";
import { testimonials } from "@/data/testimonials";
import { faqs } from "@/data/faqs";
import { site, whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const whyUs = [
  {
    icon: MapPin,
    title: "Locally rooted in Mukkom",
    body: "We live here. That means honest advice, trusted drivers and the small detours that guidebooks miss.",
  },
  {
    icon: BadgeCheck,
    title: "Handpicked stays",
    body: "Every hotel, homestay and houseboat is personally checked for comfort, cleanliness and character.",
  },
  {
    icon: CalendarCheck,
    title: "Truly flexible plans",
    body: "Private departures every day, itineraries built around your pace — not a fixed group schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent quotes",
    body: "Clear inclusions, no hidden charges and a written itinerary before you pay a rupee.",
  },
  {
    icon: Headphones,
    title: "WhatsApp support, always",
    body: "A real person from our team is available before, during and after your trip.",
  },
  {
    icon: Leaf,
    title: "Kinder travel",
    body: "We favour local guides, family-run stays and low-impact experiences that benefit Kerala communities.",
  },
];

const stats = [
  { value: "10+", label: "Years of local expertise" },
  { value: "33", label: "Destinations across Kerala" },
  { value: "4.9", label: "Average guest rating" },
  { value: "24×7", label: "WhatsApp trip support" },
];

export default function HomePage() {
  const homeWhatsApp = whatsappLink(
    "Hello Al Tamimi Travels, I am interested in a Kerala holiday. Please share your packages and best price.",
  );

  return (
    <>
      <Hero />

      <div className="relative z-20 -mt-10 sm:-mt-14">
        <div className="container-px">
          <Reveal>
            <TripSearch />
          </Reveal>
        </div>
      </div>

      {/* Intro */}
      <section className="container-px py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/tea-picker.jpg"
                alt="A tea picker working in the green hills of Munnar, Kerala"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-[46%] overflow-hidden rounded-3xl border-[6px] border-cream shadow-xl sm:block lg:-right-8">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/houseboat.jpg"
                  alt="Traditional houseboat on the Kerala backwaters"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -left-3 top-8 hidden rounded-2xl bg-forest-900 px-5 py-4 text-cream shadow-xl sm:block lg:-left-6">
              <p className="font-display text-3xl leading-none text-gold-light">10+</p>
              <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white/60">
                Years planning
                <br />
                Kerala trips
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">Welcome to Al Tamimi Travels</span>
            <h2 className="mt-4 text-[2.2rem] leading-[1.06] text-forest-950 sm:text-[2.8rem] lg:text-[3.3rem]">
              Kerala, planned by people who actually{" "}
              <span className="italic text-forest-700">live here.</span>
            </h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
              We are a small travel studio in Mukkom, Kozhikode, on the road to Wayanad. For us,
              Kerala is not a checklist of sights — it is a monsoon afternoon on a houseboat, a
              plate of biryani in Kozhikode, and a tea estate waking up in the mist.
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
              Whether it is a two-day escape or a two-week family reunion, we design the trip around
              you, then stay close throughout — on WhatsApp, on the road, and whenever you need us.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Private, flexible itineraries",
                "Handpicked stays and drivers",
                "Clear, itemised quotes",
                "Support from a local team",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[0.85rem] font-medium text-forest-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                    <BadgeCheck className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/about" variant="dark">
                Our story <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={homeWhatsApp} variant="outline">
                <WhatsAppIcon className="h-4 w-4" /> Talk to us
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900/10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-cream px-5 py-6 text-center sm:px-6">
              <p className="font-display text-3xl text-forest-900 sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Destinations */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28" id="destinations">
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-forest-50 blur-3xl" />
        <div className="container-px relative">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Explore Kerala"
              title={
                <>
                  Places that stay with you
                  <span className="block italic text-forest-700">long after you leave.</span>
                </>
              }
              description="From Wayanad's misty ridges to Fort Kochi's colonial lanes, these are the Kerala destinations we know and love best."
            />
            <Reveal delay={100} className="shrink-0">
              <Button href="/destinations" variant="outline">
                All 33 destinations <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDestinations.map((destination, index) => (
              <Reveal key={destination.slug} delay={(index % 3) * 90}>
                <DestinationCard destination={destination} priority={index < 3} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-50 px-5 py-4 sm:px-6">
            <p className="text-[0.84rem] text-forest-900">
              <span className="font-semibold">Looking for something specific?</span> Search all 33
              destinations by region, interest or name.
            </p>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-forest-800 link-underline"
            >
              Search destinations <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="container-px">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Holiday packages"
              title={
                <>
                  Trips we love putting
                  <span className="block italic text-forest-700">together.</span>
                </>
              }
              description="Ten thoughtful starting points — every one can be customised for your dates, pace and people."
            />
            <Reveal delay={100} className="shrink-0">
              <Button href="/packages" variant="dark">
                Explore packages <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.slice(0, 6).map((pkg, index) => (
              <Reveal key={pkg.slug} delay={(index % 3) * 90} className="h-full">
                <PackageCard pkg={pkg} className="h-full" priority={index < 3} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-forest-900/10 bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                <Sparkles className="h-4 w-4" />
              </span>
              <p className="text-[0.84rem] leading-relaxed text-muted">
                <span className="font-semibold text-forest-900">No fixed prices here.</span> Every
                quote is tailored to your dates, hotel choice and group size.
              </p>
            </div>
            <Button href="/packages" variant="outline" size="sm">
              Compare all {packages.length} packages <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="relative overflow-hidden bg-forest-950 py-20 text-cream sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-32 top-0 h-[30rem] w-[30rem] rounded-full bg-forest-700/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="container-px relative">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading
                tone="light"
                eyebrow="Why Al Tamimi"
                title={
                  <>
                    Small team.
                    <span className="block italic text-gold-light">Big care.</span>
                  </>
                }
                description="You are not booking a seat on a bus. You are working with a handful of people in Kozhikode who will know your name, your dates and exactly what you want from Kerala."
              />
              <Reveal className="mt-7 flex flex-wrap gap-3" delay={100}>
                <Button href={homeWhatsApp} variant="primary">
                  <WhatsAppIcon className="h-4 w-4" /> Chat with a planner
                </Button>
                <Button href="/about" variant="light">
                  About us
                </Button>
              </Reveal>

              <Reveal className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4" delay={150}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light">
                  <Heart className="h-5 w-5" />
                </div>
                <p className="text-[0.8rem] leading-relaxed text-white/65">
                  <span className="font-semibold text-white">A local promise:</span> if something is
                  not right on your trip, you call us — not a call centre — and we fix it.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {whyUs.map((item, index) => (
                <Reveal key={item.title} delay={(index % 2) * 90}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-colors hover:border-gold/30 hover:bg-white/[0.06] sm:p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/12 text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5">
                      <item.icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="mt-4 font-display text-xl text-cream">{item.title}</h3>
                    <p className="mt-2 text-[0.8rem] leading-relaxed text-white/55">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experiences */}
      <section className="bg-cream-dark py-20 sm:py-24 lg:py-28">
        <div className="container-px">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Kerala experiences"
              title={
                <>
                  Not just places.
                  <span className="block italic text-forest-700">Feelings.</span>
                </>
              }
              description="The moments that make a Kerala holiday: a houseboat drifting at dusk, tea gardens in the rain, a plate of sadya, a Theyyam performance."
            />
            <Reveal delay={100} className="shrink-0">
              <Button href="/experiences" variant="outline">
                All experiences <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {experiences.slice(0, 5).map((experience, index) => (
              <Reveal
                key={experience.slug}
                delay={index * 80}
                className={cn(index === 0 && "sm:col-span-2 lg:row-span-2")}
              >
                <Link
                  href={`/destinations/${experience.destinationSlug}`}
                  className={cn(
                    "group relative block h-full overflow-hidden rounded-3xl bg-forest-900",
                    index === 0 ? "min-h-[320px] lg:min-h-full" : "min-h-[220px]",
                  )}
                >
                  <Image
                    src={experience.image}
                    alt={experience.imageAlt}
                    fill
                    sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <span className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                      {experience.destinationLabel}
                    </span>
                    <h3 className={cn("mt-1.5 font-display leading-tight", index === 0 ? "text-2xl sm:text-3xl" : "text-lg")}>
                      {experience.title}
                    </h3>
                    {index === 0 ? (
                      <p className="mt-2 max-w-md text-[0.82rem] leading-relaxed text-white/65">
                        {experience.description}
                      </p>
                    ) : null}
                    <span className="mt-3 inline-flex items-center gap-1 text-[0.7rem] font-semibold text-white/80">
                      Discover <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-px">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Guest stories"
                title={
                  <>
                    The best part of the job?
                    <span className="block italic text-forest-700">The messages after.</span>
                  </>
                }
                description="A few words from travellers who trusted us with their Kerala holiday."
              />
              <Reveal className="mt-7 rounded-2xl border border-forest-900/10 bg-cream p-5" delay={100}>
                <div className="flex items-center gap-1 text-gold-dark" aria-label="Average guest rating 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="ml-2 text-sm font-bold text-forest-900">4.9 / 5</span>
                </div>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                  Based on guest feedback across our Kerala itineraries.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {testimonials.slice(0, 4).map((testimonial, index) => (
                <Reveal key={testimonial.name} delay={(index % 2) * 100}>
                  <figure className="flex h-full flex-col rounded-2xl border border-forest-900/10 bg-cream p-5 sm:p-6">
                    <Quote className="h-6 w-6 text-gold/50" aria-hidden="true" />
                    <blockquote className="mt-3 flex-1 text-[0.84rem] leading-relaxed text-forest-900/85">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 flex items-center gap-3 border-t border-forest-900/10 pt-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-[0.7rem] font-bold text-cream">
                        {testimonial.name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <span>
                        <span className="block text-[0.78rem] font-semibold text-forest-950">
                          {testimonial.name}
                        </span>
                        <span className="block text-[0.68rem] text-muted">
                          {testimonial.city} · {testimonial.trip}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-forest-950 py-20 sm:py-24 lg:py-28">
        <div className="container-px">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="Postcards from Kerala"
              title={
                <>
                  A little look at
                  <span className="block italic text-gold-light">what is waiting.</span>
                </>
              }
              description="Real Kerala, photographed through our eyes. Tap any image to open the gallery."
            />
            <Reveal delay={100} className="shrink-0">
              <Button href="/gallery" variant="light">
                Open full gallery <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>
          <Reveal className="mt-10">
            <GalleryGrid limit={8} />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-px py-20 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Good to know"
              title={
                <>
                  Questions, answered
                  <span className="block italic text-forest-700">honestly.</span>
                </>
              }
              description="A few things travellers ask us most often. If yours is not here, WhatsApp is the fastest way to get an answer."
            />
            <Reveal className="mt-7 rounded-2xl bg-forest-900 p-5 text-cream" delay={100}>
              <p className="font-display text-xl">Still thinking it through?</p>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-white/60">
                Send us your dates and we will suggest a route, no strings attached.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button href={homeWhatsApp} variant="whatsapp" size="sm">
                  <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
                </Button>
                <Button href="/faq" variant="light" size="sm">
                  All FAQs
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <FaqAccordion items={faqs.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      {/* Contact + form */}
      <section className="relative overflow-hidden bg-cream-dark py-20 sm:py-24 lg:py-28" id="contact">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-forest-100/60 blur-3xl" />
        <div className="container-px relative">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="Contact & booking"
                title={
                  <>
                    Book your holiday
                    <span className="block italic text-forest-700">start to finish.</span>
                  </>
                }
                description="Tell us when you are travelling and what you have in mind. We will reply with a plan, honest advice and the best possible quote."
              />

              <div className="mt-7 space-y-3">
                <a
                  href={site.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-forest-900/10 bg-white p-4 transition-colors hover:border-forest-900/25"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-900 text-cream">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">Call us</span>
                    <span className="mt-0.5 block font-display text-lg text-forest-950">{site.phone}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-forest-900/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest-900" />
                </a>

                <a
                  href={homeWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-forest-900/10 bg-white p-4 transition-colors hover:border-forest-900/25"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1faa54] text-white">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">WhatsApp</span>
                    <span className="mt-0.5 block font-display text-lg text-forest-950">{site.whatsapp}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-forest-900/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest-900" />
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-forest-900/10 bg-white p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">Visit us</span>
                    <span className="mt-0.5 block text-[0.9rem] font-semibold text-forest-950">
                      {site.address.full}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-muted">
                      <Clock className="h-3 w-3" /> {site.hours}
                    </span>
                  </span>
                </div>
              </div>

              <Reveal className="mt-5 overflow-hidden rounded-2xl border border-forest-900/10 bg-white">
                <iframe
                  title="Al Tamimi Travels location in Mukkom, Kozhikode, Kerala"
                  src={site.mapEmbed}
                  width="100%"
                  height="250"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full grayscale-[0.2]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <p className="text-[0.72rem] text-muted">Mukkom, on the Kozhikode–Wayanad road</p>
                  <a
                    href={site.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[0.72rem] font-bold text-forest-800 link-underline"
                  >
                    Get directions <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={100}>
              <EnquiryForm
                defaultInterest="Custom Kerala holiday"
                title="Plan your Kerala holiday"
                description="Fill this in and we will continue the conversation on WhatsApp with a personalised itinerary."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer CTA above footer */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-px">
          <Reveal className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-forest-900/10 bg-cream px-6 py-7 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                <Sun className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl text-forest-950 sm:text-2xl">
                  {site.tagline}
                </p>
                <p className="mt-1 text-[0.8rem] text-muted">
                  Tell us your dates — we will do the rest.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button href="/plan-your-trip" variant="dark">
                Book Your Holiday <Compass className="h-4 w-4" />
              </Button>
              <Button href={homeWhatsApp} variant="outline">
                <WhatsAppIcon className="h-4 w-4" /> Contact on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
