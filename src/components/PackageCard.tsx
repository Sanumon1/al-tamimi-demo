import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { TourPackage } from "@/data/packages";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";

export function PackageCard({
  pkg,
  priority = false,
  className,
}: {
  pkg: TourPackage;
  priority?: boolean;
  className?: string;
}) {
  const message = `Hello Al Tamimi Travels, I am interested in your ${pkg.title} package. Please share the details.`;

  return (
    <article
      className={cn(
        "card-hover group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-forest-900/10 bg-white",
        className,
      )}
    >
      <Link href={`/packages/${pkg.slug}`} className="image-zoom relative block aspect-[16/11] overflow-hidden">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="rounded-full bg-cream/95 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-forest-900">
            {pkg.category}
          </span>
          {pkg.badge ? (
            <span className="rounded-full bg-gold px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-forest-950">
              {pkg.badge}
            </span>
          ) : null}
        </div>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-forest-950/55 px-3 py-1.5 text-[0.68rem] font-semibold text-white backdrop-blur-md">
          <Clock className="h-3 w-3 text-gold-light" aria-hidden="true" />
          {pkg.duration}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-[0.64rem] font-bold uppercase tracking-[0.16em] text-gold-dark">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {pkg.destinations.slice(0, 3).join(" · ")}
        </p>
        <h3 className="mt-2 font-display text-[1.45rem] leading-tight text-forest-950">
          <Link href={`/packages/${pkg.slug}`} className="transition-colors hover:text-forest-700">
            {pkg.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.84rem] leading-relaxed text-muted">{pkg.summary}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {pkg.attractions.slice(0, 3).map((attraction) => (
            <span
              key={attraction}
              className="rounded-full bg-forest-50 px-2.5 py-1 text-[0.66rem] font-medium text-forest-800"
            >
              {attraction}
            </span>
          ))}
          {pkg.attractions.length > 3 ? (
            <span className="rounded-full bg-forest-50 px-2.5 py-1 text-[0.66rem] font-medium text-forest-800">
              +{pkg.attractions.length - 3}
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-forest-900/10 pt-4">
          <span className="text-[0.7rem] font-semibold text-forest-800">Get best price</span>
          <div className="flex items-center gap-2">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${pkg.title} on WhatsApp`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf7ee] text-[#128c4a] transition-colors hover:bg-[#1faa54] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <Link
              href={`/packages/${pkg.slug}`}
              className="inline-flex items-center gap-1 rounded-full border border-forest-900/15 px-3.5 py-2 text-[0.72rem] font-semibold text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
