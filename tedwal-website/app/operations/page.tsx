import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Operations",
  description:
    "Inspect Tedwal Global Resources Ltd infrastructure, field equipment readiness, workshop standards and wellsite execution culture.",
};

const GALLERY = [
  {
    title: "Equipment Yard Readiness",
    detail: "Organized staging, tubular inspection and pre mobilization checks before dispatch.",
    image: "/images/about_lead.jpg",
    alt: "Operations lead inspecting equipment yard readiness",
  },
  {
    title: "Rig Floor Coordination",
    detail: "Field engineers reviewing well parameters and digital checklists beside the rig.",
    image: "/images/hero_engineer.jpg",
    alt: "Nigerian engineer reviewing tablet data beside a drilling rig",
  },
  {
    title: "Pre Shift Safety Circles",
    detail: "Every crew aligns on hazards, barriers and stop work authority before starting.",
    image: "/images/safety_briefing.jpg",
    alt: "Field crew gathered in an on site morning safety briefing",
  },
  {
    title: "Coastal and Onshore Reach",
    detail: "Prepared for onshore swamps, land locations and coastal operator support.",
    image: "/images/hero_bg.jpg",
    alt: "Dusk sky over a coastal drilling rig silhouette",
  },
];

export default function OperationsPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
            OPERATIONS AND INFRASTRUCTURE
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-indigo-900 sm:text-6xl">
            Prepared yards, inspected tools and steady field crews
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            Reliable wellsite delivery begins long before trucks or barges leave the base. We maintain clear inspection logs, calibrated instruments and trained personnel ready for mobilization.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {GALLERY.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-indigo-700/10"
            >
              <div className="relative h-72 w-full">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-7">
                <h2 className="font-display text-2xl font-bold text-indigo-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
