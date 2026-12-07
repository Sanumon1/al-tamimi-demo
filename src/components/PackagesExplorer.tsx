"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  packages,
  packageCategories,
  durationFilters,
  type TourPackage,
  type PackageCategory,
} from "@/data/packages";
import { regionLabel, regions, type RegionId } from "@/data/destinations";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";

const regionKeywords: Record<string, string[]> = {
  wayanad: ["wayanad"],
  kozhikode: ["kozhikode", "malabar"],
  kochi: ["kochi"],
  munnar: ["munnar"],
  thekkady: ["thekkady", "periyar"],
  gavi: ["gavi"],
  kerala: ["alleppey", "kovalam", "kumarakom", "vagamon", "varkala", "athirappilly"],
};

type PackagesExplorerProps = {
  initialStyle?: string;
  initialDuration?: string;
  initialRegion?: string;
};

export function PackagesExplorer({
  initialStyle = "all",
  initialDuration = "all",
  initialRegion = "",
}: PackagesExplorerProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState(
    packageCategories.includes(initialStyle as PackageCategory) ? initialStyle : "all",
  );
  const [duration, setDuration] = useState(
    durationFilters.some((item) => item.id === initialDuration) ? initialDuration : "all",
  );
  const [region, setRegion] = useState(
    regions.some((item) => item.id === initialRegion) ? initialRegion : "",
  );

  const filtered = useMemo(
    () => filterPackages(packages, category, duration, region, deferredQuery),
    [category, duration, region, deferredQuery],
  );

  const hasFilters = category !== "all" || duration !== "all" || region !== "" || query !== "";

  return (
    <div>
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50" aria-hidden="true" />
          <label htmlFor="package-search" className="sr-only">
            Search packages
          </label>
          <input
            id="package-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Munnar, honeymoon, houseboat…"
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
        <div className="flex flex-wrap items-center gap-3">
          <p className="flex items-center gap-2 text-[0.78rem] font-medium text-muted">
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" />
            {filtered.length} {filtered.length === 1 ? "package" : "packages"}
          </p>
          {region ? (
            <button
              type="button"
              onClick={() => setRegion("")}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-900/5 px-3 py-1.5 text-[0.7rem] font-semibold text-forest-800"
            >
              {regionLabel(region as RegionId)} focus
              <X className="h-3 w-3" />
            </button>
          ) : null}
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setDuration("all");
                setRegion("");
              }}
              className="text-[0.72rem] font-semibold text-gold-dark link-underline"
            >
              Reset filters
            </button>
          ) : null}
        </div>
      </div>

      <div className="no-scrollbar -mx-5 mb-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          type="button"
          onClick={() => setCategory("all")}
          aria-pressed={category === "all"}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-[0.74rem] font-semibold transition-all",
            category === "all"
              ? "border-forest-900 bg-forest-900 text-cream"
              : "border-forest-900/15 bg-white text-forest-900/70 hover:border-forest-900/40 hover:text-forest-900",
          )}
        >
          All styles
        </button>
        {packageCategories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-[0.74rem] font-semibold transition-all",
              category === item
                ? "border-forest-900 bg-forest-900 text-cream"
                : "border-forest-900/15 bg-white text-forest-900/70 hover:border-forest-900/40 hover:text-forest-900",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mb-8 flex items-center gap-2">
        <label htmlFor="package-duration" className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest-800">
          Duration
        </label>
        <select
          id="package-duration"
          value={duration}
          onChange={(event) => setDuration(event.target.value)}
          className="rounded-full border border-forest-900/15 bg-white px-4 py-2 text-[0.75rem] font-medium text-forest-900 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/15"
        >
          {durationFilters.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg, index) => (
            <Reveal key={pkg.slug} delay={(index % 3) * 80} className="h-full">
              <PackageCard pkg={pkg} className="h-full" />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-forest-900/20 bg-white/60 px-6 py-16 text-center">
          <p className="font-display text-2xl text-forest-950">No packages match those filters.</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Every trip we sell can be customised, so tell us what you are looking for and we will
            build it from scratch.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setDuration("all");
                setRegion("");
              }}
            >
              Clear filters
            </Button>
            <Button
              href={whatsappLink("Hello Al Tamimi Travels, I am looking for a custom Kerala holiday package.")}
              variant="whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" /> Build my trip
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function filterPackages(
  items: TourPackage[],
  category: string,
  duration: string,
  region: string,
  query: string,
) {
  const q = query.trim().toLowerCase();
  const keywords = region ? regionKeywords[region] ?? [] : [];

  return items.filter((pkg) => {
    if (category !== "all" && pkg.category !== category) return false;
    if (duration !== "all" && pkg.durationBucket !== duration) return false;

    if (keywords.length > 0) {
      const regionHaystack = [pkg.title, pkg.destinations.join(" ")].join(" ").toLowerCase();
      if (!keywords.some((keyword) => regionHaystack.includes(keyword))) return false;
    }

    if (!q) return true;
    const haystack = [
      pkg.title,
      pkg.tagline,
      pkg.summary,
      pkg.category,
      pkg.destinations.join(" "),
      pkg.attractions.join(" "),
      pkg.bestFor,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
