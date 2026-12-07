import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  Compass,
  MapPin,
  MessageCircle,
  Route,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm, QuickContactCard } from "@/components/EnquiryForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Plan Your Kerala Trip — Free Custom Itinerary",
  description:
    "Plan a custom Kerala holiday with Al Tamimi Travels. Share your dates, group and interests, and get a free personalised itinerary and quote on WhatsApp.",
  alternates: { canonical: "/plan-your-trip" },
  openGraph: {
    title: "Plan Your Kerala Trip | Al Tamimi Travels",
    description:
      "Tell us your dates and travel style. We will design a private Kerala itinerary around you — with a clear quote and no obligation.",
    images: ["/images/munnar-road.jpg"],
  },
};

const steps = [
  {
    icon: MessageCircle,
    title: "You message us",
    body: "Use the form or WhatsApp. Share your dates, group size and the places or experiences you have in mind.",
  },
  {
    icon: Route,
    title: "We draft a route",
    body: "A realistic day-by-day outline with driving times, handpicked stays and the experiences worth adding.",
  },
  {
    icon: CalendarDays,
    title: "You refine it",
    body: "Swap a hotel, add a night, slow the pace. We revise until it fits — there is no charge for planning.",
  },
  {
    icon: BadgeCheck,
    title: "We confirm everything",
    body: "Hotels, driver, timing and final quote in writing. Your trip support stays on WhatsApp throughout.",
  },
];

const plannerWhatsApp = whatsappLink(
  "Hello Al Tamimi Travels, I would like a custom Kerala itinerary. Here are my travel details:",
);

const startingPoints = [
  {
    eyebrow: "Have a rough idea?",
    title: "Browse the packages",
    body: "Ten ready-made starting points, every one customisable for dates, pace and hotel category.",
    href: "/packages",
    cta: "Explore packages",
    icon: Compass,
  },
  {
    eyebrow: "Chasing a place?",
    title: "Explore destinations",
    body: "Thirty-three Kerala destinations with honest notes on timing, access and what is worth your time.",
    href: "/destinations",
    cta: "All destinations",
    icon: MapPin,
  },
  {
    eyebrow: "Travelling for a feeling?",
    title: "Start with experiences",
    body: "Houseboats, tea trails, wildlife, Theyyam, ayurveda and food — build the trip around what you love.",
    href: "/experiences",
    cta: "See experiences",
    icon: Sparkles,
  },
];

export default function PlanYourTripPage() {
  return (
    <>
      <PageHero
        image="/images/munnar-road.jpg"
        imageAlt="Winding road through the tea hills near Munnar, Kerala"
        eyebrow="Plan your trip"
        title={
          <>
            Tell us your dates.
            <span className="block italic text-gold-light">We will do the rest.</span>
          </>
        }
        description="No fixed packages, no pressure, no copy-paste itineraries. Just a proper conversation and a Kerala plan built around you."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Plan your trip" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={plannerWhatsApp} variant="whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> Start on WhatsApp
          </Button>
          <Button href={site.phoneHref} variant="light">
            Call {site.phone}
          </Button>
        </div>
      </PageHero>

      <section className="container-px py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <EnquiryForm
              defaultInterest="Custom Kerala holiday"
              title="Build your Kerala itinerary"
              description="A few details are all we need to start. The more you share, the more useful our first reply will be."
              submitLabel="Get my free itinerary"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="What happens next"
              title={
                <>
                  Simple, human,
                  <span className="block italic text-forest-700">no obligation.</span>
                </>
              }
              description="We usually reply within 30 minutes during office hours. There is no charge for planning, and no pressure to book."
            />

            <div className="mt-8 space-y-0">
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 70}>
                  <div className="flex gap-4 border-b border-forest-900/10 py-5 first:pt-0 last:border-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <step.icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
                        Step {index + 1}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg text-forest-950">{step.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={100} className="mt-7">
              <QuickContactCard />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px">
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Good to include"
                title={
                  <>
                    A little detail goes
                    <span className="block italic text-forest-700">a long way.</span>
                  </>
                }
                description="You do not need a finished plan. Even a rough idea helps us give you something useful on the first reply."
              />
              <div className="mt-6 space-y-2.5">
                {[
                  "Your travel dates, or the month you are considering",
                  "How many adults and children are travelling",
                  "Where you land and leave from — airport or railway station",
                  "Places or experiences you do not want to miss",
                  "Hotel style and a comfortable budget range",
                  "Anything that matters: accessibility, food, pace, celebrations",
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-forest-900/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <Reveal delay={100} className="relative overflow-hidden rounded-3xl bg-forest-900 p-7 text-cream sm:p-9">
              <Image
                src="/images/couple.jpg"
                alt="Couple planning a holiday in Kerala"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover opacity-20"
              />
              <div className="relative">
                <p className="eyebrow eyebrow-light">Travelling as a group?</p>
                <h3 className="mt-3 font-display text-[1.8rem] leading-tight sm:text-[2.2rem]">
                  Families, friends and small corporate groups are welcome.
                </h3>
                <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-white/70">
                  We arrange larger vehicles, multiple rooms, coordinated meals and activities, and
                  itineraries that keep everyone together without feeling herded. Share your group
                  size and ages and we will suggest a route that works.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <Users className="h-4.5 w-4.5 text-gold-light" />
                    <p className="mt-2 text-[0.8rem] font-semibold">Group-friendly stays</p>
                    <p className="mt-1 text-[0.72rem] leading-relaxed text-white/55">
                      Homestays, resorts and houseboats that handle groups well.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <Route className="h-4.5 w-4.5 text-gold-light" />
                    <p className="mt-2 text-[0.8rem] font-semibold">Paced for everyone</p>
                    <p className="mt-1 text-[0.72rem] leading-relaxed text-white/55">
                      Shorter drives, flexible starts and room for different interests.
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button href={plannerWhatsApp} variant="whatsapp" size="sm">
                    <WhatsAppIcon className="h-3.5 w-3.5" /> Ask about groups
                  </Button>
                  <Button href="/contact" variant="light" size="sm">
                    Contact details <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream-dark py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Need a starting point?"
            title={
              <>
                Begin with what
                <span className="block italic text-forest-700">already sounds good.</span>
              </>
            }
            description="Browse, shortlist and send us the bits you like. We will turn them into a route."
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {startingPoints.map((point, index) => (
              <Reveal key={point.title} delay={index * 80} className="h-full">
                <Link
                  href={point.href}
                  className="group flex h-full flex-col rounded-2xl border border-forest-900/10 bg-white p-6 transition-colors hover:border-forest-900/25"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                    <point.icon className="h-4.5 w-4.5" />
                  </span>
                  <p className="mt-4 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
                    {point.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl text-forest-950">{point.title}</h3>
                  <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted">{point.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-forest-800">
                    {point.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
