"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/site";
import { Reveal, LineReveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

export function BentoStats() {
  const hasQuote = Boolean(siteData.clientQuote.trim());
  const hasYears = Boolean(siteData.yearsInOperation.trim());
  const hasRegions = Boolean(siteData.regionsServed.trim());
  const hasOperators = Boolean(siteData.operatorsCount.trim());

  return (
    <section className="py-20 md:py-28 bg-[#fbf3e6] text-[#1c1b1d]">
      <div className="site-container">
        <div className="mb-12 max-w-2xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
              Field Readiness
            </p>
          </Reveal>
          <LineReveal
            lines={[
              "Structured execution across",
              "every phase of well delivery.",
            ]}
            lineClassName="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08]"
            delay={0.05}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Large Left */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 rounded-2xl bg-[#1c1b1d] text-white p-8 md:p-10 flex flex-col justify-between min-h-[260px]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a]">
              Core Standard
            </span>
            <div className="my-6">
              {hasQuote ? (
                <blockquote className="font-display text-2xl md:text-3xl font-medium leading-snug text-white">
                  &ldquo;{siteData.clientQuote}&rdquo;
                </blockquote>
              ) : (
                <p className="font-display text-3xl md:text-5xl font-medium tracking-tight text-white">
                  Plan. Protect. Deliver.
                </p>
              )}
            </div>
            <p className="text-sm text-white/70">
              {hasQuote && siteData.clientQuoteAuthor
                ? siteData.clientQuoteAuthor
                : "Every crew mobilizes from Port Harcourt with pre-job hazard checks, verified pressure control, and clear reporting."}
            </p>
          </motion.div>

          {/* Card 2: Top Right */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5 rounded-2xl bg-white border border-[#1c1b1d]/10 p-8 flex flex-col justify-between min-h-[260px]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#555356]">
              Service Portfolio
            </span>
            <div>
              <p className="font-condensed text-5xl md:text-6xl font-semibold text-[#e5232a] tracking-tight">
                <CountUp value={8} />
              </p>
              <p className="mt-2 font-display text-xl font-medium text-[#1c1b1d]">
                Integrated Wellbore Disciplines
              </p>
            </div>
            <p className="text-sm text-[#555356]">
              Drilling, completions, wireline, slickline, gyro surveys, coiled tubing, pumping, and production engineering.
            </p>
          </motion.div>

          {/* Card 3: Bottom Left */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="md:col-span-5 rounded-2xl bg-[#f6f4f1] border border-[#1c1b1d]/10 p-8 flex flex-col justify-between min-h-[220px]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#555356]">
              Locations Served
            </span>
            <div>
              <p className="font-display text-2xl md:text-3xl font-medium text-[#1c1b1d]">
                {hasRegions ? siteData.regionsServed : "Worldwide"}
              </p>
              <p className="mt-2 text-sm text-[#555356]">
                {hasYears
                  ? `${siteData.yearsInOperation} supporting onshore and offshore operations worldwide.`
                  : "Dedicated yard, workshop, and staging facilities supporting operators worldwide."}
              </p>
            </div>
          </motion.div>

          {/* Card 4: Bottom Right */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="md:col-span-7 rounded-2xl bg-[#fde8e9] border border-[#e5232a]/20 p-8 flex flex-col justify-between min-h-[220px]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b3151b]">
              Operational Discipline
            </span>
            <div className="my-4">
              <p className="font-display text-2xl md:text-3xl font-medium text-[#1c1b1d]">
                {hasOperators
                  ? `${siteData.operatorsCount} supported across active well programs`
                  : "Single point accountability from rig up to handover."}
              </p>
            </div>
            <p className="text-sm text-[#555356]">
              Equipment calibration, pressure testing, and daily wellsite logs are documented for full client visibility.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
