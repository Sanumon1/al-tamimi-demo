import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  Heart,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "About Al Tamimi Travels — Kerala Travel Planners in Mukkom",
  description:
    "Meet Al Tamimi Travels, a local travel studio in Mukkom, Kozhikode. Since 2016 we have been planning thoughtful, private Kerala holidays with handpicked stays and real local support.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Al Tamimi Travels | Kerala Travel Planners",
    description:
      "A small team in Mukkom, Kozhikode, designing Kerala holidays with local knowledge and genuine care.",
    images: ["/images/tea-picker.jpg"],
  },
};

const values = [
  {
    icon: MapPin,
    title: "Local first",
    body: "We live and work in Kerala. Our advice comes from driving these roads, eating at these kitchens and knowing which stays actually look after guests.",
  },
  {
    icon: ShieldCheck,
    title: "Honest by default",
    body: "Clear inclusions, realistic driving times and no surprise charges. If a plan will not work well, we will tell you before you book it.",
  },
  {
    icon: Heart,
    title: "Care over volume",
    body: "We take on a limited number of trips at a time so every guest gets a real point of contact — not a ticket number in a call centre.",
  },
  {
    icon: Leaf,
    title: "Kinder travel",
    body: "Family-run stays, local guides and low-impact experiences. Tourism should leave Kerala better, not just busier.",
  },
];

const steps = [
  {
    title: "Tell us the basics",
    body: "Your dates, who is travelling, where you land and what you want from the trip. A WhatsApp message is enough to start.",
  },
  {
    title: "We design the route",
    body: "We suggest a realistic pace, handpicked stays and the experiences worth your time. You will get a written outline, not a vague promise.",
  },
  {
    title: "Refine and confirm",
    body: "Change hotels, add a night, swap a stop — we revise until it feels right. Once approved, we confirm hotels, driver and the final quote.",
  },
  {
    title: "Travel with support",
    body: "Your driver stays with you throughout, and our team is on WhatsApp for anything you need, from a restaurant tip to a changed plan.",
  },
];

const aboutWhatsApp = whatsappLink(
  "Hello Al Tamimi Travels, I would like to know more about your team and how you plan Kerala trips.",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/tea-picker.jpg"
        imageAlt="Tea picker working in the green hills of Munnar, Kerala"
        eyebrow="About us"
        title={
          <>
            A small team
            <span className="block italic text-gold-light">with a big map.</span>
          </>
        }
        description="Al Tamimi Travels is a local travel studio in Mukkom, Kozhikode — on the road to Wayanad, and close to the Kerala we love to show."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {["Since 2016", "Mukkom, Kozhikode", "Private Kerala holidays"].map((tag) => (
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
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  It started with
                  <span className="block italic text-forest-700">showing up.</span>
                </>
              }
              description="Before websites and packages, there were friends asking us to plan their Wayanad weekends and family trips home. Word spread the old-fashioned way — one good holiday at a time."
            />
            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted">
              <p>
                We are from Mukkom, a small town on the Kozhikode–Wayanad road. That location shaped
                everything: the hills are an hour away, the coast is close, and we grew up with the
                food, festivals and backroads that guidebooks often skip.
              </p>
              <p>
                Since {site.established}, we have planned private holidays for couples, families,
                friend groups and returning travellers from across India and abroad. Some come for a
                two-day reset in Wayanad; others give us ten days to connect Kochi, Munnar, Thekkady
                and the backwaters. The scale changes, the approach does not.
              </p>
              <p>
                We are not trying to be the biggest travel company in Kerala. We would rather be the
                one you message again the next time you want to come back.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900/10 sm:grid-cols-4">
              {[
                { value: "10+", label: "Years planning" },
                { value: "33", label: "Kerala destinations" },
                { value: "4.9", label: "Guest rating" },
                { value: "24×7", label: "Trip support" },
              ].map((stat) => (
                <div key={stat.label} className="bg-cream px-4 py-5 text-center">
                  <p className="font-display text-2xl text-forest-900 sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="relative">
            <div className="relative aspect-[4/4.8] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/fort-kochi.jpg"
                alt="Colonial-era street in Fort Kochi, Kerala"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -left-4 hidden w-[52%] overflow-hidden rounded-3xl border-[6px] border-cream shadow-xl sm:block lg:-left-8">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/kozhikode-food.jpg"
                  alt="Malabar food from Kozhikode, Kerala"
                  fill
                  sizes="26vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -right-3 top-8 hidden rounded-2xl bg-gold px-5 py-4 text-forest-950 shadow-xl sm:block lg:-right-6">
              <p className="font-display text-2xl leading-none">Local</p>
              <p className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-forest-950/70">
                knowledge,
                <br />
                not guesswork
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <>
                Four things we will
                <span className="block italic text-forest-700">not compromise on.</span>
              </>
            }
            description="These are the rules we hold ourselves to, whether the trip is two nights or two weeks."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80} className="h-full">
                <div className="h-full rounded-2xl border border-forest-900/10 bg-cream p-5 transition-colors hover:border-forest-900/20 sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-light">
                    <value.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl text-forest-950">{value.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-dark py-16 sm:py-20 lg:py-24">
        <div className="container-px grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="How it works"
              title={
                <>
                  From first message
                  <span className="block italic text-forest-700">to final drop.</span>
                </>
              }
              description="A simple, human process — with no obligation to book until the plan feels right."
            />
            <Reveal delay={100} className="mt-7 rounded-2xl bg-forest-900 p-5 text-cream">
              <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                <Sparkles className="h-3.5 w-3.5" /> Planning is free
              </p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-white/65">
                Itineraries and quotes cost nothing. We would rather you book because the plan is
                right, not because you feel pressured.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button href="/plan-your-trip" variant="primary" size="sm">
                  Start planning <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button href={aboutWhatsApp} variant="light" size="sm">
                  <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="space-y-0">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70}>
                <div className="flex gap-5 border-b border-forest-900/10 py-6 first:pt-0 last:border-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest-900/15 bg-white font-display text-base text-forest-900">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-forest-950">{step.title}</h3>
                    <p className="mt-1.5 max-w-xl text-[0.86rem] leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[5/3.6] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/paddy.jpg"
                alt="Green paddy fields in rural Kerala"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/45 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-cream/95 p-4 backdrop-blur">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                  <Users className="h-4.5 w-4.5" />
                </span>
                <p className="text-[0.76rem] leading-relaxed text-forest-900">
                  <span className="font-semibold">A local promise:</span> if something is not right
                  on your trip, you call us — and we fix it.
                </p>
              </div>
            </div>
          </Reveal>
          <div>
            <span className="eyebrow">Our base</span>
            <h2 className="mt-4 text-[2rem] leading-[1.08] text-forest-950 sm:text-[2.6rem]">
              Right where the hills
              <span className="block italic text-forest-700">begin.</span>
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
              Our office is in {site.address.street}, {site.address.locality} — on the Kozhikode–Wayanad
              road. Drop in for a coffee and a map, or call before you arrive.
            </p>
            <div className="mt-5 space-y-2.5 text-[0.86rem] text-forest-900/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                {site.address.full}
              </p>
              <p className="flex items-start gap-2.5">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                Pickups from Calicut, Cochin and Trivandrum airports
              </p>
              <p className="flex items-start gap-2.5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                {site.hours}
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/contact" variant="dark">
                Contact us <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Link
                href="/image-credits"
                className="inline-flex items-center gap-1.5 self-center text-[0.78rem] font-semibold text-forest-800 link-underline"
              >
                Photography credits
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
