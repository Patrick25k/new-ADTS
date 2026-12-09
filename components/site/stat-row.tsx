import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface StatItem {
  value: ReactNode;
  label: ReactNode;
  note?: ReactNode;
  icon?: ReactNode;
}

interface StatRowProps {
  items: StatItem[];
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Figures presented as a ruled row, divided by hairlines. Values
 * and labels are passed in verbatim from each page.
 */
export function StatRow({ items, tone = "light", className }: StatRowProps) {
  const cols =
    items.length >= 4
      ? "grid-cols-2 lg:grid-cols-4"
      : items.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-2";

  return (
    <dl
      className={cn(
        "grid gap-px overflow-hidden rounded-xl",
        cols,
        tone === "dark" ? "bg-white/10" : "bg-border",
        className,
      )}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(
            "flex flex-col items-center justify-start px-4 py-8 text-center md:px-6 md:py-10",
            tone === "dark" ? "bg-ink-2" : "bg-white",
          )}
        >
          {item.icon && (
            <div
              className={cn(
                "order-1 mb-4",
                tone === "dark" ? "text-gold" : "text-primary",
              )}
            >
              {item.icon}
            </div>
          )}
          <dt
            className={cn(
              "order-3 mt-3 text-sm md:text-[0.9375rem]",
              tone === "dark" ? "text-white/75" : "text-foreground/70",
            )}
          >
            {item.label}
          </dt>
          <dd
            className={cn(
              "order-2 t-stat",
              tone === "dark" ? "text-white" : "text-primary",
            )}
          >
            {item.value}
          </dd>
          {item.note && (
            <div
              className={cn(
                "order-4 mt-1 text-xs",
                tone === "dark" ? "text-white/50" : "text-foreground/50",
              )}
            >
              {item.note}
            </div>
          )}
        </div>
      ))}
    </dl>
  );
}
