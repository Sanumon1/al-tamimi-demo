"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = gallery
    .filter((item) => active === "All" || item.category === active)
    .slice(0, limit ?? gallery.length);

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(() => {
    setLightbox((current) => (current === null ? null : (current + 1) % filtered.length));
  }, [filtered.length]);
  const prev = useCallback(() => {
    setLightbox((current) => (current === null ? null : (current - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, next, prev]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
        {galleryCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActive(category);
              setLightbox(null);
            }}
            aria-pressed={active === category}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.74rem] font-semibold transition-all",
              active === category
                ? "border-forest-900 bg-forest-900 text-cream"
                : "border-forest-900/15 text-forest-900/70 hover:border-forest-900/40 hover:text-forest-900",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[250px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[230px]">
        {filtered.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightbox(index)}
            className={cn(
              "group relative overflow-hidden rounded-2xl bg-forest-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              item.span === "tall" && "row-span-2",
              item.span === "wide" && "col-span-2",
            )}
            aria-label={`View photo: ${item.caption}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/5 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/15 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
              <span className="block text-[0.58rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                {item.location}
              </span>
              <span className="mt-1 block font-display text-sm leading-snug text-white sm:text-base">
                {item.caption}
              </span>
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted">No photos in this category yet.</p>
      ) : null}

      {lightbox !== null && filtered[lightbox] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo: ${filtered[lightbox].caption}`}
          className="fixed inset-0 z-[80] flex flex-col bg-forest-950/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="text-[0.72rem] tracking-wide text-white/60">
              {lightbox + 1} / {filtered.length}
            </p>
            <button
              type="button"
              onClick={close}
              autoFocus
              aria-label="Close photo viewer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-forest-950/40 text-white transition-colors hover:bg-white/15 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="relative h-[70vh] w-full max-w-5xl">
              <Image
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-forest-950/40 text-white transition-colors hover:bg-white/15 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mx-auto w-full max-w-3xl px-6 pb-6 text-center">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-light">
              {filtered[lightbox].location}
            </p>
            <p className="mt-1 font-display text-xl text-white">{filtered[lightbox].caption}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
