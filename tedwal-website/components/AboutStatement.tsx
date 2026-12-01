"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Settings } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutStatement() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1160px] px-5 pt-20 pb-12 text-center sm:px-8 lg:pt-28">
      <div className="overflow-hidden">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700"
        >
          ABOUT TEDWAL
        </motion.p>
      </div>

      <h2 className="mt-5 font-display text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-indigo-900 sm:text-[46px] lg:text-[56px]">
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
          >
            Tedwal is a global energy services partner
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
          >
            focused on building safer{" "}
            <span className="inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 align-baseline sm:h-12 sm:w-12">
              <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>{" "}
            and more dependable{" "}
            <span className="inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-green-100 text-green-700 align-baseline sm:h-12 sm:w-12">
              <Settings className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
          >
            field operations{" "}
            <span className="inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-indigo-900 text-white align-baseline sm:h-12 sm:w-12">
              <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>{" "}
            <span className="text-indigo-700/65">
              for the operators who rely on us.
            </span>
          </motion.span>
        </span>
      </h2>
    </section>
  );
}
