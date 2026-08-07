"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";

export function ImageCarousel({
  images,
  alt,
  priority = false,
  roundedClassName = "rounded-[28px] md:rounded-[40px]",
}: {
  images: string[];
  alt: string;
  priority?: boolean;
  roundedClassName?: string;
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const go = useCallback(
    (direction: -1 | 1) => {
      if (total < 2) return;
      setIndex((current) => (current + direction + total) % total);
    },
    [total],
  );

  return (
    <div
      className={`group/carousel relative aspect-[5/4] w-full overflow-hidden ${roundedClassName}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={images[index]}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <Image
            src={images[index]}
            alt={`${alt} ${index + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={92}
            className="object-cover"
            priority={priority && index === 0}
          />
        </motion.div>
      </AnimatePresence>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label={`Previous ${alt} image`}
            className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer bg-transparent"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              go(-1);
            }}
          />
          <button
            type="button"
            aria-label={`Next ${alt} image`}
            className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-pointer bg-transparent"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              go(1);
            }}
          />
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((src, i) => (
              <span
                key={src}
                className={`h-1.5 w-1.5 rounded-full transition ${
                  i === index ? "bg-white" : "bg-white/45"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
