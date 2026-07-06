"use client";

import { PROJECTS } from "@/lib/constants";
import StackedCard from "@/components/ui/StackedCard";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="relative py-section px-4 md:px-8 bg-bg-gray border-y border-zinc-200/50 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Flex layout side-by-side on desktop) */}
        <div className="flex flex-col md:flex-row md:items-start justify-center  gap-4 md:gap-16 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-black select-none shrink-0"
          >
            Proyectos
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-zinc-600 text-sm md:text-base lg:text-lg max-w-xl md:text-left md:pt-4 font-medium"
          >
            Creaciones de plataformas e infraestructura para Marketplace, Ecommerce y SaaS.
          </motion.p>
        </div>

        {/* Stacked Cards Component */}
        <div className="w-full">
          <StackedCard items={PROJECTS} />
        </div>
      </div>
    </section>
  );
}
