import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DestinationsExplorer } from "@/components/DestinationsExplorer";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { destinations } from "@/data/destinations";
import { site, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Kerala Destinations — 33 Places to Explore",
  description:
    "Explore Wayanad, Munnar, Thekkady, Fort Kochi, Alleppey and 28 more Kerala destinations with local travel experts Al Tamimi Travels in Kozhikode.",
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: "Kerala Destinations | Al Tamimi Travels",
    description:
      "From misty Wayanad hills to the Alleppey backwaters — discover the best of Kerala with a local team.",
    images: ["/images/munnar.jpg"],
  },
};

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const { region } = await searchParams;

  return (
    <>
      <PageHero
        image="/images/munnar.jpg"
        imageAlt="Misty tea hills in Munnar, Kerala"
        eyebrow="Explore Kerala"
        title={
          <>
            Thirty-three places.
            <span className="block italic text-gold-light">One beautiful state.</span>
          </>
        }
        description="Hills, backwaters, beaches, wildlife and food — browse our handpicked Kerala destinations and find where your trip should begin."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations" },
        ]}
      >
        <div className="flex flex-wrap gap-4 text-[0.78rem] text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold-light" /> 7 regions
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold-light" /> 33 destinations
          </span>
          <span className="inline-flex items-center gap-1.5">
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#4ade80]" /> Local advice, always free
          </span>
        </div>
      </PageHero>

      <section className="container-px py-16 sm:py-20">
        <DestinationsExplorer initialRegion={region ?? "all"} />
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px">
          <div className="grid items-center gap-8 rounded-3xl bg-forest-950 p-7 text-cream sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:p-12">
            <div>
              <SectionHeading
                tone="light"
                eyebrow="Not sure where to start?"
                title={
                  <>
                    Tell us what you love.
                    <span className="block italic text-gold-light">We will find the place.</span>
                  </>
                }
                description="Beaches, tea hills, wildlife, food, a slow houseboat week — share your idea and we will suggest a route that fits your dates and pace."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/plan-your-trip" size="md">
                  Plan your trip <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button
                  href={whatsappLink("Hello Al Tamimi Travels, I need help choosing where to go in Kerala.")}
                  variant="whatsapp"
                  size="md"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
                </Button>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-light">
                Our base
              </p>
              <p className="mt-2 font-display text-2xl">{site.address.street}, {site.address.locality}</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-white/55">
                {site.address.region} {site.address.postalCode}, India
              </p>
              <p className="mt-4 text-[0.8rem] leading-relaxed text-white/55">
                We arrange pickups from Calicut, Cochin and Trivandrum airports, and from all major
                Kerala railway stations.
              </p>
              <a
                href={site.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-light link-underline"
              >
                {site.phone} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
