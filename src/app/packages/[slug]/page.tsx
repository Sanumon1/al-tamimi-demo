import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Headphones,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PackageCard } from "@/components/PackageCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { packages, getPackage } from "@/data/packages";
import { site, whatsappLink } from "@/data/site";

const BASE_URL = "https://altamimitravels.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) return { title: "Package not found" };

  return {
    title: `${pkg.title} — ${pkg.duration}`,
    description: `${pkg.summary} Customisable ${pkg.category.toLowerCase()} package from Al Tamimi Travels, Kozhikode. Enquire on WhatsApp for the best price.`,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.title} | Al Tamimi Travels`,
      description: pkg.summary,
      images: [{ url: pkg.image, alt: pkg.imageAlt }],
      type: "article",
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const related = packages
    .filter(
      (item) =>
        item.slug !== pkg.slug &&
        (item.category === pkg.category ||
          item.destinations.some((destination) => pkg.destinations.includes(destination))),
    )
    .slice(0, 3);

  const fallback = packages.filter((item) => item.slug !== pkg.slug && item.featured).slice(0, 3);
  const relatedPackages = related.length >= 2 ? related : fallback;

  const enquiryMessage = `Hello Al Tamimi Travels, I am interested in your ${pkg.title} package (${pkg.duration}). Please share the itinerary and best price.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.summary,
    image: `${BASE_URL}${pkg.image}`,
    url: `${BASE_URL}/packages/${pkg.slug}`,
    touristType: pkg.category,
    itinerary: {
      "@type": "ItemList",
      itemListElement: pkg.itinerary.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${day.day}: ${day.title}`,
        description: day.details,
      })),
    },
    offers: {
      "@type": "Offer",
      url: `${BASE_URL}/packages/${pkg.slug}`,
      availability: "https://schema.org/InStock",
      description: "Pricing on request. Custom quotes based on dates, group size and hotel category.",
      seller: { "@type": "TravelAgency", name: site.name },
    },
    provider: {
      "@type": "TravelAgency",
      name: site.name,
      telephone: "+91-8606544005",
      url: BASE_URL,
    },
  };

  return (
    <>
      <PageHero
        image={pkg.image}
        imageAlt={pkg.imageAlt}
        eyebrow={`${pkg.category} · ${pkg.duration}`}
        title={pkg.title}
        description={pkg.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Packages", href: "/packages" },
          { label: pkg.title },
        ]}
        height="lg"
      >
        <div className="flex flex-wrap gap-2">
          {pkg.destinations.slice(0, 4).map((destination) => (
            <span
              key={destination}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-medium text-white/85 backdrop-blur-md"
            >
              <MapPin className="h-3 w-3 text-gold-light" /> {destination}
            </span>
          ))}
          {pkg.badge ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-[0.72rem] font-bold text-forest-950">
              <Sparkles className="h-3 w-3" /> {pkg.badge}
            </span>
          ) : null}
        </div>
      </PageHero>

      <section className="container-px py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <GlanceCard icon={Clock} label="Duration" value={pkg.duration} />
              <GlanceCard icon={MapPin} label="Starts from" value="Mukkom / Kozhikode" />
              <GlanceCard icon={Users} label="Best for" value={pkg.bestFor} />
              <GlanceCard icon={CalendarDays} label="Departures" value="Daily, private" />
            </div>

            <div className="mt-10">
              <span className="eyebrow">The trip</span>
              <h2 className="mt-3 text-3xl leading-tight text-forest-950 sm:text-4xl">
                What this holiday looks like
              </h2>
              {pkg.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {pkg.attractions.map((attraction) => (
                <span
                  key={attraction}
                  className="rounded-full border border-forest-900/10 bg-white px-3 py-1.5 text-[0.76rem] font-medium text-forest-800"
                >
                  {attraction}
                </span>
              ))}
            </div>

            <div className="mt-12">
              <span className="eyebrow">Day by day</span>
              <h2 className="mt-3 text-3xl leading-tight text-forest-950 sm:text-4xl">Your itinerary</h2>
              <p className="mt-3 max-w-2xl text-[0.88rem] leading-relaxed text-muted">
                This is a suggested flow, not a rigid schedule. We can slow it down, add a night or
                swap a stop — just tell us what you prefer.
              </p>

              <ol className="mt-7 space-y-0">
                {pkg.itinerary.map((day, index) => (
                  <li key={day.day} className="relative flex gap-5 pb-8 last:pb-0">
                    {index < pkg.itinerary.length - 1 ? (
                      <span className="absolute left-[1.15rem] top-10 h-[calc(100%-1.5rem)] w-px bg-forest-900/15" aria-hidden="true" />
                    ) : null}
                    <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-900/15 bg-cream font-display text-sm text-forest-900">
                      {index + 1}
                    </span>
                    <div className="pt-0.5">
                      <span className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold-dark">
                        {day.day}
                      </span>
                      <h3 className="mt-1 font-display text-xl text-forest-950">{day.title}</h3>
                      <p className="mt-1.5 text-[0.87rem] leading-relaxed text-muted">{day.details}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-forest-900/10 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-xl text-forest-950">What&apos;s included</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.83rem] leading-relaxed text-forest-900/80">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-forest-900/10 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sand/60 text-forest-800">
                    <X className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-xl text-forest-950">Not included</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.83rem] leading-relaxed text-muted">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-900/30" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-[0_24px_60px_-40px_rgba(5,26,20,0.45)]">
              <div className="bg-forest-900 p-6 text-cream">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-light">
                  {pkg.duration}
                </p>
                <h2 className="mt-2 font-display text-[1.7rem] leading-tight">{pkg.title}</h2>
                <p className="mt-3 text-[0.9rem] font-semibold text-gold-light">Get best price</p>
                <p className="mt-1 text-[0.7rem] leading-relaxed text-white/50">
                  Pricing is tailored to your dates, hotel category and group size.
                </p>
              </div>
              <div className="p-5">
                <Button
                  href={whatsappLink(enquiryMessage)}
                  variant="whatsapp"
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
                </Button>
                <Button href={site.phoneHref} variant="outline" className="mt-2 w-full">
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </Button>
                <div className="mt-4 space-y-2.5 border-t border-forest-900/10 pt-4 text-[0.75rem] text-muted">
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest-600" /> No hidden charges
                  </p>
                  <p className="flex items-center gap-2">
                    <BadgeCheck className="h-3.5 w-3.5 text-forest-600" /> Handpicked stays
                  </p>
                  <p className="flex items-center gap-2">
                    <Headphones className="h-3.5 w-3.5 text-forest-600" /> 24×7 trip support
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-forest-50 p-5">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-forest-700">
                Good to know
              </p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                The itinerary can be reversed or extended. Pickup is available from Calicut, Cochin
                and Trivandrum airports, or any major Kerala railway station.
              </p>
              <Link
                href="/faq"
                className="mt-3 inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-forest-800 link-underline"
              >
                Read booking FAQs <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <span className="eyebrow">Make it yours</span>
            <h2 className="mt-3 text-3xl leading-tight text-forest-950 sm:text-4xl">
              Every detail can be adjusted
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">
              Add an extra night in the hills, upgrade to a heritage hotel, travel with a private
              guide, or turn this into a longer Kerala circuit. Send us the outline and we will
              quote it properly — no obligation.
            </p>
            <div className="mt-6 space-y-2.5">
              {[
                "Private, air-conditioned vehicle throughout",
                "Hotels chosen for your budget and travel style",
                "Flexible sightseeing, with room to change plans",
                "One point of contact on WhatsApp, from start to finish",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2 text-[0.85rem] text-forest-900/80">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button href="/plan-your-trip" variant="dark">
                Plan a custom version <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="/packages" variant="outline">
                Compare packages
              </Button>
            </div>
          </div>
          <EnquiryForm
            compact
            defaultInterest={`${pkg.title} (${pkg.duration})`}
            title={`Enquire about ${pkg.title}`}
            description="We will reply on WhatsApp with availability, hotel options and a clear quote."
          />
        </div>
      </section>

      <section className="container-px py-16 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">You may also like</span>
            <h2 className="mt-3 text-3xl text-forest-950 sm:text-4xl">Other trips that pair well</h2>
          </div>
          <Button href="/packages" variant="outline" size="sm">
            All packages <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedPackages.map((item, index) => (
            <Reveal key={item.slug} delay={index * 80} className="h-full">
              <PackageCard pkg={item} className="h-full" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="container-px">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Packages", href: "/packages" },
              { label: pkg.title },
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

function GlanceCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-forest-900/10 bg-white p-3.5">
      <Icon className="h-4 w-4 text-gold-dark" />
      <p className="mt-2 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-0.5 text-[0.78rem] font-semibold leading-snug text-forest-950">{value}</p>
    </div>
  );
}
