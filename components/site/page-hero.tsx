import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** CSS object-position for the background photo, e.g. "center 30%" */
  imagePosition?: string;
  size?: "md" | "lg";
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
}

/**
 * Consistent interior-page hero: photograph, deep ink gradient for
 * legibility, serif title with a gold rule.
 */
export function PageHero({
  title,
  subtitle,
  image,
  imageAlt = "",
  imagePosition = "center",
  size = "md",
  align = "left",
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-ink text-white",
        size === "lg"
          ? "min-h-[460px] md:min-h-[560px]"
          : "min-h-[360px] md:min-h-[440px]",
        className,
      )}
    >
      {image ? (
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: imagePosition }}
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(245,169,10,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(15,76,138,0.55),transparent_60%)]"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent"
      />

      <div
        className={cn(
          "site-container relative pb-12 pt-24 md:pb-16",
          align === "center" && "text-center",
        )}
      >
        <div className={cn("max-w-3xl animate-rise", align === "center" && "mx-auto")}>
          <span
            className={cn("rule-gold mb-6", align === "center" && "mx-auto")}
            aria-hidden
          />
          <h1 className="t-display text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base leading-relaxed text-white/85 text-pretty md:text-[1.0625rem]">
              {subtitle}
            </p>
          )}
          {children && (
            <div
              className={cn(
                "mt-8 flex flex-wrap gap-3",
                align === "center" && "justify-center",
              )}
            >
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
