"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const Logo3DCard = dynamic(() => import("./Logo3DCard"), {
  ssr: false,
  loading: () => (
    <div className="w-[200px] sm:w-[270px] rounded-[24px] p-2.5 bg-white/55 backdrop-blur-2xl border border-white/75 shadow-[0_12px_40px_rgba(28,27,29,0.12)]">
      <div className="w-full aspect-[16/10] rounded-[16px] bg-[#FBF3E6] flex items-center justify-center">
        <img src="/brand/mip_logo.svg" alt="" className="h-16 w-auto object-contain" />
      </div>
      <div className="pt-2.5 px-1 text-xs font-medium text-[#1C1B1D]">How we work</div>
    </div>
  ),
});

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (window.innerWidth < 768 || !bgRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      bgRef.current.style.transform = `scale(1.04) translate3d(${-nx}px, ${-ny}px, 0)`;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <>
      <section className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[88px] pb-8 sm:pb-12 bg-[#FBF3E6]">
        {/* Full-Bleed Cinematic Photography Layer with subtle pointer parallax */}
        <div
          ref={bgRef}
          className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{ transform: "scale(1.04)" }}
        >
          <img
            src="/images/hero_bg.webp"
            alt="Misty Niger Delta river valley at sunrise with steel arch pipeline bridge and two field personnel"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle overall darkening veil for crisp contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1C1B1D]/25"
          />
          {/* Warm cream top sky blend for crisp two-tone headline legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FBF3E6]/96 via-[#FBF3E6]/45 to-transparent"
          />
          {/* Strong lower-left shadow veil for bottom-left copy legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#1C1B1D]/85 via-[#1C1B1D]/35 to-transparent"
          />
        </div>

        {/* 3% Subtle Film Grain */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain z-10" />

        {/* Upper Center: Giant Two-Tone Headline + Short Subline */}
        <div className="relative z-20 site-container w-full text-center pt-6 sm:pt-10 lg:pt-12">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold tracking-[-0.03em] leading-[1.02] text-[44px] sm:text-[68px] lg:text-[96px] xl:text-[108px] max-w-5xl mx-auto"
          >
            <span className="block text-[#1C1B1D]">Engineering the link between</span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#555356]"
            >
              the well and the result
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-6 inline-block rounded-full bg-[#FBF3E6]/90 backdrop-blur-md border border-[#1C1B1D]/10 px-5 py-2.5 text-sm sm:text-base lg:text-lg text-[#1C1B1D] max-w-2xl mx-auto font-medium leading-relaxed shadow-sm"
          >
            Practical engineering and dependable field teams for oil and gas operators worldwide.
          </motion.p>
        </div>

        {/* Bottom Row: Bottom-Left Block + Bottom-Right 3D Logo Card */}
        <div className="relative z-20 site-container w-full mt-auto pt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          {/* Bottom Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm text-white"
          >
            <div className="inline-flex items-center gap-2 text-xs font-condensed font-bold uppercase tracking-[0.16em] text-white/95 mb-2.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#E5232A]" />
              <span>MIP Field Services</span>
            </div>

            <p className="text-sm text-white/90 leading-relaxed mb-5">
              MIP Engineering Limited plans, equips and runs field work from Port Harcourt, with safety checked at every step.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-white hover:bg-[#E5232A] hover:text-white text-[#1C1B1D] font-semibold text-sm shadow-md transition-all duration-200 active:scale-[0.98]"
              >
                Contact us
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/40 text-white font-semibold text-sm transition-all duration-200 active:scale-[0.98]"
              >
                Our Services
              </Link>
            </div>
          </motion.div>

          {/* Bottom Right: 3D Extruded MIP Logo Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="self-start sm:self-end"
          >
            <Logo3DCard onOpenModal={() => setModalOpen(true)} />
          </motion.div>
        </div>
      </section>

      {/* About / How We Work Overview Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="How MIP Engineering Limited works"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-[100] bg-[#1C1B1D]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-[28px] bg-[#F6F4F1] p-7 sm:p-10 shadow-2xl border border-white/80"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close overview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#1C1B1D]/10 hover:bg-[#1C1B1D]/20 text-[#1C1B1D] flex items-center justify-center transition-colors"
            >
              <X size={18} strokeWidth={1.75} />
            </button>

            <img src="/brand/mip_logo.svg" alt="MIP Engineering Limited" className="h-12 w-auto mb-5" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1B1D] tracking-tight mb-3">
              How we work in the field
            </h2>
            <p className="text-sm sm:text-base text-[#555356] leading-relaxed mb-6">
              MIP Engineering Limited plans, equips and runs field work from Port Harcourt, with safety checked at every step.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#E5232A] hover:bg-[#B3151B] text-white text-sm font-semibold transition-colors"
              >
                About MIP Engineering
              </Link>
              <Link
                href="/contact"
                onClick={() => setModalOpen(false)}
                className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#1C1B1D] text-white text-sm font-semibold transition-colors"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
