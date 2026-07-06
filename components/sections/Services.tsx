"use client";

import { SERVICES } from "@/lib/constants";
import TiltCard from "@/components/ui/TiltCard";
import { motion, Variants } from "framer-motion";

export default function Services() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="services" className="relative py-section px-4 md:px-8 max-w-7xl mx-auto bg-white text-black">
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-center gap-8 md:gap-16 mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-black select-none leading-none shrink-0"
          >
            Servicios
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-black/80 text-base md:text-lg lg:text-xl font-medium max-w-md md:text-left"
          >
            Creaciones de plataformas e infraestructura para Marketplace, Ecommerce y SaaS.
          </motion.p>
        </div>

        {/* Services Grid (2x2 Layout matching image) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {SERVICES.map((service) => (
            <motion.div key={service.id} variants={cardVariants} className="h-full">
              <TiltCard className="min-h-[220px] md:min-h-[280px]">
                <div className="flex flex-col items-center justify-center text-center h-full p-8 md:p-12 gap-6 md:gap-8">
                  <service.icon className="w-10 h-10 md:w-12 md:h-12 text-black" strokeWidth={2} />
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black leading-[1.15]">
                    {service.title}
                  </h3>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
