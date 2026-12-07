import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Camera, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import credits from "@/data/image-credits.json";

export const metadata: Metadata = {
  title: "Photography Credits",
  description:
    "Attribution for the openly licensed Kerala photographs used on the Al Tamimi Travels website, including photographers, licences and original Wikimedia Commons sources.",
  alternates: { canonical: "/image-credits" },
  robots: { index: true, follow: true },
};

type Credit = {
  local: string;
  title: string;
  artist: string;
  license: string;
  source: string;
};

const sortedCredits = [...(credits as Credit[])].sort((a, b) =>
  a.local.localeCompare(b.local),
);

function licenseUrl(license: string) {
  if (license.startsWith("CC BY-SA 4.0")) return "https://creativecommons.org/licenses/by-sa/4.0/";
  if (license.startsWith("CC BY-SA 3.0")) return "https://creativecommons.org/licenses/by-sa/3.0/";
  if (license.startsWith("CC BY-SA 2.0")) return "https://creativecommons.org/licenses/by-sa/2.0/";
  if (license.startsWith("CC BY 4.0")) return "https://creativecommons.org/licenses/by/4.0/";
  if (license.startsWith("CC BY 3.0")) return "https://creativecommons.org/licenses/by/3.0/";
  if (license.startsWith("CC BY 2.0")) return "https://creativecommons.org/licenses/by/2.0/";
  if (license.startsWith("CC0")) return "https://creativecommons.org/publicdomain/zero/1.0/";
  return null;
}

export default function ImageCreditsPage() {
  return (
    <>
      <PageHero
        image="/images/western-ghats.jpg"
        imageAlt="The Western Ghats mountain range in Kerala"
        eyebrow="Attribution"
        title={
          <>
            Photography
            <span className="block italic text-gold-light">credits.</span>
          </>
        }
        description="The Kerala photographs on this website are used under open licences. Every image, photographer and original source is listed below."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Photography credits" },
        ]}
        height="md"
      />

      <section className="container-px py-16 sm:py-20">
        <div className="flex flex-col gap-5 rounded-2xl border border-forest-900/10 bg-white p-5 sm:flex-row sm:items-start sm:p-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
            <Info className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-xl text-forest-950">How these images are licensed</h2>
            <p className="mt-2 max-w-3xl text-[0.85rem] leading-relaxed text-muted">
              The photographs below come from Wikimedia Commons and are published under Creative
              Commons or public-domain licences. Attribution is provided to the original photographer
              with a link to the source file and, where applicable, the licence. Images are used as
              illustrative destination photography; they are not photographs of our own hotels,
              vehicles or guests. If you believe an image has been credited incorrectly, please{" "}
              <Link href="/contact" className="font-semibold text-forest-800 underline underline-offset-2">
                contact us
              </Link>{" "}
              and we will correct it promptly.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedCredits.map((credit, index) => {
            const url = licenseUrl(credit.license);
            return (
              <Reveal key={credit.local} delay={(index % 3) * 50} className="h-full">
                <article className="flex h-full gap-3 rounded-2xl border border-forest-900/10 bg-white p-3">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-forest-50">
                    <Image
                      src={credit.local}
                      alt={`Thumbnail of ${credit.title}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[0.78rem] font-semibold leading-snug text-forest-950">
                      {credit.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[0.68rem] text-muted">
                      <Camera className="h-3 w-3 shrink-0" />
                      <span className="truncate">{credit.artist}</span>
                    </p>
                    <p className="mt-0.5 text-[0.66rem] text-muted">
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest-800">
                          {credit.license}
                        </a>
                      ) : (
                        credit.license
                      )}
                    </p>
                    <a
                      href={credit.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-[0.66rem] font-semibold text-forest-800 link-underline"
                    >
                      Source <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-cream-dark px-5 py-5 sm:flex-row sm:items-center">
          <p className="text-[0.78rem] text-muted">
            {sortedCredits.length} photographs credited · Gallery images are illustrative of Kerala.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button href="/gallery" variant="dark" size="sm">
              Back to gallery <ArrowLeft className="h-3.5 w-3.5" />
            </Button>
            <Button href="/contact" variant="outline" size="sm">
              Report a credit issue
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
