import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Car,
  Check,
  Clock,
  Lightbulb,
  MapPin,
  Plane,
  Sparkles,
  TrainFront,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationCard } from "@/components/DestinationCard";
import { PackageCard } from "@/components/PackageCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { destinations, getDestination, regionLabel, type Destination } from "@/data/destinations";
import { packages } from "@/data/packages";
import { whatsappLink } from "@/data/site";

const BASE_URL = "https://altamimitravels.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return { title: "Destination not found" };

  return {
    title: `${destination.name} — Kerala Travel Guide & Tours`,
    description: `${destination.summary} Plan a ${destination.name} trip with Al Tamimi Travels, Kozhikode. Best time, highlights and local tips.`,
    alternates: { canonical: `/destinations/${destination.slug}` },
    openGraph: {
      title: `${destination.name} | Al Tamimi Travels`,
      description: destination.summary,
      images: [{ url: destination.image, alt: destination.imageAlt }],
      type: "article",
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const nearby = destinations
    .filter((item) => item.region === destination.region && item.slug !== destination.slug)
    .slice(0, 3);

  const relatedPackages = findRelatedPackages(destination);

  const message = `Hello Al Tamimi Travels, I am interested in visiting ${destination.name}. Please share itinerary suggestions and the best price.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.summary,
    image: `${BASE_URL}${destination.image}`,
    url: `${BASE_URL}/destinations/${destination.slug}`,
    touristType: "Leisure, family, couples and nature travellers",
    address: {
      "@type": "PostalAddress",
      addressLocality: destination.district,
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    includesAttraction: destination.highlights.map((name) => ({
      "@type": "TouristAttraction",
      name,
    })),
  };

  return (
    <>
      <PageHero
        image={destination.image}
        imageAlt={destination.imageAlt}
        eyebrow={`${regionLabel(destination.region)} · ${destination.district}`}
        title={destination.name}
        description={destination.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-medium text-white/85 backdrop-blur-md">
            <CalendarDays className="h-3.5 w-3.5 text-gold-light" /> {destination.bestTime}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-medium text-white/85 backdrop-blur-md">
            <Clock className="h-3.5 w-3.5 text-gold-light" /> Ideal stay: {destination.idealDuration}
          </span>
        </div>
      </PageHero>

      <section className="container-px py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:gap-14">
          <div>
            <span className="eyebrow">Why visit</span>
            <h2 className="mt-3 max-w-2xl text-3xl leading-tight text-forest-950 sm:text-4xl">
              {destination.tagline}
            </h2>
            {destination.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}

            <div className="mt-10">
              <h3 className="font-display text-2xl text-forest-950">Highlights</h3>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {destination.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-start gap-2.5 rounded-xl border border-forest-900/10 bg-white px-4 py-3 text-[0.85rem] text-forest-900"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                    {highlight}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-2xl text-forest-950">Things to do</h3>
              <ol className="mt-4 space-y-3">
                {destination.thingsToDo.map((item, index) => (
                  <li key={item} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-900 font-display text-sm text-gold-light">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-[0.9rem] leading-relaxed text-muted">{item}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 rounded-2xl border border-gold/30 bg-gold/[0.07] p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-gold-dark" />
                <h3 className="font-display text-xl text-forest-950">Local tips from our team</h3>
              </div>
              <ul className="mt-3 space-y-2">
                {destination.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-forest-900/80">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-dark" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/8]">
                <Image
                  src={destination.image}
                  alt={destination.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                    {destination.district}, Kerala
                  </p>
                  <p className="mt-1 font-display text-2xl">{destination.name}</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-[0_24px_60px_-40px_rgba(5,26,20,0.45)]">
              <div className="bg-forest-900 p-5 text-cream">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Plan your visit
                </p>
                <h3 className="mt-2 font-display text-2xl">Good to know</h3>
              </div>
              <div className="divide-y divide-forest-900/8 p-5 text-[0.82rem]">
                <InfoRow icon={CalendarDays} label="Best time" value={destination.bestTime} />
                <InfoRow icon={Clock} label="Ideal duration" value={destination.idealDuration} />
                <InfoRow icon={Plane} label="Nearest airport" value={destination.nearestAirport} />
                <InfoRow icon={TrainFront} label="Nearest railway" value={destination.nearestRailway} />
                <InfoRow icon={Car} label="From Mukkom" value={destination.fromMukkom} />
              </div>
              <div className="border-t border-forest-900/10 p-5 pt-4">
                <Button
                  href={whatsappLink(message)}
                  variant="whatsapp"
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Enquire about {destination.name}
                </Button>
                <Button href="/plan-your-trip" variant="outline" className="mt-2 w-full">
                  Plan a custom trip <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-muted">
                  No fixed prices. We quote after understanding your dates and preferences.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-forest-50 p-5">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-forest-700">
                Share this place
              </p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                Send {destination.name} to someone you would travel here with.
              </p>
              <a
                href={whatsappLink(`Hello! Take a look at ${destination.name} in Kerala — I think we should plan a trip here. Details: https://altamimitravels.com/destinations/${destination.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-forest-800 link-underline"
              >
                Share on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {relatedPackages.length > 0 ? (
        <section className="bg-white py-16 sm:py-20">
          <div className="container-px">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Packages including {destination.name}</span>
                <h2 className="mt-3 text-3xl text-forest-950 sm:text-4xl">Make it part of a bigger trip</h2>
              </div>
              <Button href="/packages" variant="outline" size="sm">
                All packages <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPackages.map((pkg, index) => (
                <Reveal key={pkg.slug} delay={index * 80} className="h-full">
                  <PackageCard pkg={pkg} className="h-full" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {nearby.length > 0 ? (
        <section className="container-px py-16 sm:py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Nearby</span>
              <h2 className="mt-3 text-3xl text-forest-950 sm:text-4xl">More in {regionLabel(destination.region)}</h2>
            </div>
            <Link
              href="/destinations"
              className="hidden items-center gap-1.5 text-[0.78rem] font-bold text-forest-800 link-underline sm:inline-flex"
            >
              All destinations <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <DestinationCard destination={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-cream-dark py-16 sm:py-20">
        <div className="container-px grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <span className="eyebrow">Start planning</span>
            <h2 className="mt-3 text-3xl leading-tight text-forest-950 sm:text-4xl">
              Add {destination.name} to your Kerala itinerary
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">
              We will help you fit {destination.name} into a route that makes sense — with the right
              number of nights, a comfortable stay and realistic drives. Share your dates below and
              we will take it from there.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[0.75rem]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-forest-900">
                <MapPin className="h-3 w-3 text-gold-dark" /> {destination.fromMukkom}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-forest-900">
                <Sparkles className="h-3 w-3 text-gold-dark" /> Customisable itinerary
              </span>
            </div>
            <div className="mt-6">
              <Button href={`/packages`} variant="dark">
                Browse ready-made packages <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <EnquiryForm
            compact
            defaultInterest={`${destination.name} (${destination.idealDuration})`}
            title={`Enquire about ${destination.name}`}
            description="Tell us your dates and we will suggest the best way to include this place in your trip."
          />
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="container-px">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations", href: "/destinations" },
              { label: destination.name },
            ]}
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3 py-3 first:pt-0 last:pb-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
      <div>
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
        <p className="mt-0.5 leading-relaxed text-forest-900">{value}</p>
      </div>
    </div>
  );
}

function findRelatedPackages(destination: Destination) {
  const name = destination.name.toLowerCase();
  const district = destination.district.toLowerCase();
  const label = regionLabel(destination.region).toLowerCase();

  const matches = packages.filter((pkg) => {
    const haystack = [...pkg.destinations, ...pkg.attractions, pkg.title].join(" ").toLowerCase();
    return haystack.includes(name) || haystack.includes(district) || haystack.includes(label);
  });

  if (matches.length >= 3) return matches.slice(0, 3);
  const fallback = packages.filter((pkg) => !matches.includes(pkg) && pkg.featured).slice(0, 3 - matches.length);
  return [...matches, ...fallback].slice(0, 3);
}
