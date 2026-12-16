export const RESTAURANT_INFO = {
  name: "Heera Fusion Restaurant",
  shortName: "HEERA FUSION",
  established: 2017,
  city: "Vijayawada",
  heroHeadline: "Where Spice Meets Soul.",
  heroSubheadline: "Indian traditions. Chinese flavours. Middle Eastern indulgence.",
  heroEstablished: "Serving Vijayawada since 2017.",
  tagline: "Where Every Bite Brings Happiness",
  phone: "+91 95811 52535",
  phoneHref: "tel:+919581152535",
  whatsapp: "+91 63001 42655",
  whatsappNumber: "916300142655",
  email: "HeeraFusionRestaurant@gmail.com",
  emailHref: "mailto:HeeraFusionRestaurant@gmail.com",
  location: "Bharathi Nagar, Vijayawada – 520008",
  addressLine: "Bharathi Nagar, Vijayawada – 520008, Andhra Pradesh",
  instagramHandle: "@heerafusion",
  instagramHref: "https://www.instagram.com/heerafusion/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Heera+Fusion+Restaurant+Bharathi+Nagar+Vijayawada+520008",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Bharathi%20Nagar%20Vijayawada%20520008&t=&z=15&ie=UTF8&iwloc=&output=embed",
  services: ["Dine-In", "Takeaway", "Delivery", "Catering"] as const,
  counts: {
    biryaniVarieties: 52,
    mandiVarieties: 42,
  },
  statusNotes: {
    hours: "Opening hours pending restaurant confirmation",
    pricing: "Menu pricing & catering packages pending final confirmation",
    availability: "Time-based dish availability activates once timings are confirmed",
    prototypeBanner:
      "Private Interactive Prototype · Menu pricing, operating hours, and remaining dishes pending final restaurant approval.",
  },
} as const;

export const CATERING_SERVICES = [
  {
    id: "wedding",
    title: "Wedding Catering",
    description:
      "Grand multi-cuisine feasts featuring signature Arabian Mandi platters, royal Dum Biryanis, and live tandoori stations tailored for receptions and sangeets.",
  },
  {
    id: "birthday",
    title: "Birthday Celebrations",
    description:
      "Crowd-pleasing starters, crispy fusion bites, noodles, and celebratory biryanis curated for intimate home gatherings or banquet halls.",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description:
      "Punctual executive buffets and curated lunch boxes designed for conferences, client hospitality, and team celebrations across Vijayawada.",
  },
  {
    id: "outdoor",
    title: "Outdoor Catering",
    description:
      "Full-service off-site setup with chafing warmth, disciplined service teams, and consistent kitchen quality at your chosen venue.",
  },
  {
    id: "buffet",
    title: "Buffet Arrangements",
    description:
      "Elegant hammered-brass and ivory buffet presentations showcasing Indian, Chinese, and Middle Eastern spreads with effortless guest flow.",
  },
  {
    id: "bulk",
    title: "Bulk Food Orders",
    description:
      "Handi-packed biryanis, jumbo mandi platters, and party trays prepared fresh for family milestones and festive occasions.",
  },
  {
    id: "custom",
    title: "Customized Catering Menus",
    description:
      "Bespoke menu planning balancing vegetarian, non-vegetarian, seafood, and regional Andhra preferences to match your guest profile.",
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
}
