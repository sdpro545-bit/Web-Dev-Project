"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Scan } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const DEMO_PROFILES = [
  {
    brId: "BR-A91X72",
    name: "Ada Okafor",
    role: "Interior Architect & Studio Director",
    image: "/samples/sample_portrait.png",
  },
  {
    brId: "BR-T48N21",
    name: "Chukwuma Davis",
    role: "Cloud Systems Architect",
    image: "/samples/sample_tech.png",
  },
];

export function HeroScanDemo() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"scanning" | "resolved">("resolved");

  useEffect(() => {
    const t = setInterval(() => {
      setPhase("scanning");
      setTimeout(() => {
        setIdx((prev) => (prev + 1) % DEMO_PROFILES.length);
        setPhase("resolved");
      }, 900);
    }, 4400);
    return () => clearInterval(t);
  }, []);

  const current = DEMO_PROFILES[idx];

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-3xl border border-white/15 bg-navy-900 lg:min-h-[540px]">
      <img
        src={current.image}
        alt={`Portrait of ${current.name}`}
        className="h-full w-full object-cover object-top transition-opacity duration-500"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent"
      />

      <div
        aria-hidden="true"
        className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-blue-300 shadow-[0_0_24px_6px_rgba(47,123,255,0.75)]"
      />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-navy-950/75 px-3 py-1.5 text-xs font-medium text-blue-50 backdrop-blur-md">
          <Scan size={14} weight="regular" className="text-blue-300" />
          {phase === "scanning" ? "Checking photo..." : `Found · ${current.brId}`}
        </span>
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy-950">
          Sample
        </span>
      </div>

      <motion.div
        key={current.brId}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-4 left-4 right-4 rounded-2xl border border-navy-950/10 bg-white/95 p-4 text-ink shadow-2xl backdrop-blur-md"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs font-bold tracking-wider text-blue-600">
              {current.brId}
            </p>
            <h2 className="mt-0.5 truncate font-display text-lg font-bold text-navy-950">
              {current.name}
            </h2>
            <p className="truncate text-xs text-ink-muted">{current.role}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-verified/10 px-2.5 py-1 text-[11px] font-semibold text-verified">
            <CheckCircle size={13} weight="fill" />
            Sample
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-navy-950/10 pt-3 text-xs">
          <span className="text-ink-muted">Photo match confirmed</span>
          <Link
            href={`/p/${current.brId}`}
            className="inline-flex min-h-[32px] items-center gap-1 font-semibold text-blue-600 hover:text-navy-950"
          >
            <span>View Profile</span>
            <ArrowRight size={13} weight="regular" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
