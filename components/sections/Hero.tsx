"use client";

import { motion } from "framer-motion";
import RotatingWord from "@/components/ui/RotatingWord";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LOGOS } from "@/lib/constants";
import InfiniteSlider from "@/components/ui/InfiniteSlider";

export default function Hero() {
  const words = ["Escalables", "Modernas", "Seguras"];

  const handleScrollTo = () => {
    const targetElement = document.getElementById("services");
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleScrollToProjects = () => {
    const targetElement = document.getElementById("projects");
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-between items-center bg-black text-white w-full overflow-hidden">

      {/* Main Title Content */}
      <div className="max-w-[1200px] mx-auto z-10 flex flex-col items-center justify-center px-4 flex-grow w-full text-center">
        <h1 className="font-extrabold tracking-tight text-white leading-[1.15] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] select-none flex flex-col items-center justify-center gap-y-2 md:gap-y-4 w-full">
          <span>Creación de</span>
          <span>Soluciones web</span>
          <span className="text-primary inline-block min-h-[1.2em]">
            <RotatingWord words={words} className="text-primary" />
          </span>
        </h1>

      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        onClick={handleScrollTo}
        className="cursor-pointer z-10 mb-8 p-2 rounded-full border border-zinc-800 hover:border-zinc-600 transition-colors mt-auto"
      >
        <ArrowDown className="w-5 h-5 text-zinc-400" />
      </motion.div>

      {/* Technology Bar Footer (Directly below Hero) */}
      <div className="w-full bg-black border-t border-zinc-900 py-6 z-10 overflow-hidden">
        <InfiniteSlider
          items={LOGOS}
          speed="slow"
          className="text-sm md:text-base font-semibold text-zinc-400"
          itemClassName="hover:text-white transition-colors duration-200 cursor-default px-8"
        />
      </div>
    </section>
  );
}
