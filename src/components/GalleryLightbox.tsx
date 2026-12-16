"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0704]/94 p-4 sm:p-8 backdrop-blur-md"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#1E110B]/80 text-[#FBF7F0] hover:border-[#D4AF6A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF6A]/35 bg-[#1E110B]/80 text-[#FBF7F0] hover:border-[#D4AF6A] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % photos.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF6A]/35 bg-[#1E110B]/80 text-[#FBF7F0] hover:border-[#D4AF6A] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#D4AF6A]/30 bg-[#1A0E09] shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-[#140B07]">
              <Image
                src={current.src}
                alt={current.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4 text-[#FBF7F0]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                  {current.category}
                </p>
                <h3 className="font-display text-2xl font-semibold">{current.title}</h3>
                <p className="mt-0.5 text-sm text-[#E7DBC9]/80">{current.caption}</p>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF6A]/80 shrink-0">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
