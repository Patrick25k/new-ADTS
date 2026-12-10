import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface CtaBandProps {
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  tone?: "ink" | "blue";
  /** Background photograph shown beneath a dark overlay; pass null for none */
  image?: string | null;
  className?: string;
}

/**
 * Closing call-to-action band used at the end of pages.
 */
export function CtaBand({
  title,
  children,
  actions,
  tone = "ink",
  image = "/images/community/community-03.jpeg",
  className,
}: CtaBandProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden text-white",
        tone === "ink" ? "bg-ink" : "bg-primary",
        className,
      )}
    >
      {image && (
        <>
          <Image
            src={image}
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10",
              tone === "ink" ? "bg-ink/80" : "bg-primary/85",
            )}
          />
        </>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[380px] w-[380px] rounded-full bg-[#2a6db3]/30 blur-3xl"
      />
      <div className="site-container section text-center">
        <div className="mx-auto max-w-3xl">
          <span className="rule-gold mx-auto mb-6" aria-hidden />
          <h2 className="t-h2 text-balance">
            {title}
          </h2>
          {children && (
            <div className="mt-5 text-base leading-relaxed text-white/80 text-pretty md:text-[1.0625rem]">
              {children}
            </div>
          )}
          {actions && (
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
