import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { PageReveal, Reveal, LineReveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

export const metadata: Metadata = {
  title: "Safety | MIP Engineering Limited",
  description:
    "Health, safety, and environmental standards at MIP Engineering Limited across pre-job briefings, equipment inspection, training, and reporting.",
};

const safetySections = [
  {
    title: "Our commitments",
    body: "Every person on location has the authority and responsibility to pause work if conditions change or hazards are identified. Safety planning begins during job engineering rather than at the rig floor.",
  },
  {
    title: "Training and drills",
    body: "Field personnel complete regular well control, pressure safety, and emergency response drills so crews act decisively under real operating conditions.",
  },
  {
    title: "Equipment inspection",
    body: "Blowout preventers, lubricators, wireline pressure control gear, and pumping manifolds undergo scheduled maintenance, nondestructive testing, and pressure verification before mobilization.",
  },
  {
    title: "Environmental care",
    body: "Containment trays, spill response kits, and responsible fluid handling procedures protect surrounding land and waterways across Niger Delta operations.",
  },
  {
    title: "Reporting culture",
    body: "Near-miss observations, tool-box talks, and post-job lessons are logged openly so teams continuously strengthen operational reliability.",
  },
];

export default function SafetyPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-28 md:pt-36 bg-[#fbf3e6] text-[#1c1b1d]">
        <section className="pb-16 md:pb-24">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                  <ShieldCheck className="h-4 w-4" />
                  <span>HSE Standards</span>
                </div>
                <LineReveal
                  lines={[
                    "Zero compromise on people,",
                    "pressure control, and environment.",
                  ]}
                  lineClassName="font-display text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
                  delay={0.05}
                />
                <LineReveal
                  lines={[
                    "Safety at MIP Engineering Limited is practical and verifiable.",
                    "We prepare procedures, inspect barriers, and authorize every crew member before work starts.",
                  ]}
                  className="mt-6 space-y-2"
                  lineClassName="text-base md:text-lg text-[#555356] leading-relaxed"
                  delay={0.18}
                />
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#1c1b1d]/10">
                  <Image
                    src="/images/safety_band.webp"
                    alt="MIP Engineering safety inspection and crew briefing"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white border-y border-[#1c1b1d]/10">
          <div className="site-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safetySections.map((section, idx) => (
              <Reveal
                key={section.title}
                delay={idx * 0.05}
                className="rounded-2xl bg-[#f6f4f1] border border-[#1c1b1d]/10 p-7"
              >
                <span className="font-condensed text-lg font-semibold text-[#e5232a]">
                  <CountUp value={idx + 1} padZero durationMs={650} />
                </span>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#1c1b1d]">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm md:text-base text-[#555356] leading-relaxed">
                  {section.body}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
