"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Settings } from "lucide-react";

export function AboutStatement() {
  return (
    <section className="mx-auto max-w-[1160px] px-5 pt-20 pb-12 text-center sm:px-8 lg:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
          ABOUT TEDWAL
        </p>

        <h2 className="mt-5 font-display text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-indigo-900 sm:text-[46px] lg:text-[56px]">
          Tedwal is a Nigerian energy services partner focused on building safer{" "}
          <span className="inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 align-baseline sm:h-12 sm:w-12">
            <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>{" "}
          and more dependable{" "}
          <span className="inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-green-100 text-green-700 align-baseline sm:h-12 sm:w-12">
            <Settings className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>{" "}
          field operations{" "}
          <span className="inline-flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-indigo-900 text-white align-baseline sm:h-12 sm:w-12">
            <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>{" "}
          <span className="text-indigo-700/65">
            for the operators who rely on us.
          </span>
        </h2>
      </motion.div>
    </section>
  );
}
