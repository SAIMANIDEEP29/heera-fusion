export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: "Mandi & Biryani" | "Fusion & Starters" | "Dining Ambience" | "Catering";
  caption: string;
  aspect: "tall" | "wide" | "square";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "hero-spread",
    src: "/images/hero-feast.jpg",
    title: "The Royal Fusion Table",
    category: "Mandi & Biryani",
    caption: "Arabian Mandi, copper handi biryani, tandoori skewers, and wok fusion served together.",
    aspect: "wide",
  },
  {
    id: "mandi-platter",
    src: "/images/arabian-mandi.jpg",
    title: "Arabian Mix Mandi Platter",
    category: "Mandi & Biryani",
    caption: "Saffron-infused mandi rice topped with slow-roasted chicken, glazed mutton, nuts, and dakos.",
    aspect: "tall",
  },
  {
    id: "dining-room",
    src: "/images/dining-ambience.jpg",
    title: "Evening Dining Sanctuary",
    category: "Dining Ambience",
    caption: "Warm ivory booths, fluted chocolate walnut wood, and brushed champagne gold lighting.",
    aspect: "wide",
  },
  {
    id: "chicken-dum-biryani",
    src: "/images/dum-biryani.jpg",
    title: "Signature Copper Handi Biryani",
    category: "Mandi & Biryani",
    caption: "Slow-sealed dum basmati layered with spiced chicken, mint, and caramelized shallots.",
    aspect: "square",
  },
  {
    id: "fusion-starters-slate",
    src: "/images/fusion-starters.jpg",
    title: "Honey Sesame, Shrimp & Nawabi Kebabs",
    category: "Fusion & Starters",
    caption: "Tandoori torpedo shrimp, glazed crispy chicken, and flame-seared kebabs on dark slate.",
    aspect: "tall",
  },
  {
    id: "chinese-wok-bowls",
    src: "/images/chinese-wok.jpg",
    title: "Artisanal Wok Noodles & Fried Rice",
    category: "Fusion & Starters",
    caption: "High-flame chilli garlic noodles and Schezwan fried rice crafted to order.",
    aspect: "square",
  },
  {
    id: "north-indian-curries",
    src: "/images/indian-curries.jpg",
    title: "Butter Chicken, Paneer & Garlic Naan",
    category: "Fusion & Starters",
    caption: "Velvety heirloom tomato gravies in copper lagans paired with blistered tandoori naan.",
    aspect: "wide",
  },
  {
    id: "catering-gala",
    src: "/images/catering-buffet.jpg",
    title: "Bespoke Banquet & Wedding Buffets",
    category: "Catering",
    caption: "Ivory linen, hammered copper chafing vessels, and curated multi-cuisine spreads.",
    aspect: "wide",
  },
  {
    id: "gulab-jamun-brass",
    src: "/images/gulab-jamun-dessert.jpg",
    title: "Gulab Jamun with Vanilla Bean Ice Cream",
    category: "Fusion & Starters",
    caption: "Saffron-cardamom khoya dumplings served warm beside creamy vanilla bean ice cream.",
    aspect: "square",
  },
];
