import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Flame, HeartHandshake, Sparkles } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { GoldDivider, Reveal } from "@/components/MotionPrimitives";
import { PageTransition } from "@/components/PageTransition";

export const metadata = {
  title: "Our Story | Heera Fusion Restaurant",
  description:
    "Serving Vijayawada since 2017. Discover the culinary heritage behind Heera Fusion Restaurant in Bharathi Nagar.",
};

const PILLARS = [
  {
    icon: Flame,
    title: "Indian Dum & Tandoor",
    body: "From slow-sealed Chicken Dum Biryani and Andhra Gongura specialties to clay-oven Nawabi kebabs and silky butter gravies.",
  },
  {
    icon: Sparkles,
    title: "Middle Eastern Mandi",
    body: "42 identified Mandi varieties celebrating fragrant saffron rice, slow-roasted meats, toasted dry fruits, and sharing platters.",
  },
  {
    icon: Award,
    title: "Indo-Chinese Wok Craft",
    body: "High-flame stir-fries, honey sesame glazed starters, and hand-tossed noodles layered with bold, balanced heat.",
  },
  {
    icon: HeartHandshake,
    title: "Family Hospitality",
    body: "Anchored in Bharathi Nagar since 2017, welcoming families, friends, and celebration tables every evening.",
  },
];

export default function OurStoryPage() {
  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative bg-[#140B07] pt-36 pb-20 text-[#FBF7F0] overflow-hidden">
        <Image
          src="/images/dining-ambience.jpg"
          alt="Heera Fusion Restaurant Interior"
          fill
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140B07]/85 via-[#140B07]/75 to-[#140B07]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
            Established 2017 · Bharathi Nagar, Vijayawada
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold">
            Our Story
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#E7DBC9]/90 leading-relaxed">
            “{RESTAURANT_INFO.tagline}” — Eight-plus years of uniting Indian traditions, Chinese flavours, and Middle Eastern indulgence at one table.
          </p>
        </div>
      </section>

      {/* Narrative */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
                The Journey Since 2017
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#21130D] leading-tight">
                Crafted for Sharing, Built for Vijayawada
              </h2>
              <GoldDivider className="!justify-start" />
              <p className="text-base leading-relaxed text-[#5A4235]">
                When Heera Fusion Restaurant first opened in Bharathi Nagar in 2017, our vision was simple: create a welcoming dining room where families and friends never have to compromise between authentic Dum Biryani, smoky Arabian Mandi platters, and vibrant Indo-Chinese wok dishes.
              </p>
              <p className="text-base leading-relaxed text-[#5A4235]">
                Over the years, guests across Vijayawada have made our tables the backdrop for Sunday family lunches, birthday milestones, late-evening cravings, and large-scale celebration feasts.
              </p>
              <p className="text-base leading-relaxed text-[#5A4235]">
                With 52 Biryani varieties and 42 Arabian Mandi varieties identified across our culinary repertoire, every dish honours patient spice blending, generous portions, and warm hospitality.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#E7DBC9] shadow-lg">
                  <Image
                    src="/images/arabian-mandi.jpg"
                    alt="Arabian Mandi Platter"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[3/4] mt-8 overflow-hidden rounded-2xl border border-[#E7DBC9] shadow-lg">
                  <Image
                    src="/images/dum-biryani.jpg"
                    alt="Copper Handi Biryani"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-20 bg-[#F4EDE2] border-y border-[#E7DBC9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
              Culinary Philosophy
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#21130D]">
              Four Pillars of Heera Fusion
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl border border-[#E7DBC9] bg-white p-7 shadow-xs">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4AF6A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#21130D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A4235]">
                      {pillar.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A0E09] text-center text-[#FBF7F0]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-4xl sm:text-5xl font-semibold">
            Experience the Table Yourself
          </h2>
          <p className="mt-4 text-base text-[#E7DBC9]/85">
            Explore our interactive digital menu or reserve a table for your next gathering in Bharathi Nagar.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#140B07] hover:bg-[#E8D09E]"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF7F0] hover:border-[#D4AF6A]"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
