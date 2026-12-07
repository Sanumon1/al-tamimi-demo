import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
  compact?: boolean;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="Al Tamimi Travels logo"
      className={cn("h-11 w-11", className)}
    >
      <circle cx="24" cy="24" r="22.5" fill="#0d3a2c" stroke="#c4a05a" strokeWidth="1.4" />
      <circle cx="32.5" cy="14.5" r="4.2" fill="#e6cf99" />
      <path
        d="M6.5 33.5 17 18.5l5.6 8.1 4.2-5.6L41.5 34Z"
        fill="#f8f5ed"
        opacity="0.95"
      />
      <path
        d="M6.5 33.5 17 18.5l5.6 8.1 4.2-5.6L41.5 34Z"
        fill="none"
        stroke="#0d3a2c"
        strokeWidth="0.8"
      />
      <path
        d="M20.5 42c0-3.6 1.6-5 3.5-7.2 1.5-1.8 3-3.7 3-6.3"
        fill="none"
        stroke="#c4a05a"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M10 40h28" stroke="#c4a05a" strokeWidth="1.1" strokeLinecap="round" opacity="0.75" />
      <path
        d="M31.5 27.5c2.6-1.7 5.1-1.3 6.2-.2-1.9 1.2-4.1 1.2-6.2.2Z"
        fill="#c4a05a"
      />
    </svg>
  );
}

export function Logo({ variant = "dark", className, compact = false }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display tracking-[0.06em]",
            compact ? "text-[1.15rem]" : "text-[1.3rem]",
            variant === "light" ? "text-white" : "text-forest-900",
          )}
        >
          AL TAMIMI
        </span>
        <span
          className={cn(
            "mt-1 flex items-center gap-1.5 text-[0.56rem] font-bold uppercase tracking-[0.4em]",
            variant === "light" ? "text-gold-light" : "text-gold-dark",
          )}
        >
          <span className="h-px w-4 bg-current opacity-70" />
          Travels
        </span>
      </span>
    </span>
  );
}
