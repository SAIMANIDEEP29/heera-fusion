"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl, RESTAURANT_INFO } from "@/data/restaurant";
import type { OrderType } from "@/types/menu";

const ORDER_TYPES: OrderType[] = ["Dine-In", "Takeaway", "Delivery"];

export function CartDrawer() {
  const {
    items,
    isOpen,
    orderType,
    orderNotes,
    customerName,
    toastMessage,
    totalItems,
    closeCart,
    openCart,
    setOrderType,
    setOrderNotes,
    setCustomerName,
    updateQuantity,
    updateInstructions,
    removeItem,
    clearCart,
  } = useCart();

  const buildOrderWhatsAppLink = () => {
    const lines = [
      `*Heera Fusion Restaurant — Order Enquiry*`,
      `Order Mode: ${orderType}`,
      customerName.trim() ? `Guest Name: ${customerName.trim()}` : null,
      "",
      `*Selected Dishes (${totalItems} items):*`,
      ...items.map((item, idx) => {
        const note = item.instructions?.trim()
          ? ` _[Note: ${item.instructions.trim()}]_`
          : "";
        return `${idx + 1}. ${item.name} — ${item.portion} × ${item.quantity}${note}`;
      }),
      orderNotes.trim() ? `\n*Additional Instructions:*\n${orderNotes.trim()}` : null,
      "",
      "Please share confirmation, pricing, and preparation timing. Thank you!",
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join("\n"));
  };

  return (
    <>
      {/* Added-to-cart Toast */}
      <AnimatePresence>
        {toastMessage && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-[#D4AF6A]/45 bg-[#1E110B] px-4 py-2.5 text-xs text-[#FBF7F0] shadow-[0_14px_40px_rgba(0,0,0,0.4)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4AF6A]" />
            <span className="max-w-[200px] truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={openCart}
              className="rounded-full bg-[#D4AF6A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#140B07] cursor-pointer"
            >
              View Cart
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sliding Cart Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              className="fixed inset-0 bg-[#100805]/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FBF7F0] text-[#21130D] shadow-2xl"
              aria-label="Order Cart"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#E7DBC9] bg-[#1E110B] px-6 py-5 text-[#FBF7F0]">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-5 w-5 text-[#D4AF6A]" />
                  <div>
                    <h2 className="font-display text-2xl font-semibold tracking-wide">
                      Your Selection
                    </h2>
                    <p className="text-xs text-[#E7DBC9]/75">
                      {totalItems} {totalItems === 1 ? "dish" : "dishes"} · Ready for WhatsApp confirmation
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close cart drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF6A]/35 text-[#FBF7F0] hover:border-[#D4AF6A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#F4EDE2] text-[#8E6528]">
                      <ShoppingBag className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#2C1A12]">
                      Your platter is empty
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-[#5A4235]">
                      Explore our Arabian Mandis, Dum Biryanis, and fusion starters to build your WhatsApp order enquiry.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Order Mode */}
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A573B]">
                        Service Preference
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {ORDER_TYPES.map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setOrderType(mode)}
                            className={`rounded-lg border py-2 text-xs font-medium transition-colors cursor-pointer ${
                              orderType === mode
                                ? "border-[#2C1A12] bg-[#2C1A12] text-[#FBF7F0]"
                                : "border-[#DFD2BE] bg-white text-[#4E382C] hover:border-[#B98E43]"
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.key}
                          className="rounded-xl border border-[#E7DBC9] bg-white p-4 shadow-xs"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                                    item.dietary === "veg"
                                      ? "border-emerald-700"
                                      : "border-rose-700"
                                  }`}
                                  title={item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${
                                      item.dietary === "veg"
                                        ? "bg-emerald-700"
                                        : "bg-rose-700"
                                    }`}
                                  />
                                </span>
                                <h4 className="font-display text-lg font-semibold leading-tight text-[#21130D]">
                                  {item.name}
                                </h4>
                              </div>
                              <p className="mt-1 inline-block rounded-full bg-[#F4EDE2] px-2.5 py-0.5 text-[11px] font-medium text-[#7A573B]">
                                Portion: {item.portion}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#8B6B5A] hover:text-rose-700 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <span className="text-[11px] uppercase tracking-wider text-[#8B6B5A]">
                              Price confirmed on order
                            </span>

                            <div className="flex items-center rounded-full border border-[#DFD2BE] bg-[#FBF7F0]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="p-1.5 text-[#3D251A] hover:text-[#B98E43] cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="p-1.5 text-[#3D251A] hover:text-[#B98E43] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <input
                            type="text"
                            value={item.instructions ?? ""}
                            onChange={(e) => updateInstructions(item.key, e.target.value)}
                            placeholder="Special instruction (e.g. medium spice, extra raita)"
                            className="mt-3 w-full rounded-lg border border-[#EDE3D4] bg-[#FBF7F0] px-3 py-1.5 text-xs text-[#21130D] placeholder:text-[#9A806E] focus:border-[#B98E43] focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Guest Details & Notes */}
                    <div className="space-y-3 border-t border-[#E7DBC9] pt-4">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A573B]">
                          Your Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full rounded-lg border border-[#DFD2BE] bg-white px-3 py-2 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A573B]">
                          Overall Order Notes
                        </label>
                        <textarea
                          rows={2}
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder="Table request, pickup time, or delivery landmark in Vijayawada..."
                          className="w-full rounded-lg border border-[#DFD2BE] bg-white px-3 py-2 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Footer Actions */}
              {items.length > 0 && (
                <div className="border-t border-[#E7DBC9] bg-white px-6 py-4 space-y-3">
                  <p className="text-[11px] leading-relaxed text-[#6E5343]">
                    Menu pricing is pending final confirmation. Sending opens WhatsApp ({RESTAURANT_INFO.whatsapp}) with your formatted selection.
                  </p>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="rounded-full border border-[#DFD2BE] px-4 py-3 text-xs font-medium text-[#5A4235] hover:border-[#2C1A12] cursor-pointer"
                    >
                      Clear
                    </button>
                    <a
                      href={buildOrderWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E110B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D09E] hover:bg-[#2C1A12] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                      Send Order on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
