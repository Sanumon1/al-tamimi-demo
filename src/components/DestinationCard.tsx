import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { regionLabel } from "@/data/destinations";
import { cn } from "@/lib/utils";

export function DestinationCard({
  destination,
  priority = false,
  className,
}: {
  destination: Destination;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={cn(
        "card-hover image-zoom group relative block overflow-hidden rounded-[1.6rem] bg-forest-900",
        className,
      )}
    >
      <div className="relative aspect-[4/5] w-full sm:aspect-[4/3]">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/25 to-transparent" />
      </div>

      <div className="absolute left-3 top-3 flex items-center gap-2">
        <span className="rounded-full bg-cream/95 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest-900 shadow-sm backdrop-blur">
          {regionLabel(destination.region)}
        </span>
      </div>

      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-forest-950/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <p className="flex items-center gap-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-gold-light">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {destination.district} · Kerala
        </p>
        <h3 className="mt-2 font-display text-2xl leading-tight sm:text-[1.65rem]">{destination.name}</h3>
        <p className="mt-1.5 line-clamp-2 max-w-sm text-[0.8rem] leading-relaxed text-white/70">
          {destination.summary}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-white/90">
          Explore destination
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
