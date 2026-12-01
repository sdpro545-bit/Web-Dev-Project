"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, FileText, BarChart3 } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const typingPhrases = [
  "Safer field execution from mobilization to handover.",
  "Verified well planning and calibrated pressure control.",
  "Clear daily reporting that operators can check worldwide.",
];

export default function AboutStatement() {
  const prefersReduced = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(prefersReduced ? typingPhrases[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const current = typingPhrases[phraseIdx];

    let timeout = 0;
    if (!deleting && charCount < current.length) {
      timeout = window.setTimeout(() => setCharCount((c) => c + 1), 36);
    } else if (!deleting && charCount === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && charCount > 0) {
      timeout = window.setTimeout(() => setCharCount((c) => c-1), 20);
    } else if (deleting && charCount === 0) {
      setDeleting(false);
      setPhraseIdx((idx) => (idx + 1) % typingPhrases.length);
    }

    return () => window.clearTimeout(timeout);
  }, [charCount, deleting, phraseIdx, prefersReduced]);

  const typedText = prefersReduced
    ? typingPhrases[0]
    : typingPhrases[phraseIdx].slice(0, charCount);

  return (
    <section className="py-20 sm:py-28 lg:py-36 bg-[#F6F4F1]">
      <div className="site-container">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="inline-block font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#C41C22] mb-4">
              Built for Energy Operations
            </span>
          </Reveal>

          {/* Continuous typing animation below Built for Energy Operations */}
          <div className="min-h-[32px] mb-5 flex items-center justify-center">
            <p
              aria-live="polite"
              className="font-sans text-sm sm:text-base font-medium text-[#555356] tracking-tight"
            >
              <span>{typedText}</span>
              {!prefersReduced && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1.05em] bg-[#E5232A] align-middle ml-1 animate-pulse"
                />
              )}
            </p>
          </div>

          <Reveal delay={0.1}>
            <h2 className="font-display font-medium tracking-[-0.03em] text-[28px] sm:text-[42px] lg:text-[54px] leading-[1.15] text-[#1C1B1D]">
              MIP is a Port Harcourt engineering company focused on safer{" "}
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FDE8E9] text-[#C41C22] align-middle mx-1">
                <ShieldCheck size={20} strokeWidth={1.75} />
              </span>{" "}
              field work, clearer planning{" "}
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-[#1C1B1D]/10 text-[#1C1B1D] align-middle mx-1 shadow-xs">
                <FileText size={20} strokeWidth={1.75} />
              </span>{" "}
              and results{" "}
              <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#1C1B1D] text-white align-middle mx-1">
                <BarChart3 size={20} strokeWidth={1.75} />
              </span>{" "}
              that operators can check.
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
