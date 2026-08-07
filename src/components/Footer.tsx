"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [time, setTime] = useState("");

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
    <footer className="bg-footer px-6 pb-28 pt-16 text-center text-footer-text md:px-10 md:pt-24">
      <div className="mx-auto mb-10 flex max-w-5xl flex-col items-center justify-center gap-2 text-sm text-footer-muted md:mb-14 md:flex-row md:gap-6 md:text-base">
        <span className="tabular-nums text-[#cfcfcf]">{time || "—"}</span>
        <span className="hidden h-2 w-2 rounded-full bg-accent-dot md:inline-block" />
        <span className="text-[#e6e6e6]">Melbourne, Australia</span>
      </div>

      <h2 className="font-serif text-4xl leading-tight md:text-6xl lg:text-[72px] lg:leading-[1.2]">
        Let’s work together.
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-sm text-footer-muted md:mt-6 md:text-base">
        Hey, you’ve reached the bottom of the page! Flick me a message anytime.
      </p>
      <a
        href="mailto:designwithreni@gmail.com"
        className="mt-4 inline-block text-sm text-footer-muted underline-offset-4 transition hover:text-footer-text hover:underline md:text-base"
      >
        designwithreni [at] gmail.com
      </a>
    </footer>
  );
}
