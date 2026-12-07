import type { Metadata } from "next";
import { ArrowUpRight, BadgeCheck, CalendarCheck, Headphones, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PackagesExplorer } from "@/components/PackagesExplorer";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import { packages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Kerala Holiday Packages — Wayanad, Munnar, Thekkady & More",
  description:
    "Browse Kerala holiday packages from Al Tamimi Travels: Wayanad weekend breaks, Munnar tea trails, Thekkady wildlife, Fort Kochi heritage, backwater houseboats, honeymoons and custom family trips.",
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Kerala Holiday Packages | Al Tamimi Travels",
    description:
      "Ten thoughtfully designed Kerala itineraries, each customisable to your dates, pace and group.",
    images: ["/images/alleppey.jpg"],
  },
};

const steps = [
  {
    icon: Sparkles,
    title: "Tell us your idea",
    body: "Dates, people, places that excite you and anything you would rather skip. A rough idea is enough.",
  },
  {
    icon: CalendarCheck,
    title: "Get a tailored plan",
    body: "We suggest a route, the right number of nights, hotel options and a clear quote — usually within a day.",
  },
  {
    icon: Headphones,
    title: "Travel with support",
    body: "Once confirmed, you get a written itinerary and a local team on WhatsApp for the entire trip.",
  },
];

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ style?: string; duration?: string; region?: string }>;
}) {
  const { style, duration, region } = await searchParams;

  return (
    <>
      <PageHero
        image="/images/backwaters.jpg"
        imageAlt="Houseboats on the Kerala backwaters at dusk"
        eyebrow="Holiday packages"
        title={
          <>
            Kerala, the way
            <span className="block italic text-gold-light">you want to see it.</span>
          </>
        }
        description="Ten starting points, endless variations. Every itinerary is private, flexible and quoted for your exact dates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Packages" },
        ]}
      >
        <div className="flex flex-wrap gap-2 text-[0.72rem]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-white/85 backdrop-blur-md">
            <BadgeCheck className="h-3.5 w-3.5 text-gold-light" /> No fixed prices
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-white/85 backdrop-blur-md">
            <CalendarCheck className="h-3.5 w-3.5 text-gold-light" /> Private departures daily
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-white/85 backdrop-blur-md">
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#4ade80]" /> Quote on WhatsApp
          </span>
        </div>
      </PageHero>

      <section className="container-px py-16 sm:py-20">
        <div className="mb-8 grid gap-4 rounded-2xl border border-gold/25 bg-gold/[0.07] px-5 py-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
            <Sparkles className="h-4 w-4" />
          </span>
          <p className="text-[0.82rem] leading-relaxed text-forest-900/80">
            <span className="font-semibold text-forest-950">How pricing works:</span> we do not sell
            one-size-fits-all seats. Each quote depends on your dates, hotel category, vehicle and
            group size — so you only pay for what you actually want.
          </p>
          <Button
            href={whatsappLink("Hello Al Tamimi Travels, please share a quote for a Kerala holiday package.")}
            variant="whatsapp"
            size="sm"
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" /> Get best price
          </Button>
        </div>

        <PackagesExplorer
          initialStyle={style ?? "all"}
          initialDuration={duration ?? "all"}
          initialRegion={region ?? ""}
        />
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From first message
                <span className="block italic text-forest-700">to first step.</span>
              </>
            }
            description="A simple, human process — no forms lost in an inbox, no pressure to book."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 100}>
                <div className="relative h-full rounded-2xl border border-forest-900/10 bg-cream p-6">
                  <span className="font-display text-4xl text-gold/40">0{index + 1}</span>
                  <span className="mt-2 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900 text-gold-light">
                    <step.icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl text-forest-950">{step.title}</h3>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <p className="text-[0.8rem] text-muted">
              Prefer to talk it through?{" "}
              <a
                href={whatsappLink("Hello Al Tamimi Travels, I would like help choosing a Kerala package.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest-800 underline underline-offset-2"
              >
                Message us on WhatsApp
              </a>{" "}
              or call <a href="tel:+918606544005" className="font-semibold text-forest-800 underline underline-offset-2">+91 86065 44005</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-px py-16 sm:py-20">
        <div className="grid items-center gap-8 rounded-3xl bg-forest-950 p-7 text-cream sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="eyebrow eyebrow-light">Something different?</span>
            <h2 className="mt-3 text-3xl leading-tight text-cream sm:text-4xl">
              None of these feels quite right? Good.
              <span className="block italic text-gold-light">Let&apos;s build your own.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[0.9rem] leading-relaxed text-white/60">
              We have planned trips for honeymooners, three-generation families, food lovers,
              photographers and groups of friends. Send us a rough idea and we will turn it into a
              real itinerary.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Button href="/plan-your-trip" size="lg">
              Plan a custom trip <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button
              href={whatsappLink("Hello Al Tamimi Travels, I would like to build a custom Kerala trip. Here is what I have in mind:")}
              variant="light"
              size="lg"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
            </Button>
            <p className="mt-1 text-center text-[0.68rem] text-white/40">
              {packages.length} ready itineraries · unlimited custom ones
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
