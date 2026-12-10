import Image from "next/image"
import { cn } from "@/lib/utils"

export type StripPhoto = {
  src: string
  alt: string
  /** CSS object-position, to keep the subject in frame when cropped */
  position?: string
}

/**
 * A row of up to three field photographs illustrating the section above.
 * Mobile: the first photo spans the full width, the other two sit side by
 * side. From the small breakpoint up: three equal columns.
 */
export function PhotoStrip({
  photos,
  className,
  sizes = "(min-width: 1024px) 320px, (min-width: 640px) 33vw, 50vw",
}: {
  photos: StripPhoto[]
  className?: string
  sizes?: string
}) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4", className)}>
      {photos.map((photo, i) => (
        <div
          key={photo.src}
          className={cn(
            "relative aspect-[4/3] overflow-hidden rounded-xl bg-muted",
            i === 0 && "col-span-2 sm:col-span-1",
          )}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={i === 0 ? `(max-width: 639px) 100vw, ${sizes}` : sizes}
            className="object-cover"
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
        </div>
      ))}
    </div>
  )
}
