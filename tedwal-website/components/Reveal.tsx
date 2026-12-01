"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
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
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.48, delay, ease: EASE }}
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
    <div className="overflow-hidden pb-2 -mb-2">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.52, delay, ease: EASE }}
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
  stagger = 0.1,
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
        <div key={index} className="overflow-hidden pb-1.5 -mb-1.5">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.5,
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
