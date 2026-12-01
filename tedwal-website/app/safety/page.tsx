import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { ParagraphReveal, Reveal, TextReveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Safety and Environment | ${SITE.displayName}`,
  description:
    "Learn how Tedwal Global Resources Ltd approaches safety commitments, crew drills, equipment inspection, environmental care and reporting.",
};

const SECTIONS = [
  {
    title: "Our commitments",
    body: "Every person on location holds clear stop work authority. No schedule target overrides safe barrier control, crew rest or verified equipment condition.",
  },
  {
    title: "Training and drills",
    body: "Crews complete regular well control drills, emergency muster exercises and task specific briefings before stepping onto active rig or wellhead floors.",
  },
  {
    title: "Equipment inspection",
    body: "All lifting gear, pressure control iron and logging tools undergo documented pre mobilization function tests and scheduled preventive maintenance.",
  },
  {
    title: "Environmental care",
    body: "We use secondary containment, spill kits and disciplined waste segregation to protect waterways, soil and surrounding communities at every site.",
  },
  {
    title: "Reporting culture",
    body: "Near misses, unsafe conditions and operational lessons are logged openly so crews learn early and prevent repeat incidents across locations.",
  },
];

export default function SafetyPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
                SAFETY AND ENVIRONMENT
              </p>
            </Reveal>
            <TextReveal delay={0.05}>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-indigo-900 sm:text-6xl">
                Safety is how we start every job
              </h1>
            </TextReveal>
            <ParagraphReveal
              lines={[
                "Strong operations begin with strong habits.",
                "We train our teams, inspect our equipment and encourage everyone on site to stop work when something looks wrong.",
              ]}
              className="mt-5 space-y-1.5"
              lineClassName="text-base leading-relaxed text-ink/80 sm:text-lg"
              baseDelay={0.12}
              stagger={0.1}
            />
          </div>

          <Reveal delay={0.15} className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-indigo-900 shadow-lg lg:col-span-6">
            <Image
              src="/images/safety_briefing.jpg"
              alt="Field crew gathered for an on site morning safety briefing"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <div className="h-full rounded-[28px] bg-white p-7 shadow-sm ring-1 ring-indigo-700/10">
                <h2 className="font-display text-xl font-bold text-indigo-900">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {item.body}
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
