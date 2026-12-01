import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { CtaBand } from "@/components/CtaBand";
import { PageReveal, Reveal, LineReveal } from "@/components/Reveal";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Services | MIP Engineering Limited",
  description:
    "Eight integrated oilfield engineering and wellbore service lines including drilling, completions, wireline, slickline, gyro surveys, coiled tubing, pumping, and production support.",
};

export default function ServicesPage() {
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
                  Service Lines
                </p>
              </Reveal>
              <LineReveal
                lines={[
                  "Integrated engineering and",
                  "wellbore execution.",
                ]}
                lineClassName="font-display text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
                delay={0.05}
              />
              <LineReveal
                lines={[
                  "From initial drilling support to well intervention, logging, and production maintenance.",
                  "MIP Engineering Limited delivers coordinated field services backed by calibrated equipment and experienced crews.",
                ]}
                className="mt-6 space-y-2"
                lineClassName="text-base md:text-lg text-[#555356] leading-relaxed"
                delay={0.18}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {servicesData.map((service, idx) => (
                <ServiceCard key={service.slug} service={service} index={idx} />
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
