import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { Approach } from "@/components/Approach";
import { CtaBand } from "@/components/CtaBand";
import { Reveal, TextReveal } from "@/components/Reveal";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore drilling, well construction, electric wireline, slickline, gyro surveys, coiled tubing, pressure pumping and production support.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
            FIELD CAPABILITIES
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-indigo-900 sm:text-6xl">
            What we do in the field
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            One partner for the services that take a well from first plan to steady production. Select any service below to inspect what is included and how we run the job.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <div className="mt-20">
        <Approach />
      </div>

      <CtaBand />
    </div>
  );
}
