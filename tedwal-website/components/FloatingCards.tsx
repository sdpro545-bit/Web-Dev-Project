"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, UploadCloud } from "lucide-react";

const ROTATIONS = [26, 17, 8, 0, -8, -17, -26];
const Y_OFFSETS = [-14, -4, 4, 10, 4, -4, -14];
const FLOAT_DELTA = -6;

export function FloatingCards() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mt-10 lg:mt-12">
      <div
        className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto overflow-y-hidden px-2 pt-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-7 lg:items-center lg:gap-2.5 lg:overflow-visible lg:px-4 lg:py-0"
        style={{ perspective: "1100px" }}
      >
        {/* Card 1: Well log card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[0] : [Y_OFFSETS[0], Y_OFFSETS[0] + FLOAT_DELTA, Y_OFFSETS[0]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.1 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[0], transformStyle: "preserve-3d" }}
          className="h-[205px] w-[190px] shrink-0 snap-center rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 lg:w-auto"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-indigo-700/70">
            Well Log
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-indigo-900">
            Depth and signal quality
          </p>
          <svg viewBox="0 0 160 95" className="mt-3 h-24 w-full">
            <path
              d="M4 72 C24 68, 36 42, 54 48 C72 54, 88 26, 108 32 C128 38, 140 16, 156 12"
              fill="none"
              stroke="#31378F"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M4 82 C30 78, 48 60, 74 62 C98 64, 122 44, 156 38"
              fill="none"
              stroke="#17A058"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>
        </motion.div>

        {/* Card 2: Service list card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[1] : [Y_OFFSETS[1], Y_OFFSETS[1] + FLOAT_DELTA, Y_OFFSETS[1]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.18 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[1], transformStyle: "preserve-3d" }}
          className="h-[205px] w-[190px] shrink-0 snap-center rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 lg:w-auto"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-indigo-700/70">
            Active Lines
          </p>
          <div className="mt-3.5 space-y-2.5">
            {["Wireline", "Slickline", "Gyro"].map((name) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-xl bg-mist px-3 py-2"
              >
                <span className="text-xs font-semibold text-indigo-900">{name}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Card 3: Photo card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[2] : [Y_OFFSETS[2], Y_OFFSETS[2] + FLOAT_DELTA, Y_OFFSETS[2]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.26 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 6.1, repeat: Infinity, ease: "easeInOut", delay: 1.0 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[2], transformStyle: "preserve-3d" }}
          className="relative h-[205px] w-[190px] shrink-0 snap-center overflow-hidden rounded-[18px] bg-indigo-900 shadow-xl shadow-indigo-900/25 lg:w-auto"
        >
          <Image
            src="/images/hero_engineer.jpg"
            alt="Nigerian engineer reviewing field data on a tablet beside a drilling rig"
            fill
            className="object-cover"
            sizes="220px"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-900/90 via-indigo-900/40 to-transparent p-3 text-left">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-green-400">
              Field Crew
            </span>
          </div>
        </motion.div>

        {/* Card 4: Chart card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[3] : [Y_OFFSETS[3], Y_OFFSETS[3] + FLOAT_DELTA, Y_OFFSETS[3]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.34 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[3], transformStyle: "preserve-3d" }}
          className="h-[205px] w-[190px] shrink-0 snap-center rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 lg:w-auto"
        >
          <p className="font-display text-sm font-semibold text-indigo-900">
            Operational uptime
          </p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-indigo-700/60">
            Sample data
          </p>
          <svg viewBox="0 0 160 95" className="mt-3 h-24 w-full">
            <defs>
              <linearGradient id="uptimeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#17A058" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#17A058" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M4 78 L36 68 L68 58 L100 40 L132 28 L156 14 L156 90 L4 90 Z"
              fill="url(#uptimeFill)"
            />
            <path
              d="M4 78 L36 68 L68 58 L100 40 L132 28 L156 14"
              fill="none"
              stroke="#17A058"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Card 5: Dark indigo card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[4] : [Y_OFFSETS[4], Y_OFFSETS[4] + FLOAT_DELTA, Y_OFFSETS[4]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.42 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 6.0, repeat: Infinity, ease: "easeInOut", delay: 1.8 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[4], transformStyle: "preserve-3d" }}
          className="flex h-[205px] w-[190px] shrink-0 snap-center flex-col justify-between rounded-[18px] bg-indigo-900 p-4 text-left text-white ring-1 ring-white/15 shadow-xl shadow-indigo-900/30 lg:w-auto"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-400" />
          <p className="font-display text-sm font-semibold leading-snug text-white">
            Field experience combined with engineering discipline and clear data.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-indigo-100/70">
            Tedwal Standard
          </span>
        </motion.div>

        {/* Card 6: Green tinted job planning card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[5] : [Y_OFFSETS[5], Y_OFFSETS[5] + FLOAT_DELTA, Y_OFFSETS[5]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.5 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 5.7, repeat: Infinity, ease: "easeInOut", delay: 2.2 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[5], transformStyle: "preserve-3d" }}
          className="flex h-[205px] w-[190px] shrink-0 snap-center flex-col items-center justify-center rounded-[18px] bg-green-100 p-4 text-center shadow-xl shadow-indigo-900/20 lg:w-auto"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-sm">
            <UploadCloud className="h-5 w-5" />
          </div>
          <p className="mt-3 font-display text-sm font-bold text-indigo-900">
            Job planning
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-indigo-900/80">
            Share your well program and receive a plan.
          </p>
        </motion.div>

        {/* Card 7: HSE first stat card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{
            opacity: 1,
            y: prefersReduced ? Y_OFFSETS[6] : [Y_OFFSETS[6], Y_OFFSETS[6] + FLOAT_DELTA, Y_OFFSETS[6]],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.58 },
            y: prefersReduced
              ? { duration: 0 }
              : { duration: 5.9, repeat: Infinity, ease: "easeInOut", delay: 2.6 },
          }}
          style={{ rotateY: prefersReduced ? 0 : ROTATIONS[6], transformStyle: "preserve-3d" }}
          className="flex h-[205px] w-[190px] shrink-0 snap-center flex-col justify-between rounded-[18px] bg-white p-4 text-left shadow-xl shadow-indigo-900/20 lg:w-auto"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-indigo-900">
              HSE first
            </p>
            <p className="mt-1 text-xs leading-relaxed text-indigo-900/75">
              Pre job checks and stop work authority on every site.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
