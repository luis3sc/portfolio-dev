"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

interface StackedCardProps {
  items: ProjectItem[];
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  transitioningIndex: number;
  isLast: boolean;
  stickyTop: number;
  stackGap: number;
  progress: MotionValue<number>;
}

const CATEGORIES: Record<string, string> = {
  mixooh: "Marketplace",
  practooh: "Visualización 3D & presentaciones",
  vidiooh: "Procesador de Videos",
  uniooh: "Herramienta B2B",
};

// Forward ref to allow the parent container to query the DOM nodes of the cards
const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  ({ project, index, transitioningIndex, isLast, stickyTop, stackGap, progress }, ref) => {
    // Scale and blur values for stacking effect
    // Clamped between 0.1 and 1.0 of the overlap progress so the card shrinks and blurs smoothly
    const scale = useTransform(progress, [0.1, 1], [1, 0.92]);
    const blurVal = useTransform(progress, [0.1, 1], [0, 4]);
    const filter = useTransform(blurVal, (v) => (v === 0 ? "none" : `blur(${v}px)`));

    // Determine card state based on parent transitioning index
    // Only the card immediately before the active one calculates styles in real-time
    const isTransitioning = index === transitioningIndex;
    const isPast = index < transitioningIndex;

    const computedTop = stickyTop + index * stackGap;
    const category = CATEGORIES[project.id] || "Web Development";

    // Active / transitioning / past styling
    const motionStyle = {
      position: "sticky" as const,
      top: computedTop,
      scale: isTransitioning ? scale : (isPast ? 0.92 : 1),
      filter: isTransitioning ? filter : (isPast ? "blur(4px)" : "none"),
      zIndex: 10 + index,
      transformOrigin: "top center", // Pinned at the top center to maintain proper stack tabs
    };

    return (
      <motion.div
        ref={ref}
        style={motionStyle}
        className="project-card-node w-full will-change-[transform,filter]"
      >
        <div className="w-full max-w-6xl mx-auto rounded-[24px] md:rounded-[36px] border border-zinc-200/80 bg-white p-6 md:p-10 lg:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.03)] flex flex-col md:flex-row gap-6 md:gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Rounded Image Frame */}
          <div className="relative w-full aspect-[4/3] md:w-[55%] md:max-w-[600px] rounded-2xl border border-zinc-200/50 bg-zinc-50/50 overflow-hidden shrink-0">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              className="object-cover"
              priority={index === 0}
            />
          </div>

          {/* Right Column: Project Details */}
          <div className="flex-1 flex flex-col justify-between py-1 text-left">
            <div>
              {/* Category tag */}
              <div className="mb-4">
                <span className="inline-block px-3.5 py-1.5 text-xs font-semibold tracking-wide text-zinc-500 border border-zinc-200/80 rounded-full bg-zinc-50/30">
                  {category}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-black mb-3">
                {project.title}
              </h3>

              {/* Technologies tags in lowercase text (no pills) */}
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] font-bold text-zinc-400 lowercase tracking-wider mb-6">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {/* Description */}
              <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-xl font-medium">
                {project.description}
              </p>
            </div>

            {/* Footer Arrow & Link */}
            <div className="mt-8 md:mt-0">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center text-black hover:text-primary transition-colors"
                aria-label={`Ver proyecto ${project.title}`}
              >
                Ver proyecto
                <svg className="w-14 h-6 text-black group-hover:text-primary transition-all duration-300 group-hover:translate-x-2" viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="12" x2="44" y2="12" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M38 6L44 12L38 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);

ProjectCard.displayName = "ProjectCard";

export default function StackedCard({ items }: StackedCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [transitioningIndex, setTransitioningIndex] = useState(-1);
  const [stickyTop, setStickyTop] = useState(100);
  const [stackGap, setStackGap] = useState(24);

  // Initialize progress MotionValues for each card in a ref to avoid recreating them
  const progressValuesRef = useRef<MotionValue<number>[]>([]);
  if (progressValuesRef.current.length !== items.length) {
    progressValuesRef.current = items.map(() => new MotionValue(0));
  }
  const progressValues = progressValuesRef.current;

  // Responsive sticky top and stack gaps matching mockup layouts
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setStickyTop(75);
        setStackGap(20);
      } else {
        setStickyTop(90);
        setStackGap(36);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update active index and calculate per-card overlap progress using unscaled offsetHeight
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const cards = cardRefs.current.filter((ref): ref is HTMLDivElement => ref !== null);
      let enteringIndex = cards.length - 1;

      for (let i = 0; i < cards.length; i++) {
        const cardEl = cards[i];
        const rect = cardEl.getBoundingClientRect();
        const computedTop = stickyTop + i * stackGap;

        // Find the first card that has not reached its sticky position yet
        if (rect.top > computedTop + 2) {
          enteringIndex = i;
          break;
        }
      }

      const targetTransitioningIndex = enteringIndex - 1;
      setTransitioningIndex((prev) => {
        if (prev !== targetTransitioningIndex) {
          return targetTransitioningIndex;
        }
        return prev;
      });

      // Calculate progress of card i being covered by card i+1
      for (let i = 0; i < cards.length - 1; i++) {
        const cardEl = cards[i];
        const nextCardEl = cards[i + 1];
        if (cardEl && nextCardEl) {
          const computedTop = stickyTop + i * stackGap;
          const nextRect = nextCardEl.getBoundingClientRect();

          // Use layout offsetHeight (which is constant and unaffected by CSS transform scale)
          const cardHeight = cardEl.offsetHeight || 380;
          const startScrollY = computedTop + cardHeight; // when next card's top is at current card's bottom
          const endScrollY = stickyTop + (i + 1) * stackGap; // when next card reaches its sticky position

          const nextTop = nextRect.top;

          let progress = 0;
          if (nextTop <= startScrollY) {
            if (nextTop <= endScrollY) {
              progress = 1;
            } else {
              progress = 1 - (nextTop - endScrollY) / (startScrollY - endScrollY);
            }
          }

          progressValues[i].set(progress);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // Run an initial check after mounting
    const timer = setTimeout(handleScroll, 100);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      clearTimeout(timer);
    };
  }, [stickyTop, stackGap, progressValues, items.length]);

  if (!items || items.length === 0) return null;

  return (
    <div ref={containerRef} className="relative w-full flex flex-col gap-10 md:gap-4 ">
      {items.map((project, index) => (
        <ProjectCard
          key={project.id}
          ref={(el) => {
            cardRefs.current[index] = el;
          }}
          project={project}
          index={index}
          transitioningIndex={transitioningIndex}
          isLast={index === items.length - 1}
          stickyTop={stickyTop}
          stackGap={stackGap}
          progress={progressValues[index]}
        />
      ))}
    </div>
  );
}
