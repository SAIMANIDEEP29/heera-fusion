"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Calendar, Clock, Info, MessageCircle, Users } from "lucide-react";
import { buildWhatsAppUrl, RESTAURANT_INFO } from "@/data/restaurant";
import { PageTransition } from "@/components/PageTransition";
import { Reveal } from "@/components/MotionPrimitives";

const TIME_SLOTS = [
  "Lunch (12:30 PM – 2:30 PM)",
  "Late Lunch (2:30 PM – 4:00 PM)",
  "Evening Dinner (7:00 PM – 8:30 PM)",
  "Late Dinner (8:30 PM – 10:30 PM)",
];

const SEATING_OPTIONS = [
  "Family Booth",
  "Group Mandi Platter Table",
  "Standard Dining Table",
  "Quiet Corner Table",
];

const OCCASIONS = [
  "Family Dining",
  "Birthday Dinner",
  "Anniversary",
  "Friends Gathering",
  "Business Hospitality",
];

export default function ReservationsPage() {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [partySize, setPartySize] = useState("4");
  const [seating, setSeating] = useState(SEATING_OPTIONS[0]);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [notes, setNotes] = useState("");

  const reservationSummary = useMemo(() => {
    return [
      "*Heera Fusion Restaurant — Table Reservation Enquiry*",
      `Guest Name: ${guestName.trim() || "To be shared"}`,
      `Phone: ${phone.trim() || "To be shared"}`,
      `Date: ${date || "Flexible / To be confirmed"}`,
      `Preferred Slot: ${timeSlot}`,
      `Party Size: ${partySize || "2"} Guests`,
      `Seating Preference: ${seating}`,
      `Occasion: ${occasion}`,
      notes.trim() ? `\n*Special Requests:*\n${notes.trim()}` : null,
      "",
      "Please confirm table availability. Thank you!",
    ]
      .filter(Boolean)
      .join("\n");
  }, [guestName, phone, date, timeSlot, partySize, seating, occasion, notes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(reservationSummary), "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition>
      <section className="relative bg-[#140B07] pt-36 pb-20 text-[#FBF7F0] overflow-hidden">
        <Image
          src="/images/dining-ambience.jpg"
          alt="Heera Fusion Dining Room"
          fill
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140B07]/85 via-[#140B07]/75 to-[#140B07]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
            Bharathi Nagar · Vijayawada
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">
            Reserve a Table
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#E7DBC9]/90">
            Prepare your table reservation enquiry in seconds and confirm directly with our dining desk on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E7DBC9] bg-white p-6 sm:p-10 shadow-sm">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#21130D]">
                  Table Reservation Enquiry
                </h2>
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E7DBC9] bg-[#F4EDE2] px-4 py-3 text-xs text-[#5A4235]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6528]" />
                  <span>
                    {RESTAURANT_INFO.statusNotes.hours}. Submitted slots are confirmed directly by our team via WhatsApp.
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Guest Name
                      </label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Mobile Number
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

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Date
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] py-3 pl-10 pr-4 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Number of Guests
                      </label>
                      <div className="relative">
                        <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
                        <input
                          type="number"
                          min={1}
                          max={40}
                          required
                          value={partySize}
                          onChange={(e) => setPartySize(e.target.value)}
                          className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] py-3 pl-10 pr-4 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                      Preferred Time Window
                    </label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6528]" />
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] py-3 pl-10 pr-4 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Seating Preference
                      </label>
                      <select
                        value={seating}
                        onChange={(e) => setSeating(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      >
                        {SEATING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                        Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4235]">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="High chair needed, pre-order Arabian Mix Mandi, celebration cake arrangement..."
                      className="w-full rounded-xl border border-[#DFD2BE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#21130D] focus:border-[#B98E43] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E110B] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E8D09E] hover:bg-[#2C1A12] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                    Confirm Enquiry via WhatsApp
                  </button>
                </form>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#D4AF6A]/35 bg-[#1E110B] p-7 text-[#FBF7F0] shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                  Reservation Preview
                </p>
                <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-[#D4AF6A]/20 bg-[#140B07] p-5 font-sans text-xs leading-relaxed text-[#E7DBC9]">
                  {reservationSummary}
                </pre>
              </div>

              <div className="rounded-2xl border border-[#E7DBC9] bg-[#F4EDE2] p-6 space-y-2">
                <h3 className="font-display text-2xl font-semibold text-[#21130D]">
                  Direct Desk Call
                </h3>
                <p className="text-sm text-[#5A4235]">
                  For immediate same-evening tables, please call us directly.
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
