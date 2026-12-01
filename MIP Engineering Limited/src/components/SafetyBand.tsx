"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  Gauge,
  AlertOctagon,
  Wrench,
  Droplets,
} from "lucide-react";
import { Reveal, LineReveal } from "@/components/Reveal";

const pillars = ["Collaboration", "Inclusion", "Transparency"];

const hseSystems = [
  {
    code: "01",
    title: "Pressure Barrier Verification",
    detail:
      "Lubricators, blowout preventers, and pumping manifolds are pressure tested before rig up.",
    Icon: Gauge,
  },
  {
    code: "02",
    title: "Stop Work Authority",
    detail:
      "Every crew member on location is authorized to pause operations if conditions change.",
    Icon: AlertOctagon,
  },
  {
    code: "03",
    title: "NDT & Tool Recertification",
    detail:
      "Wireline, slickline, and coiled tubing assemblies undergo scheduled workshop inspection.",
    Icon: Wrench,
  },
  {
    code: "04",
    title: "Spill & Environmental Care",
    detail:
      "Containment trays and response kits protect surrounding land and waterways on site.",
    Icon: Droplets,
  },
];

export function SafetyBand() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % hseSystems.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const current = hseSystems[activeIndex];
  const CurrentIcon = current.Icon;

  return (
    <section className="relative py-20 md:py-28 bg-[#1c1b1d] text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#e5232a]" />

      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-4">
              <ShieldCheck className="h-4 w-4" />
              <span>Health, Safety &amp; Environment</span>
            </div>

            <LineReveal
              lines={[
                "Safety is built into every procedure",
                "before tools leave the yard.",
              ]}
              lineClassName="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08] text-white"
              delay={0.04}
            />

            <LineReveal
              lines={[
                "Every crew member holds stop-work authority on location.",
                "Pre-job briefings and pressure barrier checks protect",
                "people, wells, and surrounding communities.",
              ]}
              className="mt-5 max-w-xl space-y-1"
              lineClassName="text-base text-white/80 leading-relaxed"
              delay={0.12}
            />

            {/* Auto-switching HSE Infrastructure Card */}
            <div className="mt-7 rounded-2xl bg-white/[0.05] border border-white/10 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-condensed font-semibold uppercase tracking-[0.18em] text-[#e5232a]">
                  HSE Field Infrastructure
                </span>
                <div className="flex items-center gap-1.5">
                  {hseSystems.map((item, idx) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show ${item.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-6 bg-[#e5232a]"
                          : "w-2 bg-white/25 hover:bg-white/45"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.code}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#e5232a]/15 border border-[#e5232a]/35 text-[#e5232a] flex items-center justify-center shrink-0">
                    <CurrentIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-condensed text-xs font-bold text-[#e5232a]">
                        {current.code}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-medium text-white">
                        {current.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-white/75 leading-relaxed">
                      {current.detail}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/90"
                >
                  {pillar}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 rounded-full bg-[#e5232a] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#b3151b] active:scale-[0.98]"
              >
                <span>Our safety approach</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/safety_band.webp"
                alt="MIP Engineering field crew conducting pre-job safety inspection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1d]/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
