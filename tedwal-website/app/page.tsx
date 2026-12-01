import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { AboutStatement } from "@/components/AboutStatement";
import { BentoStats } from "@/components/BentoStats";
import { ServiceCard } from "@/components/ServiceCard";
import { Approach } from "@/components/Approach";
import { SafetyBand } from "@/components/SafetyBand";
import { CtaBand } from "@/components/CtaBand";
import { Reveal, TextReveal } from "@/components/Reveal";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Home | ${SITE.displayName}`,
  description:
    "Tedwal Global Resources Ltd supports oil and gas operators in Nigeria with dependable field services, practical engineering and safety first crews.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="mt-5 sm:mt-6">
        <Marquee />
      </div>

      <AboutStatement />

      <BentoStats />

      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              FIELD SERVICES
            </p>
          </Reveal>
          <TextReveal delay={0.05}>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-indigo-900 sm:text-5xl">
              What we do in the field
            </h2>
          </TextReveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
              One partner for the services that take a well from first plan to steady production.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <Approach />

      <SafetyBand />

      <CtaBand />
    </>
  );
}
