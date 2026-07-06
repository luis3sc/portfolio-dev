"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface RotatingWordProps {
  words: string[];
  interval?: number;
  className?: string;
}

export default function RotatingWord({
  words,
  interval = 2500,
  className,
}: RotatingWordProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  if (!words || words.length === 0) return null;

  const longestWord = words.reduce((a, b) => (a.length > b.length ? a : b), "");

  return (
    <span className="inline-flex justify-center relative overflow-hidden align-baseline">
      {/* Invisible text to define container width */}
      <span className={className} style={{ visibility: "hidden" }}>
        {longestWord}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={className}
          style={{ display: "inline-block", position: "absolute", left: 0, right: 0, textAlign: "center" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
