import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-[0.72rem] font-medium tracking-wide",
          tone === "light" ? "text-white/70" : "text-muted",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 ? <ChevronRight className="h-3 w-3 opacity-50" aria-hidden="true" /> : null}
            {item.href ? (
              <Link
                href={item.href}
                className={cn("transition-colors", tone === "light" ? "hover:text-white" : "hover:text-forest-900")}
              >
                {item.label}
              </Link>
            ) : (
              <span className={tone === "light" ? "text-white" : "text-forest-900"} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
