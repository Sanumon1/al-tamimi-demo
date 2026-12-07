import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type PageHeroProps = {
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  align?: "left" | "center";
  height?: "md" | "lg";
  priority?: boolean;
};

export function PageHero({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  align = "left",
  height = "md",
  priority = true,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative flex items-end overflow-hidden bg-forest-950",
        height === "lg" ? "min-h-[70vh]" : "min-h-[54vh]",
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/65 to-forest-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/60 via-transparent to-transparent" />
      <div className="container-px relative z-10 pb-12 pt-36 sm:pb-16 lg:pb-20">
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {breadcrumbs ? (
            <div className={cn("mb-7", align === "center" && "flex justify-center")}>
              <Breadcrumbs items={breadcrumbs} />
            </div>
          ) : null}
          {eyebrow ? (
            <span className={cn("eyebrow eyebrow-light", align === "center" && "justify-center")}>
              {eyebrow}
            </span>
          ) : null}
          <h1 className="mt-4 text-[2.5rem] leading-[1.02] text-white text-shadow-strong sm:text-[3.5rem] lg:text-[4.5rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
