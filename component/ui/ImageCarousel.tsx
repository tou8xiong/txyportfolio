"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface Props {
  images: readonly string[];
  alt: string;
  autoPlayMs?: number;
  fit?: "cover" | "contain";
  className?: string;
}

export default function ImageCarousel({ images, alt, autoPlayMs = 0, fit = "cover", className = "" }: Props) {
  const [current, setCurrent] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (!autoPlayMs || count < 2) return;
    const timer = setInterval(() => setCurrent((index) => (index + 1) % count), autoPlayMs);
    return () => clearInterval(timer);
  }, [autoPlayMs, count]);

  if (count === 0) return null;

  const step = (direction: 1 | -1) => setCurrent((index) => (index + direction + count) % count);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-gray-900 ${className}`}
    >
      <div className="relative aspect-video">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${alt} ${current + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`absolute inset-0 h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`}
          />
        </AnimatePresence>
      </div>
      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70 transition-colors"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70 transition-colors"
          >
            <FiChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Show image ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === current ? "w-6 bg-accent" : "w-1.5 bg-white/60"}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
