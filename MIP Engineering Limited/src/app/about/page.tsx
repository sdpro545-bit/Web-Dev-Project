import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { PageReveal, Reveal, LineReveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { siteData } from "@/data/site";

export const metadata: Metadata = {
  title: "About | MIP Engineering Limited",
  description:
    "Learn about MIP Engineering Limited, our Port Harcourt operations base, mission, vision, and core engineering values.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-28 md:pt-36 bg-[#fbf3e6] text-[#1c1b1d]">
        <section className="pb-16 md:pb-24">
          <div className="site-container">
            <div className="max-w-3xl">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                  About MIP Engineering Limited
                </p>
              </Reveal>
              <LineReveal
                lines={[
                  "Built in Port Harcourt to support",
                  "dependable well operations.",
                ]}
                lineClassName="font-display text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
                delay={0.05}
              />
              <LineReveal
                lines={[
                  "MIP Engineering Limited is an oilfield engineering and well intervention company serving operators worldwide.",
                  "From our Port Harcourt base, our crews plan, mobilize, and execute drilling, completions, wireline, slickline, and gyro survey programs.",
                  "We also deliver coiled tubing, pumping, and production support with verified equipment and daily field reporting.",
                ]}
                className="mt-6 space-y-2"
                lineClassName="text-base md:text-lg text-[#555356] leading-relaxed"
                delay={0.18}
              />
            </div>

            <div className="mt-12 relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#1c1b1d]/10">
              <Image
                src="/images/about_photo.webp"
                alt="MIP Engineering field team and equipment in Port Harcourt"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24 bg-white border-y border-[#1c1b1d]/10">
          <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#f6f4f1] p-8 md:p-10 border border-[#1c1b1d]/10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                Mission
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight">
                Safe, disciplined execution on every wellsite.
              </h2>
              <p className="mt-4 text-sm md:text-base text-[#555356] leading-relaxed">
                Deliver reliable engineering, intervention, and completion services through verified equipment, trained field personnel, and transparent operational reporting.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1c1b1d] text-white p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                Vision
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight">
                The trusted local engineering partner for complex wells.
              </h2>
              <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed">
                Strengthen indigenous technical capacity in the Niger Delta by combining practical field discipline with modern wellbore measurement and pressure control standards.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-[#fbf3e6]">
          <div className="site-container">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                Our Values
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight">
                Five principles that guide our crews.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteData.values.map((val, idx) => (
                <Reveal
                  key={val.title}
                  delay={idx * 0.05}
                  className="rounded-2xl bg-white border border-[#1c1b1d]/10 p-7"
                >
                  <span className="font-condensed text-lg font-semibold text-[#e5232a]">
                    <CountUp value={idx + 1} padZero durationMs={650} />
                  </span>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#1c1b1d]">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#555356] leading-relaxed">
                    {val.description}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/services"
                className="inline-flex items-center rounded-full bg-[#1c1b1d] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#e5232a] transition-colors"
              >
                Explore our services
              </Link>
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
