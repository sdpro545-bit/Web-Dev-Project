"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { Reveal, LineReveal } from "@/components/Reveal";

const pillars = ["Collaboration", "Inclusion", "Transparency"];

export function SafetyBand() {
  return (
    <section className="relative py-20 md:py-28 bg-[#1c1b1d] text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#e5232a]" />

      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-4">
              <ShieldCheck className="h-4 w-4" />
              <span>Health, Safety &amp; Environment</span>
            </div>

            <LineReveal
              lines={[
                "Safety is built into every procedure",
                "before tools leave the yard.",
              ]}
              lineClassName="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08]"
              delay={0.05}
            />

            <LineReveal
              lines={[
                "Every crew member holds stop-work authority on location.",
                "Pre-job briefings and pressure barrier checks protect",
                "people, wells, and surrounding communities.",
              ]}
              className="mt-5 max-w-xl space-y-1"
              lineClassName="text-base text-white/75 leading-relaxed"
              delay={0.18}
            />

            <div className="mt-7 flex flex-wrap gap-3">
              {pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/90"
                >
                  {pillar}
                </span>
              ))}
            </div>

            <div className="mt-9">
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 rounded-full bg-[#e5232a] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#b3151b]"
              >
                <span>Our safety approach</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/safety_band.webp"
                alt="MIP Engineering field crew conducting pre-job safety inspection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1d]/70 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
