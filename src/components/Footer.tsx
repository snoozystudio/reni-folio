"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function Footer() {
  const [time, setTime] = useState("");
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0.7, 1], [36, 0]);
  const opacity = useTransform(scrollYProgress, [0.65, 0.92], [0.55, 1]);

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Australia/Melbourne",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {/* Spacer so page can scroll past content and reveal the fixed footer */}
      <div className="pointer-events-none h-[min(72vh,720px)] w-full" aria-hidden />

      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-0 flex h-[min(72vh,720px)] items-center justify-center overflow-hidden bg-footer px-6 text-center text-footer-text md:px-10">
        <motion.div
          style={{ y, opacity }}
          className="pointer-events-auto mx-auto w-full max-w-5xl"
        >
          <div className="mx-auto mb-8 flex max-w-5xl flex-col items-center justify-center gap-2 text-sm text-footer-muted md:mb-12 md:flex-row md:gap-6 md:text-base">
            <span className="tabular-nums text-[#cfcfcf]">{time || "—"}</span>
            <span className="hidden h-2 w-2 rounded-full bg-accent-dot md:inline-block" />
            <span className="text-[#e6e6e6]">Melbourne, Australia</span>
          </div>

          <h2 className="font-serif text-4xl leading-tight md:text-6xl lg:text-[72px] lg:leading-[1.2]">
            Let’s work together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-footer-muted md:mt-6 md:text-base">
            Hey, you’ve reached the bottom of the page! Flick me a message
            anytime.
          </p>
          <a
            href="mailto:designwithreni@gmail.com"
            className="mt-4 inline-block text-sm text-footer-muted underline-offset-4 transition hover:text-footer-text hover:underline md:text-base"
          >
            designwithreni [at] gmail.com
          </a>
        </motion.div>
      </footer>
    </>
  );
}
