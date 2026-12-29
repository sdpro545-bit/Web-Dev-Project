"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { SITE } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BentoStats() {
  const { operatorsCount, yearsInOperation, locationsServed, testimonialText } =
    SITE.stats;

  return (
    <section className="mx-auto max-w-[1380px] px-5 pb-12 sm:px-8 lg:pb-16">
      <div className="grid gap-5 md:grid-cols-3">
        {/* Card 1: Photo card with floating white box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE }}
          whileHover={{ y: -4 }}
          className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[24px] bg-indigo-700 p-5 shadow-sm transition-shadow hover:shadow-xl"
        >
          <Image
            src="/images/about_lead.jpg"
            alt="Operations lead at an oilfield equipment yard"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/75 via-indigo-700/20 to-indigo-700/35" />

          <div className="relative z-10 flex items-center justify-end">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-900 shadow-sm transition-transform duration-300 group-hover:scale-110">
              <BarChart3 className="h-5 w-5" />
            </span>
          </div>

          <div className="relative z-10 rounded-[18px] bg-white p-5 shadow-md">
            {operatorsCount ? (
              <p className="font-display text-4xl font-bold tracking-tight text-indigo-900">
                {operatorsCount}
              </p>
            ) : (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-green-700">
                Safety, planning, delivery.
              </p>
            )}
            <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
              Working with operators and technology partners.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Soft grey commitment card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
          whileHover={{ y: -4 }}
          className="flex min-h-[340px] flex-col justify-between rounded-[24px] bg-[#F2F4F8] p-7 shadow-sm ring-1 ring-indigo-700/5 transition-shadow hover:shadow-lg"
        >
          <div>
            <p className="text-sm font-medium text-ink/70">
              Commitment to safe work
            </p>
            <motion.p
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.12 }}
              className="mt-3 font-display text-4xl font-bold tracking-tight text-indigo-900 sm:text-5xl"
            >
              Zero compromise
            </motion.p>
          </div>

          <div className="mt-8 border-t border-indigo-700/10 pt-5">
            {testimonialText ? (
              <p className="text-sm leading-relaxed text-ink/80">
                {testimonialText}
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-ink/75">
                Every wellsite mobilization starts with pre job inspections, trained field personnel and clear daily reporting.
              </p>
            )}
          </div>
        </motion.div>

        {/* Column 3: Bright green top card + dark indigo bottom card */}
        <div className="flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
            whileHover={{ y: -4 }}
            className="flex flex-1 flex-col justify-between rounded-[24px] bg-green-400 p-7 text-indigo-900 shadow-sm transition-shadow hover:shadow-lg"
          >
            <p className="text-sm font-medium text-indigo-900/80">
              Years in operation
            </p>
            <div className="mt-4">
              {yearsInOperation ? (
                <p className="font-display text-5xl font-bold tracking-tight text-indigo-900">
                  {yearsInOperation}
                </p>
              ) : (
                <motion.p
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
                  className="font-display text-3xl font-bold tracking-tight text-indigo-900"
                >
                  Field ready crews
                </motion.p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-indigo-900/85">
                Of hands on work in the energy sector.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            whileHover={{ y: -4 }}
            className="flex items-center justify-between rounded-[24px] bg-indigo-900 px-7 py-6 text-white shadow-sm transition-shadow hover:shadow-xl dark-grain"
          >
            <span className="text-sm font-medium text-indigo-100/80">
              Locations served
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.22 }}
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {locationsServed || "Worldwide"}
            </motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
