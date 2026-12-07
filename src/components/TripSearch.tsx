"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, MapPin, Route, Sparkles } from "lucide-react";
import { packageCategories, durationFilters } from "@/data/packages";
import { regions } from "@/data/destinations";

const selectWrap =
  "relative rounded-xl border border-transparent bg-transparent px-3 py-2 transition-colors hover:border-forest-900/10";

export function TripSearch() {
  const router = useRouter();
  const [region, setRegion] = useState("any");
  const [style, setStyle] = useState("any");
  const [duration, setDuration] = useState("all");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (region !== "any") params.set("region", region);
    if (style !== "any") params.set("style", style);
    if (duration !== "all") params.set("duration", duration);
    router.push(`/packages${params.size ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.4rem] border border-white/60 bg-cream/95 p-3 shadow-[0_30px_80px_-30px_rgba(5,26,20,0.65)] backdrop-blur-xl sm:p-4"
      aria-label="Find a holiday package"
    >
      <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_auto] lg:items-center lg:gap-2">
        <div className={selectWrap}>
          <label htmlFor="trip-destination" className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-forest-800">
            <MapPin className="h-3 w-3 text-gold-dark" /> Where to
          </label>
          <select
            id="trip-destination"
            value={region}
            onChange={(event) => setRegion(event.target.value)}
            className="w-full appearance-none bg-transparent py-1 pr-6 font-display text-[1.05rem] text-forest-950 outline-none"
          >
            <option value="any">Anywhere in Kerala</option>
            {regions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className={selectWrap}>
          <label htmlFor="trip-style" className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-forest-800">
            <Sparkles className="h-3 w-3 text-gold-dark" /> Travel style
          </label>
          <select
            id="trip-style"
            value={style}
            onChange={(event) => setStyle(event.target.value)}
            className="w-full appearance-none bg-transparent py-1 pr-6 font-display text-[1.05rem] text-forest-950 outline-none"
          >
            <option value="any">Any style</option>
            {packageCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className={selectWrap}>
          <label htmlFor="trip-duration" className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-forest-800">
            <Route className="h-3 w-3 text-gold-dark" /> How long
          </label>
          <select
            id="trip-duration"
            value={duration}
            onChange={(event) => setDuration(event.target.value)}
            className="w-full appearance-none bg-transparent py-1 pr-6 font-display text-[1.05rem] text-forest-950 outline-none"
          >
            {durationFilters.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="group flex items-center justify-center gap-2 rounded-xl bg-forest-900 px-6 py-4 text-sm font-semibold text-cream transition-colors hover:bg-forest-800 lg:px-5 lg:py-4"
        >
          <Compass className="h-4 w-4 text-gold-light" />
          Find my trip
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
