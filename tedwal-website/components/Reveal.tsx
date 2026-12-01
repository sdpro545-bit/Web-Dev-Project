"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.58, delay, ease: EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ParagraphReveal({
  lines,
  className = "",
  lineClassName = "",
  baseDelay = 0,
  stagger = 0.12,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  baseDelay?: number;
  stagger?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={className}>
      {lines.map((line, index) => (
        <div key={index} className="overflow-hidden">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.55,
              delay: baseDelay + index * stagger,
              ease: EASE,
            }}
            className={lineClassName}
          >
            {line}
          </motion.p>
        </div>
      ))}
    </div>
  );
}
