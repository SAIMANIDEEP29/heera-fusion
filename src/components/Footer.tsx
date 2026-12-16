import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { buildWhatsAppUrl, RESTAURANT_INFO } from "@/data/restaurant";

export function Footer() {
  const quickWhatsApp = buildWhatsAppUrl(
    "Hello Heera Fusion Restaurant, I would like to enquire about dining / ordering."
  );

  return (
    <footer className="bg-[#140B07] text-[#E7DBC9] border-t border-[#D4AF6A]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="inline-flex rounded-2xl border border-[#D4AF6A]/45 bg-[#FBF7F0] px-4 py-2.5 shadow-md">
              <Image
                src="/images/heera-fusion-logo.png"
                alt="Heera Fusion Restaurant Logo"
                width={150}
                height={90}
                className="h-16 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF6A]">
                Established 2017 · Vijayawada
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#E7DBC9]/80">
              “{RESTAURANT_INFO.tagline}” — Bringing together Indian traditions, Chinese flavours, and Middle Eastern indulgence in the heart of Bharathi Nagar.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={RESTAURANT_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/35 px-3.5 py-1.5 text-xs text-[#E8D09E] hover:bg-[#2C1A12] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                {RESTAURANT_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#D4AF6A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-[#D4AF6A] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#D4AF6A] transition-colors">
                  Explore Menu
                </Link>
              </li>
              <li>
                <Link href="/catering" className="hover:text-[#D4AF6A] transition-colors">
                  Catering & Events
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#D4AF6A] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="hover:text-[#D4AF6A] transition-colors">
                  Table Reservations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF6A] transition-colors">
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Highlights */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              Culinary Highlights
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7DBC9]/85">
              <li>52 Identified Biryani Varieties</li>
              <li>42 Identified Arabian Mandi Varieties</li>
              <li>Indian, Chinese & Middle Eastern Fusion</li>
              <li>Dine-In · Takeaway · Delivery</li>
              <li>Wedding, Corporate & Outdoor Catering</li>
            </ul>
            <p className="mt-4 rounded-lg border border-[#D4AF6A]/20 bg-[#1E110B] p-3 text-xs text-[#E8D09E]/85">
              {RESTAURANT_INFO.statusNotes.hours}
            </p>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              Visit & Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <span>{RESTAURANT_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <a href={RESTAURANT_INFO.phoneHref} className="hover:text-[#D4AF6A]">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF6A]"
                >
                  WhatsApp: {RESTAURANT_INFO.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <a
                  href={RESTAURANT_INFO.emailHref}
                  className="break-all hover:text-[#D4AF6A]"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D4AF6A]/15 pt-6 text-xs text-[#E7DBC9]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </p>
          <p>{RESTAURANT_INFO.statusNotes.prototypeBanner}</p>
        </div>
      </div>
    </footer>
  );
}
