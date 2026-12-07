"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { destinations, regions, type Destination, type RegionId } from "@/data/destinations";
import { DestinationCard } from "@/components/DestinationCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";

export function DestinationsExplorer({ initialRegion = "all" }: { initialRegion?: string }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [region, setRegion] = useState<string>(
    regions.some((item) => item.id === initialRegion) ? initialRegion : "all",
  );

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return filterDestinations(destinations, region, q);
  }, [deferredQuery, region]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50" aria-hidden="true" />
          <label htmlFor="destination-search" className="sr-only">
            Search destinations
          </label>
          <input
            id="destination-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Wayanad, beaches, waterfalls…"
            className="w-full rounded-full border border-forest-900/15 bg-white py-3.5 pl-11 pr-11 text-sm text-forest-950 outline-none transition-colors placeholder:text-muted/60 focus:border-forest-600 focus:ring-2 focus:ring-forest-600/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-forest-900/5 text-forest-900/60 hover:bg-forest-900/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
        <p className="flex items-center gap-2 text-[0.78rem] font-medium text-muted">
          <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" />
          {filtered.length} {filtered.length === 1 ? "destination" : "destinations"}
          {region !== "all" ? " in this region" : " across Kerala"}
        </p>
      </div>

      <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          type="button"
          onClick={() => setRegion("all")}
          aria-pressed={region === "all"}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-[0.74rem] font-semibold transition-all",
            region === "all"
              ? "border-forest-900 bg-forest-900 text-cream"
              : "border-forest-900/15 bg-white text-forest-900/70 hover:border-forest-900/40 hover:text-forest-900",
          )}
        >
          All Kerala
        </button>
        {regions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRegion(item.id)}
            aria-pressed={region === item.id}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-[0.74rem] font-semibold transition-all",
              region === item.id
                ? "border-forest-900 bg-forest-900 text-cream"
                : "border-forest-900/15 bg-white text-forest-900/70 hover:border-forest-900/40 hover:text-forest-900",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((destination, index) => (
            <Reveal key={destination.slug} delay={(index % 3) * 80}>
              <DestinationCard destination={destination} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-forest-900/20 bg-white/60 px-6 py-16 text-center">
          <p className="font-display text-2xl text-forest-950">No destinations match that search.</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Try a town, region or experience — or tell us what you have in mind and we will suggest
            the right place.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery("");
                setRegion("all");
              }}
            >
              Clear filters
            </Button>
            <Button
              href={whatsappLink("Hello Al Tamimi Travels, I am looking for a destination recommendation in Kerala.")}
              variant="whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" /> Ask us
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function filterDestinations(items: Destination[], region: string, query: string) {
  return items.filter((item) => {
    const matchesRegion = region === "all" || item.region === (region as RegionId);
    if (!matchesRegion) return false;
    if (!query) return true;
    const haystack = [
      item.name,
      item.district,
      item.tagline,
      item.summary,
      ...item.highlights,
      ...item.thingsToDo,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}
