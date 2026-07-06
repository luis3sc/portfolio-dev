"use client";

import dynamic from "next/dynamic";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";

// Lazy-load sections below the fold to optimize LCP and bundle size on mobile devices
const Services = dynamic(() => import("@/components/sections/Services"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[300px] flex items-center justify-center text-text-secondary text-sm">
      Cargando servicios...
    </div>
  ),
});

const Projects = dynamic(() => import("@/components/sections/Projects"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[400px] flex items-center justify-center text-text-secondary text-sm">
      Cargando proyectos...
    </div>
  ),
});

const Contact = dynamic(() => import("@/components/sections/Contact"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[300px] flex items-center justify-center text-text-secondary text-sm">
      Cargando sección de contacto...
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <main className="flex-1 w-full">
        {/* Above the fold section */}
        <Hero />
        
        {/* Below the fold sections */}
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
