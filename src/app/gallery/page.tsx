"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Expand } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { PageTransition } from "@/components/PageTransition";

const CATEGORIES = [
  "All",
  "Mandi & Biryani",
  "Fusion & Starters",
  "Dining Ambience",
  "Catering",
] as const;

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageTransition>
      <section className="bg-[#1A0E09] pt-36 pb-16 text-[#FBF7F0] border-b border-[#D4AF6A]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
            Visual Collection
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">
            Culinary & Ambience Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#E7DBC9]/85">
            Click any frame to open the full-screen lightbox. Additional restaurant photography will be incorporated upon final asset approval.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? "text-[#140B07]"
                      : "border border-[#D4AF6A]/35 text-[#E7DBC9] hover:border-[#D4AF6A]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#D4AF6A]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
            {filtered.map((photo, idx) => (
              <motion.button
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#E7DBC9] bg-[#1E110B] text-left shadow-sm cursor-pointer"
              >
                <div
                  className={`relative w-full ${
                    photo.aspect === "tall"
                      ? "aspect-[3/4]"
                      : photo.aspect === "wide"
                        ? "aspect-[16/10]"
                        : "aspect-square"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140B07]/90 via-[#140B07]/20 to-transparent" />
                  <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#140B07]/75 text-[#E8D09E] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-4 left-5 right-5 text-[#FBF7F0]">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                      {photo.category}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold">
                      {photo.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#E7DBC9]/80 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        photos={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </PageTransition>
  );
}
