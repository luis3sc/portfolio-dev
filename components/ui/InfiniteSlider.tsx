"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InfiniteSliderItem {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface InfiniteSliderProps {
  items: (string | InfiniteSliderItem)[];
  direction?: "normal" | "reverse";
  speed?: "slow" | "medium" | "fast";
  className?: string;
  itemClassName?: string;
}

export default function InfiniteSlider({
  items,
  direction = "normal",
  speed = "medium",
  className,
  itemClassName,
}: InfiniteSliderProps) {
  // Map speed/direction to Tailwind animation tokens configured in globals.css
  let animationClass = "animate-loop-scroll";
  if (direction === "reverse") {
    animationClass = "animate-loop-scroll-reverse";
  } else if (speed === "fast") {
    animationClass = "animate-loop-scroll-fast";
  }

  const renderTrack = () => (
    <div className={cn("flex shrink-0 items-center justify-around min-w-full", animationClass, className)}>
      {items.map((item, idx) => {
        const isString = typeof item === "string";
        const name = isString ? item : item.name;
        const Icon = isString ? null : item.icon;

        return (
          <span 
            key={`${name}-${idx}`} 
            className={cn("inline-flex items-center gap-3 pr-16 md:pr-24", itemClassName)}
          >
            {Icon && <Icon className="w-4 h-4 md:w-5 h-5 flex-shrink-0" />}
            <span>{name}</span>
          </span>
        );
      })}
    </div>
  );

  return (
    <div className="relative overflow-hidden w-full select-none flex">
      {/* Horizontal fade masks */}
      <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-color-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-color-bg to-transparent z-10 pointer-events-none" />

      {/* Two identical tracks running side-by-side to guarantee infinite seamless looping */}
      {renderTrack()}
      {renderTrack()}
    </div>
  );
}
