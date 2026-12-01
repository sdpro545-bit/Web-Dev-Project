import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { PageReveal, Reveal, LineReveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Operations | MIP Engineering Limited",
  description:
    "Explore MIP Engineering Limited field operations, equipment readiness, workshop testing, and Niger Delta wellsite mobilization.",
};

const operationGallery = [
  {
    src: "/images/operations_1.webp",
    title: "Drilling & Rig Support",
    caption: "Coordinated wellsite engineering and directional support.",
  },
  {
    src: "/images/operations_2.webp",
    title: "Wireline & Logging Units",
    caption: "Real-time cased and open-hole data acquisition.",
  },
  {
    src: "/images/operations_3.webp",
    title: "Well Construction",
    caption: "Completion assemblies tested prior to deployment.",
  },
  {
    src: "/images/operations_4.webp",
    title: "Slickline Intervention",
    caption: "Mechanical wellbore access and flow control.",
  },
  {
    src: "/images/operations_5.webp",
    title: "Gyro Survey Control",
    caption: "High-accuracy wellbore trajectory verification.",
  },
  {
    src: "/images/operations_6.webp",
    title: "Yard & Equipment Staging",
    caption: "Pre-mobilization pressure testing and tool inspection.",
  },
];

export default function OperationsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-28 md:pt-36 bg-[#fbf3e6] text-[#1c1b1d]">
        <PageReveal>
        <section className="pb-16 md:pb-24">
          <div className="site-container">
            <div className="max-w-3xl mb-14">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                  Field Operations
                </p>
              </Reveal>
              <LineReveal
                lines={["Prepared in the yard.", "Proven on location."]}
                lineClassName="font-display text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
                delay={0.05}
              />
              <LineReveal
                lines={[
                  "Every mobilization begins with workshop inspection, pressure testing, and crew readiness verification.",
                  "Equipment is checked in Port Harcourt before travelling to onshore and offshore locations worldwide.",
                ]}
                className="mt-6 space-y-2"
                lineClassName="text-base md:text-lg text-[#555356] leading-relaxed"
                delay={0.18}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {operationGallery.map((item, idx) => (
                <Reveal
                  key={item.src}
                  delay={idx * 0.05}
                  className="rounded-2xl overflow-hidden bg-white border border-[#1c1b1d]/10"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-xl font-medium text-[#1c1b1d]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#555356]">{item.caption}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
        </PageReveal>
      </main>
      <Footer />
    </>
  );
}
