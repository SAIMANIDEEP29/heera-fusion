import React, { Suspense } from "react";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata = {
  title: "Explore Menu | Heera Fusion Restaurant",
  description:
    "Interactive digital menu featuring Arabian Mandi, Biryanis, Starters, Chinese Wok & Indian Gravies. Select portions and prepare WhatsApp orders.",
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1A0E09] pt-36 text-center text-[#E8D09E]">
          Loading Heera Fusion Menu...
        </div>
      }
    >
      <MenuExplorer />
    </Suspense>
  );
}
