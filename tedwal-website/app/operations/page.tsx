import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { ParagraphReveal, Reveal, TextReveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Operations | ${SITE.displayName}`,
  description:
    "Inspect Tedwal field infrastructure, workshop preparation, wellsite control units and mobilization readiness worldwide.",
};

const GALLERY = [
  {
    title: "Equipment Yard and Staging",
    caption: "Pre job inspection, pressure testing and load out verification before dispatch.",
    image: "/images/about_lead.jpg",
    alt: "Operations lead inspecting an oilfield equipment yard",
  },
  {
    title: "Rig Floor Coordination",
    caption: "Field engineers reviewing well parameters and daily logs beside the rig base.",
    image: "/images/hero_engineer.jpg",
    alt: "Engineer reviewing digital well logs on a tablet beside a drilling rig",
  },
  {
    title: "Morning Safety Briefings",
    caption: "Toolbox talks, hazard identification and crew alignment prior to every shift.",
    image: "/images/safety_briefing.jpg",
    alt: "Crew members participating in an on site morning safety briefing",
  },
  {
    title: "Coastal and Offshore Logistics",
    caption: "Planned mobilization for onshore, swamp and offshore well locations worldwide.",
    image: "/images/hero_bg.jpg",
    alt: "Dusk sky over a coastal drilling rig silhouette",
  },
];

export default function OperationsPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-3xl">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              OPERATIONS
            </p>
          </Reveal>
          <TextReveal delay={0.05}>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-indigo-900 sm:text-6xl">
              Prepared equipment and disciplined field execution
            </h1>
          </TextReveal>
          <ParagraphReveal
            lines={[
              "Reliable wellsite delivery starts long before mobilization.",
              "Every unit, tool string and safety barrier is verified in our staging yard prior to deployment.",
            ]}
            className="mt-5 space-y-1.5"
            lineClassName="text-base leading-relaxed text-ink/80 sm:text-lg"
            baseDelay={0.12}
            stagger={0.1}
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {GALLERY.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <div className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-indigo-700/10">
                <div className="relative aspect-[16/10] bg-indigo-900">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-7">
                  <h2 className="font-display text-xl font-bold text-indigo-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {item.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
