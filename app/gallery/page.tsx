"use client";

import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";

interface GalleryImage {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  youtubeUrl?: string;
  category: string;
  photographer?: string;
  author?: string;
  featured: boolean;
  status: string;
  fileSize?: string;
  dimensions?: string;
  views: number;
  downloads?: number;
  altText?: string;
  tags?: string;
  createdAt: string;
  updatedAt: string;
  type: "image" | "video";
}

type Img = { src: string; alt: string };

function extractYouTubeId(url: string): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url.trim());

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1) || null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v) return v;
    }

    return null;
  } catch {
    return null;
  }
}

function getVideoThumbnailUrl(youtubeUrl: string): string {
  const id = extractYouTubeId(youtubeUrl);
  if (!id) return "";
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

export default function GalleryPage() {
  const itemsPerPage = 6; // 2 rows x 3 columns on large screens
  const [page, setPage] = useState(0);
  const [items, setItems] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const pageCount = Math.max(1, Math.ceil(items.length / itemsPerPage));
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const start = page * itemsPerPage;
  const pageItems: Img[] = items
    .slice(start, start + itemsPerPage)
    .map((item) => ({
      src:
        item.type === "image"
          ? item.imageUrl || ""
          : getVideoThumbnailUrl(item.youtubeUrl || ""),
      alt: item.altText || item.title,
    }));

  const currentItem = modalIndex !== null ? items[modalIndex] : null;

  useEffect(() => {
    async function loadGalleryItems() {
      try {
        setIsLoading(true);

        const [imagesRes, videosRes] = await Promise.all([
          fetch("/api/gallery"),
          fetch("/api/videos"),
        ]);

        const images = imagesRes.ok
          ? (await imagesRes.json()).images || []
          : [];
        const videos = videosRes.ok
          ? (await videosRes.json()).videos || []
          : [];

        const imageItems: GalleryImage[] = images.map((img: any) => ({
          ...img,
          type: "image" as const,
          views: img.views || 0,
        }));

        const videoItems: GalleryImage[] = videos.map((vid: any) => ({
          id: vid.id,
          title: vid.title,
          description: vid.description,
          youtubeUrl: vid.youtubeUrl,
          category: vid.category,
          author: vid.author,
          featured: vid.featured,
          status: vid.status,
          views: vid.views || 0,
          createdAt: vid.createdAt,
          updatedAt: vid.updatedAt,
          type: "video" as const,
        }));

        const combined = [...imageItems, ...videoItems].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );

        setItems(combined);
      } catch (error) {
        console.error("Failed to load gallery items", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadGalleryItems();
  }, []);

  // Modal (lightbox) helpers
  const openModal = (index: number) => setModalIndex(start + index);
  const closeModal = () => setModalIndex(null);
  const showPrev = () =>
    setModalIndex((i) => {
      if (i === null) return i;
      return (i - 1 + items.length) % items.length;
    });
  const showNext = () =>
    setModalIndex((i) => {
      if (i === null) return i;
      return (i + 1) % items.length;
    });

  // Keyboard support and preloading adjacent images
  useEffect(() => {
    if (modalIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKey);

    // Preload prev/next images for smoother navigation
    const prev = (modalIndex - 1 + items.length) % items.length;
    const next = (modalIndex + 1) % items.length;
    const pImg = document.createElement("img");
    const nImg = document.createElement("img");
    const prevItem = items[prev];
    const nextItem = items[next];
    pImg.src =
      prevItem?.type === "image"
        ? prevItem?.imageUrl || ""
        : getVideoThumbnailUrl(prevItem?.youtubeUrl || "");
    nImg.src =
      nextItem?.type === "image"
        ? nextItem?.imageUrl || ""
        : getVideoThumbnailUrl(nextItem?.youtubeUrl || "");

    return () => window.removeEventListener("keydown", onKey);
  }, [modalIndex, items]);

  return (
    <div className="flex flex-col">
      <PageHero
        title="GALLERY"
        subtitle="Witness the transformation and impact of our work in communities across Rwanda"
        image="/images/image_22.jpeg"
        imageAlt="Children learning in Rwanda"
      />

      {/* Gallery Grid */}
      <section className="section bg-white">
        <div className="site-container">
          <SectionHeading
            title="OUR WORK IN ACTION"
            intro="These images capture the spirit of transformation, hope, and empowerment that defines our mission. Every photo tells a story of lives changed and communities strengthened."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {isLoading ? (
              <>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-muted" />
                ))}
                <p className="sr-only">Loading gallery...</p>
              </>
            ) : pageItems.length === 0 ? (
              <div className="col-span-full rounded-2xl bg-sand py-16 text-center">
                <p className="text-muted-foreground">
                  No items available in the gallery.
                </p>
              </div>
            ) : (
              pageItems.map((item: Img, index: number) => {
                const itemData = items[start + index];
                return (
                  <figure key={start + index} className="m-0">
                    <button
                      type="button"
                      onClick={() => openModal(index)}
                      className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl bg-muted"
                      aria-label={`Open ${item.alt || "gallery item"}`}
                    >
                      <img
                        src={item.src || "/images/image_22.jpeg"}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      {itemData?.type === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors group-hover:bg-ink/40">
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg">
                            <Play className="ml-1 h-7 w-7 fill-ink text-ink" />
                          </span>
                        </div>
                      )}
                      <figcaption className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </button>
                  </figure>
                );
              })
            )}
          </div>

          {/* Pagination */}
          {pageCount > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                aria-label="Previous page"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:cursor-pointer hover:border-primary hover:bg-brand-blue-soft disabled:pointer-events-none disabled:opacity-40"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page <= 0}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="min-w-24 text-center text-sm font-medium text-muted-foreground">
                Page {page + 1} / {pageCount}
              </span>
              <button
                aria-label="Next page"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:cursor-pointer hover:border-primary hover:bg-brand-blue-soft disabled:pointer-events-none disabled:opacity-40"
                onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                disabled={page >= pageCount - 1}
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {modalIndex !== null && currentItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          <div
            className="absolute inset-0 bg-ink/90 backdrop-blur-sm"
            onClick={closeModal}
            aria-hidden
          />

          <button
            aria-label="Close"
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:cursor-pointer hover:bg-white/20"
            onClick={closeModal}
          >
            <X className="h-6 w-6" />
          </button>

          <div className="relative w-full max-w-5xl">
            <div className="overflow-hidden rounded-xl bg-black">
              {currentItem.type === "image" ? (
                <img
                  src={currentItem.imageUrl || ""}
                  alt={currentItem.altText || currentItem.title}
                  className="mx-auto h-[70vh] w-full object-contain"
                />
              ) : (
                <div className="aspect-video w-full">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${extractYouTubeId(currentItem.youtubeUrl || "")}`}
                    title={currentItem.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              )}
            </div>
            {currentItem.title && (
              <p className="mt-4 text-center text-sm text-white/80">{currentItem.title}</p>
            )}

            <button
              aria-label="Previous page"
              className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition-colors hover:cursor-pointer hover:bg-gold md:-left-16"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next page"
              className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition-colors hover:cursor-pointer hover:bg-gold md:-right-16"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Impact Statement */}
      <section className="section bg-sand">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 flex flex-col items-center">
              <span className="t-num text-ink">ADTS</span>
              <span className="mt-1 text-xs font-bold tracking-[0.32em] text-primary">
                RWANDA
              </span>
            </div>
            <p className="t-lead mb-10 text-ink/85">
              Changing lives means moving at your heart's rhythm. We're here for
              creating that. We are here for our partners and for the society.
              We are here to make sure that we give opportunities to change,
              grow and develop. We're here for the people of Rwanda.
            </p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm font-medium text-muted-foreground">
              <span>28 Years of Service</span>
              <span className="text-gold-text" aria-hidden>•</span>
              <span>140K+ People Reached</span>
              <span className="text-gold-text" aria-hidden>•</span>
              <span>86K+ Women Empowered</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
