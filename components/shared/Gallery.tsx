"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

type Category = "all" | "wedding" | "rituals" | "decor" | "food";

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<Category, "all">;
  categoryLabel: string;
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "bridal-chadar",
    title: "Phoolon Ki Chadar Bridal Entry",
    subtitle: "Crimson & antique-gold lehenga under fresh jasmine canopy",
    category: "wedding",
    categoryLabel: "Weddings",
    image: "/images/gallery-bridal-entry.jpg",
  },
  {
    id: "varmala-moment",
    title: "Royal Varmala Exchange",
    subtitle: "Fresh marigold & rose garlands beneath courtyard fairy lights",
    category: "wedding",
    categoryLabel: "Weddings",
    image: "/images/hero-couple-varmala.jpg",
  },
  {
    id: "courtyard-mandap",
    title: "Sandstone Palace Mandap",
    subtitle: "Carved jharokha arches & glowing brass chandeliers at twilight",
    category: "wedding",
    categoryLabel: "Weddings",
    image: "/images/hero-royal-mandap.jpg",
  },
  {
    id: "haldi-courtyard",
    title: "Sunlit Marigold Haldi Utsav",
    subtitle: "Cascading yellow marigold curtains & brass urli petal bowls",
    category: "rituals",
    categoryLabel: "Haldi & Mehndi",
    image: "/images/service-haldi-celebration.jpg",
  },
  {
    id: "mehndi-lounge",
    title: "Rani-Pink & Emerald Mehndi Lounge",
    subtitle: "Colorful Rajasthani bolsters, diwan seating & floral bells",
    category: "rituals",
    categoryLabel: "Haldi & Mehndi",
    image: "/images/function-mehndi-decor.jpg",
  },
  {
    id: "entrance-toran",
    title: "Grand Baraat Welcome Toran",
    subtitle: "Mogra jasmine & marigold gate with diyas and petal rangoli",
    category: "decor",
    categoryLabel: "Stages & Decor",
    image: "/images/decor-royal-entrance.jpg",
  },
  {
    id: "sangeet-night",
    title: "Mughal-Arched Sangeet Stage",
    subtitle: "Deep maroon florals, spotlights & open-air palace dance floor",
    category: "decor",
    categoryLabel: "Stages & Decor",
    image: "/images/function-sangeet-stage.jpg",
  },
  {
    id: "reception-jharokha",
    title: "Mughal Reception Stage",
    subtitle: "Antique gold jharokha backdrop & lush blush-crimson floral wall",
    category: "decor",
    categoryLabel: "Stages & Decor",
    image: "/images/decor-reception-stage.jpg",
  },
  {
    id: "shahi-catering",
    title: "Shahi Daawat Live Counter",
    subtitle: "Hammered brass lagan pots, silver platters & master chefs",
    category: "food",
    categoryLabel: "Shahi Catering",
    image: "/images/service-wedding-catering.jpg",
  },
];

const FILTERS: { key: Category; label: string }[] = [
  { key: "all", label: "All Celebrations" },
  { key: "wedding", label: "Weddings & Mandaps" },
  { key: "rituals", label: "Haldi & Mehndi" },
  { key: "decor", label: "Stages & Decor" },
  { key: "food", label: "Shahi Catering" },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-24 lg:py-28 bg-ivory-100/80 border-y border-champagne-300/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Wedding Portfolio"
            devanagariAccent="विवाह झलकियाँ"
            scriptAccent="Moments We've Created"
            title="Authentic Indian Wedding Gallery"
            subtitle="Step inside real-world inspired Indian wedding rituals, floral mandaps, vibrant Haldi-Mehndi lounges, and royal feasts."
          />
        </Reveal>

        {/* Filter Tabs */}
        <Reveal direction="up" delay={100}>
          <div
            role="tablist"
            aria-label="Filter wedding gallery by category"
            className="mt-10 flex flex-wrap justify-center gap-2.5 sm:gap-3"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(filter.key);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "rounded-full px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300",
                    isSelected
                      ? "bg-maroon-900 text-ivory-50 border border-champagne-400 shadow-royal"
                      : "bg-white text-ink-700 border border-champagne-300 hover:border-marigold-400 hover:bg-marigold-50"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} direction="scale" delay={idx * 60}>
              <TiltCard intensity={5} className="rounded-3xl">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${item.title} in full size`}
                  className="group relative block w-full text-left rounded-3xl border-2 border-champagne-300/80 bg-white p-2 shadow-royal overflow-hidden focus-visible:ring-2 focus-visible:ring-marigold-400"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-maroon-950/15 to-transparent opacity-85 sm:opacity-75 transition-opacity duration-300 group-hover:opacity-95" />

                    <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/92 text-maroon-900 shadow-sm opacity-90 sm:opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105">
                      <Expand className="h-4 w-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-ivory-50">
                      <span className="inline-block rounded-full bg-marigold-400/25 border border-marigold-300/50 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-marigold-200 mb-2">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-serif text-xl font-bold leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-ivory-200/90 line-clamp-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-950/88 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl border-2 border-champagne-400/60 bg-ivory-50 p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery preview"
              className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-maroon-900 text-ivory-50 border border-champagne-300 shadow-lg hover:bg-sindoor-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ivory-200">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 95vw, 880px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2 pb-1">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sindoor-600">
                  {activeItem.categoryLabel}
                </span>
                <h3 className="font-serif text-2xl font-bold text-ink-900">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-ink-500">{activeItem.subtitle}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400 bg-white text-maroon-900 hover:bg-marigold-50 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs font-semibold text-ink-500 px-2">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400 bg-white text-maroon-900 hover:bg-marigold-50 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
