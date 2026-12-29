"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Masked upward text reveal.
 * Observes the static OUTER wrapper so transformed inner text never misses IntersectionObserver.
 */
export function TextReveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const visible = immediate || inView;

  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={visible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.62, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth section reveal transition triggered as the user scrolls down.
 * Uses a static wrapper ref so transforms never suppress intersection detection.
 */
export function SectionReveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration: 0.6, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle spring-staggered card wrapper.
 */
export function CardReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={
          inView
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 18, scale: 0.985 }
        }
        transition={{ duration: 0.5, delay, ease: EASE }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth number count-up micro-animation triggered when scrolled into view.
 */
export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 1100,
  pad = 0,
  formatComma = false,
  className = "",
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  pad?: number;
  formatComma?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? end : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setVal(end);
      return;
    }
    let start: number | null = null;
    let rafId = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * end));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, end, duration, prefersReduced]);

  const rawText =
    pad > 0
      ? String(val).padStart(pad, "0")
      : formatComma
      ? val.toLocaleString("en-NG")
      : String(val);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {rawText}
      {suffix}
    </span>
  );
}
