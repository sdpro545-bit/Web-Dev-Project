"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Understand",
    body: "We study the well, the program and your targets.",
  },
  {
    num: "02",
    title: "Plan",
    body: "Equipment, crew and safety steps are mapped before mobilization.",
  },
  {
    num: "03",
    title: "Deliver",
    body: "Field teams execute with live reporting and clear checkpoints.",
  },
  {
    num: "04",
    title: "Review",
    body: "We close each job with data, lessons and next steps.",
  },
];

export function Approach() {
  return (
    <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
          HOW WE WORK
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-indigo-900 sm:text-5xl">
          Disciplined execution from plan to handover
        </h2>
      </div>

      <div className="relative mt-14">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
          className="hidden h-0.5 w-full bg-green-500/40 lg:block"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative rounded-[24px] bg-white p-7 shadow-sm ring-1 ring-indigo-700/10 lg:mt-6"
            >
              <span className="hidden h-4 w-4 rounded-full border-4 border-mist bg-green-500 lg:absolute lg:-top-8 lg:left-7 lg:block" />
              <span className="font-mono text-xs font-medium tracking-[0.14em] text-green-700">
                STEP {step.num}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-indigo-900">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
