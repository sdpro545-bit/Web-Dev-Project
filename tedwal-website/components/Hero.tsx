"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FloatingCards } from "./FloatingCards";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[28px] bg-indigo-700 shadow-2xl shadow-indigo-900/15">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero_bg.jpg"
            alt="Calm dusk sky over a distant coastal drilling rig silhouette"
            fill
            priority
            className="cloud-drift object-cover object-bottom opacity-95"
            sizes="(max-width: 1400px) 100vw, 1380px"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/65 via-indigo-700/35 to-green-400/20" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white/25 via-green-100/10 to-transparent" />
        </div>

        <div className="relative z-10 px-5 pb-10 pt-24 text-center sm:px-10 sm:pt-28 lg:pb-12 lg:pt-32">
          <h1 className="mx-auto max-w-4xl font-display text-[40px] font-semibold leading-[1.12] tracking-[-0.025em] text-white sm:text-[58px] lg:text-[72px]">
            <span className="block overflow-hidden pb-2 -mb-2">
              <motion.span
                className="block"
                initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.04, ease: EASE }}
              >
                Powering global energy
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 -mb-2">
              <motion.span
                className="block font-medium text-indigo-100/90"
                initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              >
                with steady hands and sharp engineering
              </motion.span>
            </span>
          </h1>

          <div className="mx-auto mt-5 max-w-xl overflow-hidden pb-1">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
              className="text-sm leading-relaxed text-white/90 sm:text-base"
            >
              Tedwal Global Resources Ltd supports oil and gas operators with dependable field services, practical engineering and a safety first crew.
            </motion.p>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <motion.div whileTap={prefersReduced ? undefined : { scale: 0.96 }}>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-white/25 bg-indigo-900/35 px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md transition-colors hover:bg-indigo-900/55"
              >
                View Services
              </Link>
            </motion.div>

            <motion.div whileTap={prefersReduced ? undefined : { scale: 0.96 }}>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-green-400 py-2 pl-6 pr-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-900 shadow-lg shadow-indigo-900/20 transition-all hover:bg-white"
              >
                <span>Contact us</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-900 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          </motion.div>

          <FloatingCards />

          <div className="mt-6 overflow-hidden">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease: EASE }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/90"
            >
              Built for operators who value safety, uptime and clear reporting.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
