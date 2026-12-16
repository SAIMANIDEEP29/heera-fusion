"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { RESTAURANT_INFO } from "@/data/restaurant";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/menu", label: "Explore Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#180E0A]/92 backdrop-blur-md border-b border-[#D4AF6A]/20 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
            : "bg-gradient-to-b from-[#140B07]/85 via-[#140B07]/45 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Crest */}
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex items-center justify-center rounded-xl border border-[#D4AF6A]/60 bg-[#FBF7F0] px-2 py-1 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/heera-fusion-logo.png"
                alt="Heera Fusion Restaurant Logo"
                width={56}
                height={34}
                priority
                className="h-7 w-auto object-contain"
              />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-base sm:text-lg font-semibold tracking-[0.18em] text-[#FBF7F0]">
                HEERA FUSION
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF6A]/90">
                Vijayawada · Est. 2017
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap text-xs uppercase tracking-[0.16em] xl:tracking-[0.18em] transition-colors py-1 ${
                    active
                      ? "text-[#D4AF6A] font-medium"
                      : "text-[#FBF7F0]/85 hover:text-[#E8D09E]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D4AF6A]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label="Open order cart"
              className="relative flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#24150E]/80 px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#FBF7F0] hover:border-[#D4AF6A] hover:bg-[#331E14] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#D4AF6A]" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF6A] px-1.5 text-[11px] font-bold text-[#140B07]">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              href="/reservations"
              className="hidden sm:inline-flex items-center rounded-full bg-[#D4AF6A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#140B07] hover:bg-[#E8D09E] transition-colors"
            >
              Reserve
            </Link>

            <button
              type="button"
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/40 bg-[#24150E]/80 text-[#FBF7F0] hover:border-[#D4AF6A] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#140B07]/96 backdrop-blur-xl lg:hidden flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#D4AF6A]/20 pb-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl border border-[#D4AF6A]/50 bg-[#FBF7F0] px-2.5 py-1">
                  <Image
                    src="/images/heera-fusion-logo.png"
                    alt="Heera Fusion Restaurant Logo"
                    width={56}
                    height={34}
                    className="h-7 w-auto object-contain"
                  />
                </span>
                <div>
                  <p className="font-display text-lg tracking-[0.18em] text-[#FBF7F0]">
                    HEERA FUSION
                  </p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF6A]">
                    {RESTAURANT_INFO.tagline}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenForPath(null)}
                aria-label="Close mobile menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/40 text-[#FBF7F0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 font-display text-2xl tracking-wide transition-colors ${
                        active
                          ? "bg-[#2C1A12] text-[#D4AF6A] border border-[#D4AF6A]/40"
                          : "text-[#FBF7F0] hover:bg-[#24150E]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF6A]/70">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-[#D4AF6A]/20 pt-5 text-sm text-[#E7DBC9]">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF6A]/40 py-3 text-xs uppercase tracking-[0.16em] text-[#FBF7F0]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF6A]" />
                  Call Us
                </a>
                <Link
                  href="/menu"
                  onClick={() => setOpenForPath(null)}
                  className="flex-1 inline-flex items-center justify-center rounded-full bg-[#D4AF6A] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#140B07]"
                >
                  Explore Menu
                </Link>
              </div>
              <p className="text-center text-xs text-[#E7DBC9]/70">
                {RESTAURANT_INFO.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
