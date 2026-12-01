"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, Settings } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

function WaveWord({
  children,
  index,
  className = "",
}: {
  children: ReactNode;
  index: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.span
      className={`inline-block ${className}`}
      animate={
        prefersReduced
          ? undefined
          : {
              y: [-4, 4],
              opacity: [0.84, 1],
            }
      }
      transition={
        prefersReduced
          ? undefined
          : {
              duration: 1.6,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: index * 0.09,
            }
      }
    >
      {children}
    </motion.span>
  );
}

function WaveLine({
  words,
  startIndex,
  className = "",
}: {
  words: string[];
  startIndex: number;
  className?: string;
}) {
  return (
    <>
      {words.map((word, i) => (
        <span key={`${startIndex}-${i}`}>
          <WaveWord index={startIndex + i} className={className}>
            {word}
          </WaveWord>{" "}
        </span>
      ))}
    </>
  );
}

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

      <motion.h2
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mt-4 font-display text-[30px] font-semibold leading-[1.28] tracking-[-0.02em] text-indigo-900 sm:text-[44px] lg:text-[52px]"
      >
        <span className="block py-1">
          <WaveLine
            words={["Tedwal", "is", "a", "global", "energy", "services", "partner"]}
            startIndex={0}
          />
        </span>
        <span className="block py-1">
          <WaveLine
            words={["focused", "on", "building", "safer"]}
            startIndex={7}
          />
          <WaveWord index={11}>
            <span className="inline-flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 align-baseline sm:h-11 sm:w-11">
              <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          </WaveWord>{" "}
          <WaveLine words={["and", "more", "dependable"]} startIndex={12} />
          <WaveWord index={15}>
            <span className="inline-flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-green-100 text-green-700 align-baseline sm:h-11 sm:w-11">
              <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          </WaveWord>
        </span>
        <span className="block py-1">
          <WaveLine words={["field", "operations"]} startIndex={16} />
          <WaveWord index={18}>
            <span className="inline-flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-indigo-900 text-white align-baseline sm:h-11 sm:w-11">
              <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          </WaveWord>{" "}
          <WaveLine
            words={["for", "the", "operators", "who", "rely", "on", "us."]}
            startIndex={19}
            className="text-indigo-700/65"
          />
        </span>
      </motion.h2>
    </section>
  );
}
