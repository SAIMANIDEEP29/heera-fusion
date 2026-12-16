"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  Info,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  CATERING_SERVICES,
  RESTAURANT_INFO,
} from "@/data/restaurant";
import { PageTransition } from "@/components/PageTransition";
import { Reveal } from "@/components/MotionPrimitives";

const EVENT_TYPES = [
  "Wedding Celebration",
  "Birthday Celebration",
  "Corporate Event",
  "Outdoor Catering",
  "Buffet Arrangement",
  "Bulk Food Order",
  "Private Family Gathering",
];

const DIETARY_PREFERENCES = [
  "Mixed (Veg & Non-Veg)",
  "Pure Vegetarian",
  "Non-Veg & Seafood Focus",
];

const CUISINE_OPTIONS = [
  "Arabian Mandi Platters",
  "Dum Biryani & Pulao",
  "Indian Curries & Tandoori",
  "Chinese Wok & Starters",
  "Desserts & Beverages",
];

export default function CateringPage() {
  const [organizerName, setOrganizerName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState("100");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [dietaryPref, setDietaryPref] = useState(DIETARY_PREFERENCES[0]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([
    "Arabian Mandi Platters",
    "Dum Biryani & Pulao",
  ]);
  const [requirements, setRequirements] = useState("");

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const whatsappSummary = useMemo(() => {
    return [
      "*Heera Fusion Restaurant — Catering Enquiry*",
      `Event Type: ${eventType}`,
      `Estimated Guest Count: ${guestCount || "To be confirmed"}`,
      `Preferred Date: ${eventDate || "Flexible / To be confirmed"}`,
      `Event Location: ${location.trim() || "Vijayawada (venue TBD)"}`,
      `Food Preference: ${dietaryPref}`,
      `Cuisine Focus: ${
        selectedCuisines.length > 0 ? selectedCuisines.join(", ") : "Custom consultation"
      }`,
      organizerName.trim() ? `Contact Name: ${organizerName.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      requirements.trim()
        ? `\n*Additional Requirements:*\n${requirements.trim()}`
        : null,
      "",
      "Please share custom catering options and availability. Thank you!",
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    eventType,
    guestCount,
    eventDate,
    location,
    dietaryPref,
    selectedCuisines,
    organizerName,
    phone,
    requirements,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(whatsappSummary), "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative bg-[#140B07] pt-36 pb-20 text-[#FBF7F0] overflow-hidden">
        <Image
          src="/images/catering-buffet.jpg"
          alt="Heera Fusion Catering Buffet"
          fill
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140B07]/85 via-[#140B07]/75 to-[#140B07]" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/45 bg-[#24150E]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
            <Sparkles className="h-3.5 w-3.5" />
            Bespoke Event Hospitality
          </span>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold">
            Catering & Celebrations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[#E7DBC9]/90">
            Elevate weddings, corporate gatherings, birthdays, and family milestones across Vijayawada with Heera Fusion’s signature Arabian Mandis, Dum Biryanis, and live fusion spreads.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24 bg-[#F4EDE2] border-b border-[#E7DBC9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
                Tailored To Your Occasion
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#21130D]">
                Our Catering Capabilities
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#D4AF6A]/50 bg-white px-4 py-2 text-xs text-[#6E5343]">
              <Info className="h-4 w-4 shrink-0 text-[#8E6528]" />
              Standardized catering packages pending confirmation — custom quotes prepared per event.
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATERING_SERVICES.map((service, i) => (
              <Reveal key={service.id} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-[#E7DBC9] bg-white p-6 shadow-xs hover:border-[#D4AF6A] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B98E43]">
                      0{i + 1}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#8E6528]" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#21130D]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A4235]">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Event Enquiry Form */}
      <section className="py-20 sm:py-28 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E7DBC9] bg-white p-6 sm:p-10 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8E6528]">
                  Instant WhatsApp Proposal Request
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#21130D]">
                  Tell Us About Your Event
                </h2>
                <p className="mt-2 text-sm text-[#5A4235]">
                  Complete the details below to generate a structured catering enquiry directly to Heera Fusion’s WhatsApp ({RESTAURANT_INFO.whatsapp}).
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Event Type
                      </label>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      >
                        {EVENT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Estimated Guest Count
                      </label>
                      <div className="relative">
                        <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
                        <input
                          type="number"
                          min={10}
                          required
                          value={guestCount}
                          onChange={(e) => setGuestCount(e.target.value)}
                          placeholder="e.g. 150"
                          className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] py-3 pl-10 pr-4 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Event Date
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
                        <input
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] py-3 pl-10 pr-4 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Event Location / Venue
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Benz Circle, Vijayawada"
                          className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] py-3 pl-10 pr-4 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                      Dietary & Food Preference
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {DIETARY_PREFERENCES.map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setDietaryPref(pref)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                            dietaryPref === pref
                              ? "border-[#2C1A12] bg-[#2C1A12] text-[#E8D09E]"
                              : "border-[#DFD2BE] bg-[#FBF7F0] text-[#4E382C] hover:border-[#B98E43]"
                          }`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                      Cuisine & Dish Focus
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {CUISINE_OPTIONS.map((cuisine) => {
                        const active = selectedCuisines.includes(cuisine);
                        return (
                          <button
                            key={cuisine}
                            type="button"
                            onClick={() => toggleCuisine(cuisine)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? "border-[#B98E43] bg-[#D4AF6A] text-[#140B07]"
                                : "border-[#DFD2BE] bg-white text-[#4E382C] hover:border-[#B98E43]"
                            }`}
                          >
                            {cuisine}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={organizerName}
                        onChange={(e) => setOrganizerName(e.target.value)}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                      Additional Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="Buffet counters, chafing setup, serving staff, preferred biryani/mandi dishes, lunch vs dinner timing..."
                      className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E110B] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E8D09E] hover:bg-[#2C1A12] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                    Send Catering Enquiry on WhatsApp
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Live Structured Preview */}
            <Reveal delay={0.12} className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#D4AF6A]/35 bg-[#1E110B] p-7 text-[#FBF7F0] shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                  Live WhatsApp Brief Preview
                </p>
                <p className="mt-1 text-xs text-[#E7DBC9]/75">
                  This structured message is prepared automatically for {RESTAURANT_INFO.whatsapp}.
                </p>
                <pre className="mt-5 whitespace-pre-wrap rounded-2xl border border-[#D4AF6A]/20 bg-[#140B07] p-5 font-sans text-xs leading-relaxed text-[#E7DBC9]">
                  {whatsappSummary}
                </pre>
              </div>

              <div className="rounded-2xl border border-[#E7DBC9] bg-[#F4EDE2] p-6 space-y-2">
                <h3 className="font-display text-2xl font-semibold text-[#21130D]">
                  Prefer Speaking Directly?
                </h3>
                <p className="text-sm text-[#5A4235]">
                  Reach our hospitality desk for urgent bulk handi or event inquiries.
                </p>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-block pt-1 text-sm font-semibold text-[#8E6528] hover:underline"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
