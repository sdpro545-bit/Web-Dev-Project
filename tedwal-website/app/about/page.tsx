import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { ParagraphReveal, Reveal, TextReveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `About | ${SITE.displayName}`,
  description:
    "Tedwal Global Resources Ltd is an energy services team built around dependable field work, safety culture and technical capability.",
};

const ABOUT_PARAGRAPHS = [
  "Tedwal Global Resources Ltd serves oil and gas operators who want an accountable partner. We combine field skill, careful planning and honest communication.",
  "We invest in our people through training, welfare and a strong safety culture, because good results depend on people who feel prepared and respected.",
  "Our aim is simple: help the energy sector grow with dependable capability, modern technology and responsible practice.",
];

const VALUES = [
  {
    name: "Safety",
    detail: "Every task starts with clear hazard checks and active stop work authority.",
  },
  {
    name: "Integrity",
    detail: "Honest reporting, verified measurements and accountable field execution.",
  },
  {
    name: "Excellence",
    detail: "Careful preparation and clean delivery on every wellsite mobilization.",
  },
  {
    name: "Collaboration",
    detail: "Working closely with operator engineers and partner crews as one team.",
  },
  {
    name: "Sustainability",
    detail: "Protecting local communities, waterways and land around every operation.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
                ABOUT TEDWAL
              </p>
            </Reveal>
            <TextReveal delay={0.05}>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-indigo-900 sm:text-6xl">
                An engineering team built around dependable field work
              </h1>
            </TextReveal>
            <ParagraphReveal
              lines={ABOUT_PARAGRAPHS}
              className="mt-7 space-y-5"
              lineClassName="text-base leading-relaxed text-ink/80 sm:text-lg"
              baseDelay={0.12}
              stagger={0.12}
            />
          </div>

          <Reveal delay={0.15} className="relative aspect-square overflow-hidden rounded-[28px] bg-indigo-900 shadow-lg lg:col-span-5">
            <Image
              src="/images/about_lead.jpg"
              alt="Operations lead standing in an oilfield equipment yard"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="h-full rounded-[28px] bg-indigo-900 p-8 text-white sm:p-10 dark-grain">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-green-400">
                OUR MISSION
              </p>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug">
                Deliver safe, reliable field services that keep energy operations running worldwide with clarity and care.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="h-full rounded-[28px] bg-green-100 p-8 text-indigo-900 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-green-700">
                OUR VISION
              </p>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug">
                Be the trusted partner operators call first for disciplined wellsite execution.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
            CORE VALUES
          </p>
        </Reveal>
        <TextReveal delay={0.05}>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
            Principles that guide every shift
          </h2>
        </TextReveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((val, idx) => (
            <Reveal key={val.name} delay={idx * 0.05}>
              <div className="h-full rounded-[24px] bg-white p-6 shadow-sm ring-1 ring-indigo-700/10">
                <h3 className="font-display text-lg font-bold text-indigo-900">
                  {val.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {val.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
