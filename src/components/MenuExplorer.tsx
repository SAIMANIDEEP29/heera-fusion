"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Clock,
  Download,
  Filter,
  Info,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import menuData from "@/data/menu.json";
import { RESTAURANT_INFO } from "@/data/restaurant";
import type { DietaryType, MenuDatabase } from "@/types/menu";
import { MenuCard } from "@/components/MenuCard";
import { useCart } from "@/context/CartContext";
import { PageTransition } from "@/components/PageTransition";

const db = menuData as MenuDatabase;

const CUISINE_FILTERS = ["All", "Indian", "Middle Eastern", "Chinese", "Fusion"] as const;

export function MenuExplorer() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialCuisine = searchParams.get("cuisine") || "All";

  const { totalItems, openCart } = useCart();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedCuisine, setSelectedCuisine] = useState<string>(
    CUISINE_FILTERS.includes(initialCuisine as (typeof CUISINE_FILTERS)[number])
      ? initialCuisine
      : "All"
  );
  const [dietary, setDietary] = useState<DietaryType>("all");
  const [signatureOnly, setSignatureOnly] = useState(false);

  const visibleCategories = useMemo(() => {
    if (selectedCategory === "all") return db.categories;
    return db.categories.filter((c) => c.id === selectedCategory);
  }, [selectedCategory]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.items.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) return false;
      if (selectedCuisine !== "All" && item.cuisine !== selectedCuisine) return false;
      if (dietary !== "all") {
        if (item.dietary !== "all" && item.dietary !== dietary) return false;
      }
      if (signatureOnly && !item.signature) return false;
      if (q) {
        const hay = `${item.name} ${item.description ?? ""} ${item.cuisine}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, selectedCategory, selectedCuisine, dietary, signatureOnly]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedCuisine("All");
    setDietary("all");
    setSignatureOnly(false);
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedCuisine !== "All" ||
    dietary !== "all" ||
    signatureOnly;

  return (
    <PageTransition>
      {/* Editorial Header */}
      <section className="relative bg-[#1A0E09] pt-32 pb-16 text-[#FBF7F0] border-b border-[#D4AF6A]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
                Interactive Digital Catalogue
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold">
                Explore Our Menu
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#E7DBC9]/85">
                Search dishes instantly, choose Mandi or Biryani portions, and prepare a custom WhatsApp order enquiry without downloading a PDF first.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/heera-fusion-menu.pdf"
                download="Heera-Fusion-Menu.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#24150E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D09E] hover:border-[#D4AF6A] hover:bg-[#2C1A12] transition-colors"
              >
                <Download className="h-4 w-4 text-[#D4AF6A]" />
                Download Menu PDF
              </a>

              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#140B07] hover:bg-[#E8D09E] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Cart ({totalItems})
              </button>
            </div>
          </div>

          {/* Transparent Status Notices */}
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-[#D4AF6A]/25 bg-[#24150E]/90 px-4 py-3 text-xs text-[#E7DBC9]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
              <span>
                <strong className="text-[#FBF7F0]">Curated Prototype Menu:</strong>{" "}
                Identified dishes & full category structure are displayed. Remaining transcriptions and pricing are intentionally deferred pending restaurant confirmation.
              </span>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-[#D4AF6A]/25 bg-[#24150E]/90 px-4 py-3 text-xs text-[#E7DBC9]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
              <span>
                <strong className="text-[#FBF7F0]">Time-Based Availability:</strong>{" "}
                {RESTAURANT_INFO.statusNotes.availability}.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="sticky top-[64px] z-30 border-b border-[#E7DBC9] bg-[#FBF7F0]/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Mandi, Gongura Biryani, Shrimp, Kebab, Noodles..."
                aria-label="Search menu dishes"
                className="w-full rounded-full border border-[#DFD2BE] bg-white py-2.5 pl-11 pr-10 text-sm text-[#21130D] placeholder:text-[#9A806E] focus:border-[#B98E43] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B6B5A] hover:text-[#21130D] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Veg / Non-Veg + Cuisine Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-[#DFD2BE] bg-white p-1">
                {(
                  [
                    { value: "all", label: "All" },
                    { value: "veg", label: "Veg" },
                    { value: "non-veg", label: "Non-Veg" },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setDietary(option.value)}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      dietary === option.value
                        ? "bg-[#2C1A12] text-[#E8D09E]"
                        : "text-[#5A4235] hover:text-[#21130D]"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSignatureOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  signatureOnly
                    ? "border-[#B98E43] bg-[#D4AF6A] text-[#140B07]"
                    : "border-[#DFD2BE] bg-white text-[#5A4235] hover:border-[#B98E43]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Signatures
              </button>

              <div className="flex items-center gap-1.5">
                <Filter className="h-3.5 w-3.5 text-[#8E6528] hidden sm:inline" />
                <select
                  value={selectedCuisine}
                  onChange={(e) => setSelectedCuisine(e.target.value)}
                  aria-label="Filter by cuisine"
                  className="rounded-full border border-[#DFD2BE] bg-white px-3.5 py-1.5 text-xs font-medium text-[#21130D] focus:border-[#B98E43] focus:outline-none cursor-pointer"
                >
                  {CUISINE_FILTERS.map((c) => (
                    <option key={c} value={c}>
                      {c === "All" ? "All Cuisines" : c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Animated Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "text-[#FBF7F0]"
                  : "bg-[#F4EDE2] text-[#4E382C] hover:bg-[#E7DBC9]"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="menu-category-pill"
                  className="absolute inset-0 rounded-full bg-[#2C1A12]"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
              <span className="relative z-10">All Categories ({db.categories.length})</span>
            </button>

            {db.categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-[#FBF7F0]"
                      : "bg-[#F4EDE2] text-[#4E382C] hover:bg-[#E7DBC9]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-category-pill"
                      className="absolute inset-0 rounded-full bg-[#2C1A12]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {cat.name}
                    {cat.totalIdentifiedCount ? ` · ${cat.totalIdentifiedCount}` : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="py-12 sm:py-16 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {filteredItems.length === 0 && selectedCategory === "all" && hasActiveFilters ? (
            <div className="rounded-2xl border border-[#E7DBC9] bg-white p-12 text-center">
              <h2 className="font-display text-3xl font-semibold text-[#21130D]">
                No matching dishes found
              </h2>
              <p className="mt-2 text-sm text-[#5A4235]">
                Try adjusting your search or dietary filters to explore more identified items.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-[#2C1A12] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D09E] cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category) => {
                const items = filteredItems.filter((i) => i.categoryId === category.id);
                if (hasActiveFilters && selectedCategory === "all" && items.length === 0) {
                  return null;
                }

                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E7DBC9] pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#21130D]">
                            {category.name}
                          </h2>
                          {category.totalIdentifiedCount && (
                            <span className="rounded-full border border-[#D4AF6A]/60 bg-[#F4EDE2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A573B]">
                              {category.totalIdentifiedCount} Varieties Identified
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#6E5343]">
                          {category.statusNote}
                        </p>
                      </div>

                      {category.portions.length > 1 && (
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E6528] shrink-0">
                          Portions: {category.portions.join(" · ")}
                        </p>
                      )}
                    </div>

                    {items.length > 0 ? (
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => (
                          <MenuCard key={item.id} item={item} category={category} />
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-[#D4AF6A]/55 bg-[#F4EDE2]/60 p-8 text-center">
                        <p className="font-display text-2xl font-semibold text-[#2C1A12]">
                          {category.name} — Transcription Pending
                        </p>
                        <p className="mx-auto mt-2 max-w-xl text-sm text-[#5A4235]">
                          This category is retained from the restaurant’s full menu structure. Individual items will be populated directly from the verified menu without inventing placeholder dishes.
                        </p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
