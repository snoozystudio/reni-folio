"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function EmailButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href="mailto:designwithreni@gmail.com"
      className="relative mt-6 inline-flex items-center justify-center gap-0.5 overflow-visible rounded-lg text-base leading-none no-underline"
      style={{
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: hovered ? "rgb(115, 115, 115)" : "rgb(59, 59, 59)",
        color: hovered ? "rgb(255, 255, 255)" : "rgb(196, 196, 196)",
        padding: hovered ? "6px 10px 6px 16px" : "6px 16px",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
      layout
    >
      <span className="whitespace-nowrap">designwithreni [at] gmail.com</span>
      <motion.span
        aria-hidden
        className="inline-flex overflow-hidden"
        initial={false}
        animate={{
          width: hovered ? 20 : 0,
          opacity: hovered ? 1 : 0,
          marginLeft: hovered ? 2 : 0,
        }}
        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="shrink-0"
        >
          <path
            d="M8.5 8.5V0H0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(8.75 6.75)"
          />
          <path
            d="M10.25 0 0 10.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(6.75 7)"
          />
        </svg>
      </motion.span>
    </motion.a>
  );
}
