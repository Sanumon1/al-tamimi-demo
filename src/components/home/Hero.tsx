import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import { Reveal } from "@/components/Reveal";

const heroMessage =
  "Hello Al Tamimi Travels, I would like to plan a Kerala holiday. Please share the details.";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-950 sm:min-h-[94svh]">
      <Image
        src="/images/hero-kerala.jpg"
        alt="Panoramic view of tea plantations and misty hills in Munnar, Kerala"
        fill
        priority
        sizes="100vw"
        className="object-cover animate-kenburns"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/85 via-forest-950/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-forest-950/70 to-transparent" />

      <div className="container-px relative z-10 pb-24 pt-40 sm:pb-28 sm:pt-44">
        <Reveal className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold text-forest-950">
              <Star className="h-2.5 w-2.5 fill-current" />
            </span>
            Kerala, curated by locals
            <span className="h-3 w-px bg-white/25" />
            <span className="inline-flex items-center gap-1 text-white/60">
              <MapPin className="h-3 w-3" /> Mukkom, Kozhikode
            </span>
          </div>

          <h1 className="mt-6 text-[2.85rem] leading-[0.98] text-white text-shadow-strong sm:text-[4rem] lg:text-[5.2rem]">
            Discover the Beauty
            <span className="block">of Kerala</span>
            <span className="mt-1 block font-display italic text-gold-light">
              with Al Tamimi Travels
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-white/75 sm:text-lg">
            Your Journey, Our Passion – Explore Kerala&apos;s Most Beautiful Destinations. Private,
            thoughtful holidays designed by a local team who knows every road, rainfall and
            viewpoint.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/packages" size="lg" className="w-full sm:w-auto">
              Explore Packages
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="/plan-your-trip" variant="light" size="lg" className="w-full sm:w-auto">
              Plan Your Trip
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <a
              href={whatsappLink(heroMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-semibold text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-gold sm:justify-start"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#4ade80]" />
              Contact on WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.72rem] font-medium text-white/65">
            <span className="inline-flex items-center gap-1.5">
              <span className="flex items-center gap-0.5 text-gold-light">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-current" />
                ))}
              </span>
              4.9 guest rating
            </span>
            <span className="h-3 w-px bg-white/20" />
            <span>Private departures, every day</span>
            <span className="h-3 w-px bg-white/20" />
            <Link href="/destinations" className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-white">
              Explore destinations <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-10 right-5 z-10 hidden items-center gap-3 text-white/50 lg:flex">
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.22em] [writing-mode:vertical-rl]">
          Scroll to explore
        </span>
        <span className="relative h-16 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-6 animate-[float_2.6s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>

      <div className="absolute bottom-8 right-6 z-10 hidden xl:block">
        <Link
          href="/gallery"
          className="group flex items-center gap-3 rounded-full border border-white/20 bg-forest-950/30 py-2 pl-2 pr-5 text-white backdrop-blur-md transition-colors hover:bg-forest-950/50"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-forest-950">
            <Play className="h-3.5 w-3.5 fill-current" />
          </span>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
            See Kerala in pictures
          </span>
        </Link>
      </div>
    </section>
  );
}
