import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Camera, Compass, ImageIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { gallery } from "@/data/gallery";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Kerala Photo Gallery — Hills, Backwaters & Beaches",
  description:
    "A photo gallery of Kerala through our eyes: Munnar tea country, Alappuzha houseboats, Varkala sunsets, Periyar wildlife, Theyyam and Malabar food.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Kerala Photo Gallery | Al Tamimi Travels",
    description: "Postcards from Kerala — hills, backwaters, beaches, wildlife, culture and food.",
    images: ["/images/varkala.jpg"],
  },
};

const galleryWhatsApp = whatsappLink(
  "Hello Al Tamimi Travels, I saw your Kerala photo gallery. I would like to plan a similar trip.",
);

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/varkala.jpg"
        imageAlt="Varkala cliff overlooking the Arabian Sea in Kerala"
        eyebrow="Postcards from Kerala"
        title={
          <>
            A little look at
            <span className="block italic text-gold-light">what is waiting.</span>
          </>
        }
        description="Tea hills, quiet canals, long beaches and festival nights — a visual tour of the Kerala we love to share."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      >
        <div className="flex flex-wrap gap-4 text-[0.78rem] text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <ImageIcon className="h-3.5 w-3.5 text-gold-light" /> {gallery.length} photographs
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Camera className="h-3.5 w-3.5 text-gold-light" /> Authentic Kerala
          </span>
          <Link
            href="/image-credits"
            className="inline-flex items-center gap-1.5 text-gold-light link-underline"
          >
            Photo credits <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </PageHero>

      <section className="container-px py-16 sm:py-20 lg:py-24">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="The full gallery"
            title={
              <>
                Kerala, frame by
                <span className="block italic text-forest-700">frame.</span>
              </>
            }
            description="Filter by landscape, wildlife, culture or food. Tap any photograph to view it full size."
          />
          <Reveal delay={100} className="shrink-0">
            <Button href="/packages" variant="outline">
              Find a matching trip <Compass className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <GalleryGrid />

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-forest-50 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-2xl text-[0.8rem] leading-relaxed text-muted">
            <span className="font-semibold text-forest-900">About these photographs.</span> Our
            gallery uses openly licensed Kerala photography from Wikimedia Commons contributors. Each
            image is credited with its photographer and licence on the{" "}
            <Link href="/image-credits" className="font-semibold text-forest-800 underline underline-offset-2">
              photography credits
            </Link>{" "}
            page. Guest trip photos will be added as they are shared with permission.
          </p>
          <Button href={galleryWhatsApp} variant="whatsapp" size="sm" className="shrink-0">
            <WhatsAppIcon className="h-3.5 w-3.5" /> Plan this trip
          </Button>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px grid items-center gap-8 rounded-3xl bg-forest-900 p-7 text-cream sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:p-12">
          <div>
            <SectionHeading
              tone="light"
              eyebrow="Your turn"
              title={
                <>
                  The next photo could be
                  <span className="block italic text-gold-light">yours.</span>
                </>
              }
              description="Tell us the Kerala you have in mind — a quiet beach, a houseboat week, a family road trip — and we will plan the route around it."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/plan-your-trip">
                Plan your trip <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href={galleryWhatsApp} variant="light">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-light">
              Based in
            </p>
            <p className="mt-2 font-display text-2xl">
              {site.address.street}, {site.address.locality}
            </p>
            <p className="mt-1 text-[0.8rem] leading-relaxed text-white/55">
              {site.address.region} {site.address.postalCode}, India
            </p>
            <a
              href={site.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-light link-underline"
            >
              {site.phone} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
