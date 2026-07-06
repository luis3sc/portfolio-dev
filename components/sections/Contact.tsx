"use client";

import { CONTACT_INFO } from "@/lib/constants";
import InfiniteSlider from "@/components/ui/InfiniteSlider";

export default function Contact() {
  const marqueeTexts = [
    "Contáctame",
    "Contáctame",
    "Contáctame",
    "Contáctame",
  ];

  return (
    <section id="contact" className="relative pt-16 pb-20 bg-black text-white w-full flex flex-col items-center">
      {/* 1. Giant Marquee Headline */}
      <div className="w-full  bg-black py-4 mb-12 overflow-hidden">
        <InfiniteSlider
          items={marqueeTexts}
          speed="fast"
          className=" text-6xl xs:text-7xl sm:text-8xl md:text-9xl uppercase tracking-widest text-white"
          itemClassName="flex items-center gap-16 px-4"
        />
      </div>

      {/* 2. Footer Contact Information (Side-by-side matching image) */}
      <div className="w-full max-w-7xl px-6 pt-12 flex flex-col sm:flex-row justify-between gap-8 text-left z-10">
        {/* Email */}
        <div className="space-y-1 flex flex-col">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Email</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-lg sm:text-2xl font-bold tracking-tight text-white select-all hover:text-primary transition-colors cursor-pointer"
          >
            {CONTACT_INFO.email}
          </a>
        </div>

        {/* Contacto Phone */}
        <div className="space-y-1 sm:text-right flex flex-col">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold">Contacto</span>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(CONTACT_INFO.defaultMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg sm:text-2xl font-bold tracking-tight text-white select-all hover:text-primary transition-colors cursor-pointer"
          >
            +{CONTACT_INFO.whatsappNumber.slice(0, 2)} {CONTACT_INFO.whatsappNumber.slice(2)}
          </a>
        </div>
      </div>
    </section>
  );
}
