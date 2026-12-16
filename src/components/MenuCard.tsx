"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { MenuCategory, MenuItem } from "@/types/menu";

interface MenuCardProps {
  item: MenuItem;
  category?: MenuCategory;
  compact?: boolean;
}

export function MenuCard({ item, category, compact = false }: MenuCardProps) {
  const { addItem } = useCart();

  const availablePortions =
    item.portions && item.portions.length > 0
      ? item.portions
      : category?.portions && category.portions.length > 0
        ? category.portions
        : ["Standard"];

  const [selectedPortion, setSelectedPortion] = useState<string>(availablePortions[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      itemId: item.id,
      name: item.name,
      categoryId: item.categoryId,
      dietary: item.dietary,
      portion: selectedPortion,
      quantity,
      image: item.image,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const showPortions = availablePortions.length > 1;

  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E7DBC9] bg-white shadow-[0_8px_30px_rgba(33,19,13,0.05)] hover:border-[#D4AF6A] hover:shadow-[0_18px_45px_rgba(33,19,13,0.1)] transition-all"
    >
      <div>
        {item.image && !compact && (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E110B]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140B07]/70 via-transparent to-transparent" />
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="rounded-full bg-[#140B07]/85 backdrop-blur-xs px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8D09E] border border-[#D4AF6A]/35">
                {item.cuisine}
              </span>
              {item.signature && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF6A] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#140B07]">
                  <Sparkles className="h-3 w-3" />
                  Signature
                </span>
              )}
            </div>
          </div>
        )}

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {/* Dietary Indicator */}
              {item.dietary !== "all" ? (
                <span
                  className={`mt-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${
                    item.dietary === "veg"
                      ? "border-emerald-700"
                      : "border-rose-700"
                  }`}
                  title={item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.dietary === "veg" ? "bg-emerald-700" : "bg-rose-700"
                    }`}
                  />
                </span>
              ) : (
                <span
                  className="mt-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-[#B98E43]"
                  title="Veg / Non-Veg Options"
                >
                  <span className="h-2 w-2 rounded-full bg-[#B98E43]" />
                </span>
              )}

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#21130D]">
                  {item.name}
                </h3>
                {(!item.image || compact) && (
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E6528]">
                      {item.cuisine}
                    </span>
                    {item.signature && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EDE2] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E6528]">
                        <Sparkles className="h-2.5 w-2.5" />
                        Signature
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {item.description && (
            <p className="mt-3 text-sm leading-relaxed text-[#5A4235]">
              {item.description}
            </p>
          )}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="border-t border-[#F0E6D7] bg-[#FCF9F4] px-5 py-4 space-y-3">
        {showPortions && (
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A573B]">
              Select Portion
            </p>
            <div className="flex flex-wrap gap-1.5">
              {availablePortions.map((portion) => {
                const active = selectedPortion === portion;
                return (
                  <button
                    key={portion}
                    type="button"
                    onClick={() => setSelectedPortion(portion)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#2C1A12] text-[#E8D09E] border border-[#2C1A12]"
                        : "bg-white text-[#4E382C] border border-[#DFD2BE] hover:border-[#B98E43]"
                    }`}
                  >
                    {portion}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E6528]">
              Price on request
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-[#DFD2BE] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease item quantity"
                className="p-2 text-[#3D251A] hover:text-[#B98E43] cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-6 text-center text-xs font-semibold text-[#21130D]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase item quantity"
                className="p-2 text-[#3D251A] hover:text-[#B98E43] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                justAdded
                  ? "bg-emerald-800 text-white"
                  : "bg-[#1E110B] text-[#E8D09E] hover:bg-[#2C1A12]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
