"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteData } from "@/data/site";
import { Reveal, LineReveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

export function Approach() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="py-20 md:py-28 bg-white text-[#1c1b1d]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                How We Work
              </p>
            </Reveal>
            <LineReveal
              lines={[
                "Four disciplined stages",
                "on every wellsite program.",
              ]}
              lineClassName="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08]"
              delay={0.05}
            />
            <LineReveal
              lines={[
                "We align engineering review, equipment preparation,",
                "field execution, and post-job reporting so operators",
                "get predictable well outcomes.",
              ]}
              className="mt-5 max-w-md space-y-1"
              lineClassName="text-base text-[#555356] leading-relaxed"
              delay={0.16}
            />
          </div>

          <div className="lg:col-span-7 relative pl-8 md:pl-12">
            {/* Static track line */}
            <div
              aria-hidden="true"
              className="absolute left-2 md:left-4 top-2 bottom-2 w-[2px] bg-[#1c1b1d]/10"
            />
            {/* Scroll-drawn red progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="absolute left-2 md:left-4 top-2 bottom-2 w-[2px] bg-[#e5232a]"
            />

            <div className="space-y-10">
              {siteData.approachSteps.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative rounded-2xl border border-[#1c1b1d]/10 bg-[#f6f4f1] p-7 md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] md:-left-[41px] top-8 h-4 w-4 rounded-full border-2 border-[#e5232a] bg-white"
                  />
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="font-condensed text-lg font-semibold tracking-wider text-[#e5232a]">
                      <CountUp value={idx + 1} padZero durationMs={650} />
                    </span>
                    <h3 className="font-display text-2xl font-medium text-[#1c1b1d]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-[#555356] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
