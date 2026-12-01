"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TextReveal } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    number: "01",
    title: "Understand",
    body: "We study the well, the program and your targets.",
  },
  {
    number: "02",
    title: "Plan",
    body: "Equipment, crew and safety steps are mapped before mobilization.",
  },
  {
    number: "03",
    title: "Deliver",
    body: "Field teams execute with live reporting and clear checkpoints.",
  },
  {
    number: "04",
    title: "Review",
    body: "We close each job with data, lessons and next steps.",
  },
];

export function Approach() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
            OUR APPROACH
          </p>
          <TextReveal delay={0.05}>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-indigo-900 sm:text-5xl">
              How we execute every well program
            </h2>
          </TextReveal>
        </div>

        <div className="relative mt-14">
          <motion.div
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, ease: EASE }}
            style={{ transformOrigin: "left" }}
            className="hidden h-0.5 bg-gradient-to-r from-green-500 via-green-400 to-indigo-700 lg:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.48, delay: index * 0.08, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group rounded-[24px] bg-mist p-6 ring-1 ring-indigo-700/10 transition-shadow hover:shadow-md"
              >
                <motion.span
                  initial={prefersReduced ? false : { scale: 0.75, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.1 + index * 0.08 }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-green-500 font-mono text-xs font-semibold tabular-nums text-white transition-transform duration-300 group-hover:scale-110"
                >
                  {step.number}
                </motion.span>
                <h3 className="mt-5 font-display text-xl font-bold text-indigo-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
