"use client";

import React, { useState } from "react";
import {
  Clock,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { buildWhatsAppUrl, RESTAURANT_INFO } from "@/data/restaurant";
import { PageTransition } from "@/components/PageTransition";
import { Reveal } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("General Dining Enquiry");
  const [message, setMessage] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = [
      `*Heera Fusion Restaurant — ${topic}*`,
      name.trim() ? `From: ${name.trim()}` : null,
      "",
      message.trim() || "Hello! I would like to connect with Heera Fusion Restaurant.",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsAppUrl(formatted), "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition>
      <section className="bg-[#1A0E09] pt-36 pb-16 text-[#FBF7F0] border-b border-[#D4AF6A]/20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
            Bharathi Nagar · Vijayawada
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">
            Contact & Directions
          </h1>
          <p className="mt-4 text-base text-[#E7DBC9]/85">
            Visit us for dine-in, takeaway, or reach our team directly via phone, WhatsApp, or email.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Cards */}
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#E7DBC9] bg-white p-7 shadow-xs space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4AF6A]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#21130D]">
                      Restaurant Address
                    </h2>
                    <p className="mt-1 text-sm text-[#5A4235]">
                      {RESTAURANT_INFO.addressLine}
                    </p>
                    <a
                      href={RESTAURANT_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6528] hover:underline"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      Open Google Maps
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#F0E6D7] pt-5 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4AF6A]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#21130D]">
                      Phone & WhatsApp
                    </h2>
                    <p className="mt-1 text-sm text-[#5A4235]">
                      Phone:{" "}
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="font-semibold text-[#21130D] hover:text-[#8E6528]"
                      >
                        {RESTAURANT_INFO.phone}
                      </a>
                    </p>
                    <p className="mt-1 text-sm text-[#5A4235]">
                      WhatsApp:{" "}
                      <a
                        href={buildWhatsAppUrl("Hello Heera Fusion Restaurant!")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#21130D] hover:text-[#8E6528]"
                      >
                        {RESTAURANT_INFO.whatsapp}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#F0E6D7] pt-5 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4AF6A]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-semibold text-[#21130D]">
                      Email & Instagram
                    </h2>
                    <p className="mt-1 text-sm text-[#5A4235] break-all">
                      <a href={RESTAURANT_INFO.emailHref} className="hover:text-[#8E6528]">
                        {RESTAURANT_INFO.email}
                      </a>
                    </p>
                    <p className="mt-1 text-sm text-[#5A4235]">
                      <a
                        href={RESTAURANT_INFO.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#8E6528] hover:underline"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        {RESTAURANT_INFO.instagramHandle}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#F0E6D7] pt-5 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4AF6A]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#21130D]">
                      Opening Hours
                    </h2>
                    <p className="mt-1 text-sm text-[#6E5343]">
                      {RESTAURANT_INFO.statusNotes.hours}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Map + Message Form */}
            <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#E7DBC9] bg-[#140B07] shadow-sm">
                <iframe
                  title="Heera Fusion Restaurant Map"
                  src={RESTAURANT_INFO.mapsEmbedUrl}
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="rounded-2xl border border-[#E7DBC9] bg-white p-6 sm:p-8 shadow-xs">
                <h2 className="font-display text-3xl font-semibold text-[#21130D]">
                  Send a Message on WhatsApp
                </h2>
                <form onSubmit={handleSend} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                    />
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                    >
                      <option>General Dining Enquiry</option>
                      <option>Takeaway / Bulk Order</option>
                      <option>Catering Consultation</option>
                      <option>Feedback</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team help you today?"
                    className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E110B] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E8D09E] hover:bg-[#2C1A12] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                    Continue to WhatsApp
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
