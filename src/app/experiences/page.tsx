import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Binoculars,
  Compass,
  Droplets,
  Flower2,
  Leaf,
  Sparkles,
  Sunset,
  Utensils,
  Waves,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { experiences, type Experience } from "@/data/experiences";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Kerala Experiences — Houseboats, Tea Trails, Theyyam & More",
  description:
    "Discover the experiences that make a Kerala holiday: backwater houseboats, Munnar tea trails, Periyar wildlife, waterfalls, Theyyam, ayurveda and the Malabar food trail.",
  alternates: { canonical: "/experiences" },
  openGraph: {
    title: "Kerala Experiences | Al Tamimi Travels",
    description:
      "Houseboats, tea trails, wildlife safaris, waterfalls and ritual arts — the moments worth planning a trip around.",
    images: ["/images/houseboat.jpg"],
  },
};

const iconMap: Record<Experience["icon"], ComponentType<{ className?: string }>> = {
  waves: Waves,
  leaf: Leaf,
  binoculars: Binoculars,
  droplets: Droplets,
  sunset: Sunset,
  utensils: Utensils,
  sparkles: Sparkles,
  flower: Flower2,
};

const experienceWhatsApp = whatsappLink(
  "Hello Al Tamimi Travels, I would like to build a Kerala trip around a few experiences. Can you help?",
);

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        image="/images/houseboat.jpg"
        imageAlt="Traditional Kerala houseboat drifting through the Alappuzha backwaters"
        eyebrow="Kerala experiences"
        title={
          <>
            Not just places.
            <span className="block italic text-gold-light">Feelings.</span>
          </>
        }
        description="The houseboat at dusk, tea gardens in the rain, a Theyyam fire lit at midnight — these are the moments our itineraries are built around."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Experiences" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {["Backwaters", "Tea country", "Wildlife", "Culture", "Food", "Wellness"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-medium text-white/85 backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="container-px py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Choose a feeling"
            title={
              <>
                Eight ways to
                <span className="block italic text-forest-700">meet Kerala.</span>
              </>
            }
            description="You do not need to see everything. Pick the experiences that sound like you, and we will stitch them into a route that makes sense."
          />
          <Reveal delay={100} className="lg:pt-2">
            <p className="text-[0.95rem] leading-relaxed text-muted">
              Some travellers come for the backwaters and nothing else. Others want tea hills,
              wildlife and a table full of Malabar food. Both are good trips. The trick is not
              overloading the days — Kerala rewards a slower pace, and the best moments usually
              happen between the planned stops.
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
              Every experience below can be added to a package or used as the starting point for a
              custom itinerary. Tell us which ones appeal and we will handle the permits, stays,
              drivers and timing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/plan-your-trip" variant="dark">
                Build my trip <Compass className="h-4 w-4" />
              </Button>
              <Button href={experienceWhatsApp} variant="outline">
                <WhatsAppIcon className="h-4 w-4" /> Ask a planner
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((experience, index) => {
            const Icon = iconMap[experience.icon];
            const isFeature = index === 0 || index === 5;

            return (
              <Reveal
                key={experience.slug}
                delay={(index % 4) * 80}
                className={isFeature ? "sm:col-span-2" : undefined}
              >
                <article className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.7rem] bg-forest-900">
                  <Image
                    src={experience.image}
                    alt={experience.imageAlt}
                    fill
                    sizes={isFeature ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/35 to-transparent" />
                  <div className="relative p-5 text-white sm:p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-gold-light backdrop-blur-md">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <p className="mt-4 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                      {experience.destinationLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.45rem] leading-tight">
                      {experience.title}
                    </h3>
                    <p className="mt-2 text-[0.8rem] leading-relaxed text-white/65">
                      {experience.description}
                    </p>
                    <Link
                      href={`/destinations/${experience.destinationSlug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-white/90"
                    >
                      Explore the destination
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-950 py-16 text-cream sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-forest-700/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-px relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/couple.jpg"
                alt="Couple enjoying the view on a Kerala holiday"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              tone="light"
              eyebrow="Made around you"
              title={
                <>
                  Tell us the feeling.
                  <span className="block italic text-gold-light">We will find the route.</span>
                </>
              }
              description="Honeymoon, family break, friends' reunion, solo reset — the same state can feel completely different depending on how you travel."
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Private houseboat with an onboard cook",
                "Tea estate walks with local guides",
                "Periyar and Gavi forest safaris",
                "Theyyam and Kathakali performances",
                "Ayurvedic treatments at trusted centres",
                "Kozhikode food walks and home kitchens",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2 text-[0.83rem] leading-relaxed text-white/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" />
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/plan-your-trip" variant="primary">
                Plan my trip <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href={site.phoneHref} variant="light">
                Call {site.phone}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
