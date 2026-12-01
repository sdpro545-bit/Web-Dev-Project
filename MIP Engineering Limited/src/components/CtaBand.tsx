"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Gauge,
  Wrench,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { Reveal, LineReveal } from "@/components/Reveal";

const mobilizeIcons = [
  { label: "Well Planning", Icon: Compass },
  { label: "Pressure Control", Icon: Gauge },
  { label: "Field Tooling", Icon: Wrench },
  { label: "Safety Checks", Icon: ShieldCheck },
  { label: "Completions", Icon: Layers },
];

export function CtaBand() {
  const prefersReduced = useReducedMotion();
  const [iconIdx, setIconIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setIconIdx((prev) => (prev + 1) % mobilizeIcons.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const current = mobilizeIcons[iconIdx];
  const ActiveIcon = current.Icon;

  return (
    <section className="py-20 md:py-24 bg-[#fbf3e6] text-[#1c1b1d] border-t border-[#1c1b1d]/10">
      <div className="site-container">
        <Reveal className="rounded-3xl bg-white border border-[#1c1b1d]/10 p-8 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-9 w-9 rounded-xl bg-[#fde8e9] border border-[#e5232a]/20 text-[#e5232a] flex items-center justify-center overflow-hidden shrink-0">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.label}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.75, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.75, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <ActiveIcon className="h-4 w-4" />
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a]">
                  Ready To Mobilize
                </p>
                <span className="text-xs text-[#555356] font-medium">
                  ({current.label})
                </span>
              </div>
            </div>

            <LineReveal
              lines={["Planning a well program?"]}
              lineClassName="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08] text-[#1c1b1d]"
              delay={0.04}
            />
            <LineReveal
              lines={[
                "Share your well parameters, schedule, and service",
                "requirements with our engineering team.",
              ]}
              className="mt-4 space-y-1"
              lineClassName="text-base text-[#555356] leading-relaxed"
              delay={0.12}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#e5232a] px-7 py-4 text-sm font-medium text-white transition-all hover:bg-[#b3151b] active:scale-[0.98]"
            >
              <span>Contact us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-[#1c1b1d]/20 px-6 py-4 text-sm font-medium text-[#1c1b1d] transition-all hover:border-[#1c1b1d] active:scale-[0.98]"
            >
              Explore services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
