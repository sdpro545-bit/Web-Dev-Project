"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Settings } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutStatement() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1160px] px-5 pt-10 pb-8 text-center sm:px-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-12">
      <div className="overflow-hidden">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700"
        >
          ABOUT TEDWAL
        </motion.p>
      </div>

      <h2 className="mt-4 font-display text-[30px] font-semibold leading-[1.22] tracking-[-0.02em] text-indigo-900 sm:text-[44px] lg:text-[52px]">
        <span className="block overflow-hidden pb-2 -mb-2">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
          >
            Tedwal is a global energy services partner
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
          >
            focused on building safer{" "}
            <span className="inline-flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 align-baseline sm:h-11 sm:w-11">
              <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>{" "}
            and more dependable{" "}
            <span className="inline-flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-green-100 text-green-700 align-baseline sm:h-11 sm:w-11">
              <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.23, ease: EASE }}
          >
            field operations{" "}
            <span className="inline-flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-indigo-900 text-white align-baseline sm:h-11 sm:w-11">
              <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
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
