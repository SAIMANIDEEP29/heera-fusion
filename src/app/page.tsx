"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  Truck,
  Utensils,
  Users,
} from "lucide-react";
import menuData from "@/data/menu.json";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { buildWhatsAppUrl, RESTAURANT_INFO } from "@/data/restaurant";
import type { MenuDatabase } from "@/types/menu";
import { MenuCard } from "@/components/MenuCard";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import {
  GoldDivider,
  ParallaxFrame,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const db = menuData as MenuDatabase;

const SIGNATURE_IDS = [
  "arabian-mix-mandi",
  "chicken-dum-biryani",
  "gongura-chicken-biryani",
  "honey-sesame-chicken",
  "butter-chicken",
  "gulab-jamun-ice-cream",
];

const CUISINES = [
  {
    name: "Indian Traditions",
    subtitle: "52 Biryani Varieties · Tandoori · Royal Curries",
    description:
      "Slow-sealed Dum Biryanis, regional Andhra gongura & ulava charu specialties, clay-oven kebabs, and velvety copper-lagan gravies.",
    image: "/images/dum-biryani.jpg",
    href: "/menu?cuisine=Indian",
  },
  {
    name: "Chinese Flavours",
    subtitle: "Wok-Seared Starters · Fried Rice · Hakka Noodles",
    description:
      "Smoky high-flame stir-fries, honey sesame glazed appetizers, Schezwan rice bowls, and hand-tossed artisanal noodles.",
    image: "/images/chinese-wok.jpg",
    href: "/menu?cuisine=Chinese",
  },
  {
    name: "Middle Eastern Indulgence",
    subtitle: "42 Arabian Mandi Varieties · Sharing Platters",
    description:
      "Fragrant saffron-and-cardamom mandi rice paired with slow-roasted spiced meats, toasted nuts, and traditional dakos.",
    image: "/images/arabian-mandi.jpg",
    href: "/menu?cuisine=Middle%20Eastern",
  },
];

const SERVICES = [
  {
    icon: Utensils,
    title: "Dine-In",
    description:
      "Warm chocolate-and-ivory hospitality tailored for family dinners, celebrations, and unhurried evenings in Bharathi Nagar.",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway",
    description:
      "Pre-select dishes and portions online, send via WhatsApp, and collect freshly sealed handis and platters.",
  },
  {
    icon: Truck,
    title: "Delivery",
    description:
      "Aromatic biryanis, mandi platters, and wok starters packed cleanly for Vijayawada homes and offices.",
  },
  {
    icon: Users,
    title: "Catering",
    description:
      "Bespoke wedding banquets, corporate buffets, birthday feasts, and bulk handi orders crafted for memorable gatherings.",
  },
];

export default function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const signatureItems = SIGNATURE_IDS.map((id) =>
    db.items.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const categoryMap = new Map(db.categories.map((c) => [c.id, c]));

  return (
    <div className="bg-[#FBF7F0] text-[#21130D]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#140B07] text-[#FBF7F0]">
        <motion.div
          initial={{ scale: 1.08, opacity: 0.55 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-feast.jpg"
            alt="Heera Fusion Restaurant luxury multi-cuisine feast"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#140B07]/75 via-[#140B07]/50 to-[#140B07]/92" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#140B07]/25 to-[#140B07]/75" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-28 pb-16 text-center sm:px-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-xs sm:text-sm font-medium uppercase tracking-[0.38em] text-[#D4AF6A]"
          >
            {RESTAURANT_INFO.shortName}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.02] text-[#FBF7F0]"
          >
            {RESTAURANT_INFO.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-xl font-light tracking-wide text-[#E7DBC9]"
          >
            {RESTAURANT_INFO.heroSubheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.64 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#140B07] shadow-[0_10px_30px_rgba(212,175,106,0.28)] hover:bg-[#E8D09E] transition-all"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/reservations"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF6A]/60 bg-[#1E110B]/60 backdrop-blur-sm px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FBF7F0] hover:border-[#D4AF6A] hover:bg-[#2C1A12] transition-all"
            >
              Reserve a Table
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="mt-12 flex flex-col items-center gap-3"
          >
            <GoldDivider />
            <p className="text-xs uppercase tracking-[0.26em] text-[#E8D09E]/85">
              {RESTAURANT_INFO.heroEstablished}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-[#FBF7F0]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <Image
              src="/images/heera-fusion-logo.png"
              alt="Heera Fusion Restaurant"
              width={200}
              height={120}
              className="mx-auto mb-5 h-24 w-auto object-contain"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8E6528]">
              Established 2017 · Vijayawada
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#21130D] leading-tight">
              “{RESTAURANT_INFO.tagline}”
            </h2>
            <GoldDivider className="my-6" />
            <p className="text-base sm:text-lg leading-relaxed text-[#5A4235]">
              Nestled in Bharathi Nagar, {RESTAURANT_INFO.name} has been Vijayawada’s gathering table since 2017—uniting aromatic Arabian Mandis, heirloom Indian Dum Biryanis, and bold Chinese wok craft under one warm, welcoming roof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. SIGNATURE DISHES */}
      <section className="py-16 sm:py-24 bg-[#F4EDE2] border-y border-[#E7DBC9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
                Crafted to Crave
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#21130D]">
                Signature Dishes
              </h2>
              <p className="mt-2 max-w-xl text-sm sm:text-base text-[#5A4235]">
                Select your preferred portion directly and build a WhatsApp order enquiry without downloading a static PDF.
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2C1A12] hover:text-[#8E6528] transition-colors"
            >
              Browse Full Interactive Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {signatureItems.map((item) => (
              <StaggerItem key={item.id}>
                <MenuCard item={item} category={categoryMap.get(item.categoryId)} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. EXPLORE CUISINES */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
              Three Culinary Worlds
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#21130D]">
              Explore Our Cuisines
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {CUISINES.map((cuisine, i) => (
              <Reveal key={cuisine.name} delay={i * 0.1}>
                <Link
                  href={cuisine.href}
                  className="group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-[#1E110B] min-h-[430px] p-7 text-[#FBF7F0] shadow-xl"
                >
                  <Image
                    src={cuisine.image}
                    alt={cuisine.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140B07] via-[#140B07]/65 to-transparent" />
                  <div className="relative z-10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                      {cuisine.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-[#FBF7F0]">
                      {cuisine.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#E7DBC9]/90">
                      {cuisine.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D09E] group-hover:translate-x-1 transition-transform">
                      Explore Dishes
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MANDI & BIRYANI DEDICATED SHOWCASE */}
      <section className="relative py-24 sm:py-32 bg-[#1A0E09] text-[#FBF7F0] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/40 bg-[#2C1A12] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                  <Flame className="h-3.5 w-3.5" />
                  House Specialties
                </span>
                <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                  A Heritage of Biryani & Arabian Mandi
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#E7DBC9]/85">
                  From authentic slow-roasted Gulf Mandi platters crowned with toasted cashews to Vijayawada’s boldest Gongura and Ulava Charu Dum Biryanis—every handi and platter is portioned for solo indulgence or grand family feasts.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl border border-[#D4AF6A]/25 bg-[#24150E] p-5">
                    <p className="font-display text-4xl sm:text-5xl font-semibold text-[#D4AF6A]">
                      {RESTAURANT_INFO.counts.biryaniVarieties}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E7DBC9]">
                      Biryani Varieties Identified
                    </p>
                    <p className="mt-2 text-xs text-[#E7DBC9]/70">
                      Single · Regular · Full · Family · Jumbo
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#D4AF6A]/25 bg-[#24150E] p-5">
                    <p className="font-display text-4xl sm:text-5xl font-semibold text-[#D4AF6A]">
                      {RESTAURANT_INFO.counts.mandiVarieties}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E7DBC9]">
                      Mandi Varieties Identified
                    </p>
                    <p className="mt-2 text-xs text-[#E7DBC9]/70">
                      Single · Half · Full · Jumbo Platter
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2} className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/menu?category=mandi"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#140B07] hover:bg-[#E8D09E] transition-colors"
                >
                  Explore Arabian Mandi
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/menu?category=biryani"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF7F0] hover:border-[#D4AF6A] hover:bg-[#2C1A12] transition-colors"
                >
                  Explore Biryanis
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ParallaxFrame className="rounded-2xl border border-[#D4AF6A]/25 aspect-[4/5]" offset={24}>
                <div className="relative h-full w-full">
                  <Image
                    src="/images/arabian-mandi.jpg"
                    alt="Arabian Mix Mandi"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                  />
                </div>
              </ParallaxFrame>
              <ParallaxFrame className="rounded-2xl border border-[#D4AF6A]/25 aspect-[4/5] sm:mt-10" offset={32}>
                <div className="relative h-full w-full">
                  <Image
                    src="/images/dum-biryani.jpg"
                    alt="Royal Chicken Dum Biryani"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                  />
                </div>
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR STORY EDITORIAL SECTION */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#E7DBC9] shadow-xl">
                <Image
                  src="/images/dining-ambience.jpg"
                  alt="Heera Fusion Restaurant warm luxury dining room"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
                Our Story · Since 2017
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#21130D] leading-tight">
                Rooted in Vijayawada Hospitality
              </h2>
              <p className="text-base leading-relaxed text-[#5A4235]">
                Since opening our doors in Bharathi Nagar in 2017, Heera Fusion Restaurant was built around one conviction: memorable dining should feel effortlessly celebratory—where families gather around generous sharing platters, aromatic spices, and sincere service.
              </p>
              <p className="text-base leading-relaxed text-[#5A4235]">
                Today, we pair heritage dum kitchens, authentic Arabian mandi pits, and live wok stations so every table finds its favourite dish.
              </p>
              <div className="pt-2">
                <Link
                  href="/our-story"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2C1A12] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#2C1A12] hover:bg-[#2C1A12] hover:text-[#E8D09E] transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. OUR SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F4EDE2] border-t border-[#E7DBC9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
              Hospitality Beyond the Table
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#21130D]">
              Our Services
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <div className="h-full rounded-2xl border border-[#E7DBC9] bg-white p-7 shadow-xs hover:border-[#D4AF6A] transition-colors">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4AF6A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#21130D]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A4235]">
                      {service.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 8. FULL-WIDTH CATERING SHOWCASE */}
      <section className="relative py-28 sm:py-36 overflow-hidden bg-[#140B07] text-[#FBF7F0]">
        <Image
          src="/images/catering-buffet.jpg"
          alt="Heera Fusion luxury wedding and corporate catering buffet"
          fill
          className="object-cover opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140B07]/95 via-[#140B07]/80 to-[#140B07]/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#24150E]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              <Sparkles className="h-3.5 w-3.5" />
              Events & Celebrations
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
              Bespoke Catering for Weddings, Galas & Corporate Events
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#E7DBC9]/90">
              From intimate birthday celebrations to grand wedding receptions and bulk handi orders, our kitchen curates customized Indian, Chinese, and Arabian Mandi spreads tailored to your guest count.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs uppercase tracking-[0.16em] text-[#E8D09E]">
              <span className="rounded-full border border-[#D4AF6A]/35 px-3.5 py-1.5">
                Wedding Catering
              </span>
              <span className="rounded-full border border-[#D4AF6A]/35 px-3.5 py-1.5">
                Corporate Events
              </span>
              <span className="rounded-full border border-[#D4AF6A]/35 px-3.5 py-1.5">
                Buffet Arrangements
              </span>
              <span className="rounded-full border border-[#D4AF6A]/35 px-3.5 py-1.5">
                Bulk Food Orders
              </span>
            </div>
            <div className="pt-3">
              <Link
                href="/catering"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#140B07] hover:bg-[#E8D09E] transition-colors"
              >
                Plan Event Catering
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. INTERACTIVE MASONRY GALLERY */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
                Visual Feast
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#21130D]">
                From the Kitchen & Table
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2C1A12] hover:text-[#8E6528]"
            >
              Open Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
            {GALLERY_PHOTOS.slice(0, 6).map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#E7DBC9] bg-[#1E110B] text-left cursor-pointer"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140B07]/90 via-[#140B07]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#FBF7F0]">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                      {photo.category}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold">
                      {photo.title}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10. VISIT US */}
      <section className="py-20 sm:py-24 bg-[#24150E] text-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
                Visit Us
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold">
                Welcome to Bharathi Nagar
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#E7DBC9]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#D4AF6A]" />
                  <div>
                    <p className="font-semibold text-[#FBF7F0]">Location</p>
                    <p>{RESTAURANT_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#D4AF6A]" />
                  <div>
                    <p className="font-semibold text-[#FBF7F0]">Opening Timings</p>
                    <p className="text-[#E8D09E]/85">
                      {RESTAURANT_INFO.statusNotes.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#D4AF6A]" />
                  <div>
                    <p className="font-semibold text-[#FBF7F0]">Phone & WhatsApp</p>
                    <p>
                      Call:{" "}
                      <a href={RESTAURANT_INFO.phoneHref} className="text-[#D4AF6A] hover:underline">
                        {RESTAURANT_INFO.phone}
                      </a>
                    </p>
                    <p>
                      WhatsApp:{" "}
                      <a
                        href={buildWhatsAppUrl("Hello Heera Fusion Restaurant, I have a question.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D4AF6A] hover:underline"
                      >
                        {RESTAURANT_INFO.whatsapp}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#140B07] hover:bg-[#E8D09E] transition-colors"
                >
                  <Compass className="h-4 w-4" />
                  Get Directions
                </a>
                <Link
                  href="/reservations"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF7F0] hover:border-[#D4AF6A]"
                >
                  <Calendar className="h-4 w-4 text-[#D4AF6A]" />
                  Book a Table
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#D4AF6A]/30 bg-[#140B07] shadow-2xl">
                <iframe
                  title="Heera Fusion Restaurant Location Map"
                  src={RESTAURANT_INFO.mapsEmbedUrl}
                  className="h-[360px] w-full border-0 grayscale-[20%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1A0E09] px-5 py-3.5 text-xs text-[#E7DBC9]">
                  <span>{RESTAURANT_INFO.location}</span>
                  <a
                    href={buildWhatsAppUrl("Hello Heera Fusion, please share exact location pin.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF6A] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Request Pin on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GalleryLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
