"use client";

import { useId, useState } from "react";
import { ArrowUpRight, CalendarDays, Check, MessageCircle, Phone, RotateCcw, Send, User, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink, site, defaultWhatsAppMessage } from "@/data/site";
import { packages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { cn } from "@/lib/utils";

type EnquiryFormProps = {
  defaultInterest?: string;
  compact?: boolean;
  title?: string;
  description?: string;
  className?: string;
  submitLabel?: string;
};

const inputClass =
  "w-full rounded-xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-forest-950 shadow-[inset_0_1px_2px_rgba(5,26,20,0.04)] outline-none transition-colors placeholder:text-muted/55 focus:border-forest-600 focus:ring-2 focus:ring-forest-600/15";

const labelClass = "mb-1.5 block text-[0.68rem] font-bold uppercase tracking-[0.12em] text-forest-800";

export function EnquiryForm({
  defaultInterest = "Custom Kerala holiday",
  compact = false,
  title = "Tell us about your trip",
  description = "Share a few details and we will send a tailored itinerary and a clear quote on WhatsApp.",
  className,
  submitLabel = "Send enquiry on WhatsApp",
}: EnquiryFormProps) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [lastLink, setLastLink] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || defaultInterest);
    const date = String(data.get("date") || "").trim();
    const travellers = String(data.get("travellers") || "").trim();
    const message = String(data.get("message") || "").trim();

    const lines = [
      "Hello Al Tamimi Travels, I would like to plan a trip.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Interested in: ${interest}`,
    ];
    if (date) lines.push(`Travel date: ${date}`);
    if (travellers) lines.push(`Travellers: ${travellers}`);
    if (message) lines.push("", `Notes: ${message}`);
    lines.push("", "Please share the itinerary and best price. Thank you!");

    const url = whatsappLink(lines.join("\n"));
    setLastLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={cn("rounded-3xl border border-forest-900/10 bg-white p-7 text-center shadow-sm sm:p-9", className)}>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf7ee] text-[#128c4a]">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-display text-2xl text-forest-950">Your enquiry is ready</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          WhatsApp should have opened in a new tab. If it did not, tap the button below and we will
          reply, usually within 30 minutes during business hours.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Button href={lastLink} variant="whatsapp" size="md">
            <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp
          </Button>
          <Button type="button" variant="outline" size="md" onClick={() => setSubmitted(false)}>
            <RotateCcw className="h-4 w-4" /> Send another
          </Button>
        </div>
        <p className="mt-5 text-[0.7rem] text-muted">
          Prefer to call? <a className="font-semibold text-forest-800 underline underline-offset-2" href={site.phoneHref}>{site.phone}</a>
        </p>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-[0_24px_70px_-40px_rgba(5,26,20,0.5)]", className)}>
      <div className="h-1 w-full bg-gradient-to-r from-forest-800 via-gold to-forest-800" />
      <div className={cn("p-6 sm:p-8", compact && "sm:p-6")}>
        <div className="mb-6">
          <p className="eyebrow">Enquire now</p>
          <h3 className="mt-3 font-display text-2xl leading-tight text-forest-950 sm:text-[1.7rem]">{title}</h3>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{description}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={labelClass}>
                Your name <span className="text-gold-dark">*</span>
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/40" />
                <input
                  id={`${id}-name`}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  minLength={2}
                  className={cn(inputClass, "pl-10")}
                />
              </div>
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={labelClass}>
                WhatsApp number <span className="text-gold-dark">*</span>
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/40" />
                <input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  minLength={6}
                  className={cn(inputClass, "pl-10")}
                />
              </div>
            </div>
          </div>

          {compact ? (
            <input type="hidden" name="interest" value={defaultInterest} />
          ) : (
            <div>
              <label htmlFor={`${id}-interest`} className={labelClass}>
                I&apos;m interested in
              </label>
              <select id={`${id}-interest`} name="interest" defaultValue={defaultInterest} className={inputClass}>
                <option>Custom Kerala holiday</option>
                <optgroup label="Holiday packages">
                  {packages.map((pkg) => (
                    <option key={pkg.slug} value={`${pkg.title} (${pkg.duration})`}>
                      {pkg.title} — {pkg.duration}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Destinations">
                  {destinations.map((destination) => (
                    <option key={destination.slug} value={destination.name}>
                      {destination.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-date`} className={labelClass}>
                Travel date
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/40" />
                <input id={`${id}-date`} name="date" type="date" className={cn(inputClass, "pl-10")} />
              </div>
            </div>
            <div>
              <label htmlFor={`${id}-travellers`} className={labelClass}>
                Travellers
              </label>
              <div className="relative">
                <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/40" />
                <select id={`${id}-travellers`} name="travellers" defaultValue="2 travellers" className={cn(inputClass, "pl-10")}>
                  <option>1 traveller</option>
                  <option>2 travellers</option>
                  <option>3–4 travellers</option>
                  <option>5–8 travellers</option>
                  <option>9–15 travellers</option>
                  <option>16+ travellers</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor={`${id}-message`} className={labelClass}>
              Anything else?
            </label>
            <textarea
              id={`${id}-message`}
              name="message"
              rows={compact ? 3 : 4}
              placeholder="Budget range, hotel preference, children's ages, places you don't want to miss…"
              className={cn(inputClass, "resize-none")}
            />
          </div>

          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#1faa54] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_34px_-16px_rgba(31,170,84,0.75)] transition-colors hover:bg-[#188f46]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {submitLabel}
            <Send className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5" />
          </button>

          <p className="text-center text-[0.68rem] leading-relaxed text-muted/80">
            No spam, no obligation. Your details are only used to plan your trip.
          </p>
        </form>
      </div>
    </div>
  );
}

export function QuickContactCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-3xl bg-forest-900 p-6 text-cream sm:p-7", className)}>
      <p className="eyebrow eyebrow-light">Faster than a form?</p>
      <h3 className="mt-3 font-display text-2xl">Message us directly.</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/65">
        Send a WhatsApp message with your dates and we will start planning right away.
      </p>
      <div className="mt-5 space-y-2.5">
        <Button href={whatsappLink(defaultWhatsAppMessage)} variant="whatsapp" className="w-full">
          <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
        </Button>
        <Button href={site.phoneHref} variant="light" className="w-full">
          <Phone className="h-4 w-4" /> {site.phone}
        </Button>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[0.7rem] text-white/45">
        <MessageCircle className="h-3.5 w-3.5" />
        {site.hours}
        <ArrowUpRight className="ml-auto h-3.5 w-3.5" />
      </div>
    </div>
  );
}
