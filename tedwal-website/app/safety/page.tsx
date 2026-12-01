import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Safety and Environment",
  description:
    "How Tedwal Global Resources Ltd protects people, assets and the environment through training, equipment inspection and open reporting.",
};

const SECTIONS = [
  {
    title: "Our commitments",
    body: "Every person on location holds the authority and duty to stop work if conditions change or a barrier looks compromised. No schedule pressure overrides crew safety.",
  },
  {
    title: "Training and drills",
    body: "Field teams complete regular well control awareness, lifting safety, manual handling and emergency response drills suited to their assigned roles.",
  },
  {
    title: "Equipment inspection",
    body: "Pressure control gear, treating iron, lifting slings and electronic logging tools undergo documented pre mobilization inspection before leaving the yard.",
  },
  {
    title: "Environmental care",
    body: "We manage containment, waste segregation and spill prevention on every wellsite to protect surrounding land, waterways and host communities.",
  },
  {
    title: "Reporting culture",
    body: "Near misses, unsafe conditions and lessons learned are logged openly so crews fix root causes before they turn into incidents.",
  },
];

export default function SafetyPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              SAFETY AND ENVIRONMENT
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-indigo-900 sm:text-6xl">
              Safety is how we start every job
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              Strong operations begin with strong habits. We train our teams, inspect our equipment and encourage everyone on site to stop work when something looks wrong.
            </p>
          </div>

          <div className="relative h-[340px] overflow-hidden rounded-[28px] bg-indigo-900 shadow-lg lg:col-span-6 lg:h-[420px]">
            <Image
              src="/images/safety_briefing.jpg"
              alt="Crew members in a safety briefing circle on site"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((sec, idx) => (
            <div
              key={sec.title}
              className="rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-indigo-700/10"
            >
              <span className="font-mono text-xs font-semibold text-green-700">
                0{idx + 1}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-indigo-900">
                {sec.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
