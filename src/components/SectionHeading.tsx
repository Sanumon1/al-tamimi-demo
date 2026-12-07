import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className={cn("eyebrow", tone === "light" && "eyebrow-light", align === "center" && "justify-center")}>
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-[2rem] leading-[1.08] sm:text-[2.6rem] lg:text-[3rem]",
          tone === "light" ? "text-cream" : "text-forest-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-[0.98rem] leading-relaxed sm:text-base",
            tone === "light" ? "text-cream/70" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
