"use client";

import { LOGOS } from "@/lib/constants";
import { Cpu } from "lucide-react";

export default function LogoSlider() {
  // Combine custom icon render
  const renderLogo = (logo: typeof LOGOS[0], idx: number) => {
    const Icon = logo.icon || Cpu;
    return (
      <div
        key={`${logo.name}-${idx}`}
        className="flex items-center gap-3 px-6 py-3 rounded-full bg-bg-elevated/65 border border-border-card/50 text-text-secondary hover:text-text-primary hover:border-accent/40 transition-all duration-300 shadow-sm"
      >
        <Icon className="w-5 h-5 text-accent" />
        <span className="text-sm font-semibold tracking-wide">{logo.name}</span>
      </div>
    );
  };

  // Duplicate the list of logos to create a seamless infinite track
  const duplicatedLogos = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section className="relative py-12 bg-bg border-y border-border-card/40 overflow-hidden w-full">
      {/* Side Fade Mask Gradients */}
      <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-color-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-color-bg to-transparent z-10 pointer-events-none" />

      {/* Main Track Slider */}
      <div className="w-full overflow-hidden flex">
        <div className="flex gap-8 py-2 animate-loop-scroll hover:[animation-play-state:paused] whitespace-nowrap min-w-full">
          {duplicatedLogos.map((logo, idx) => (
            <div key={`${logo.name}-${idx}`} className="inline-block">
              {renderLogo(logo, idx)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
