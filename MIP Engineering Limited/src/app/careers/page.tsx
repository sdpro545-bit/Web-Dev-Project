import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CareersForm } from "@/components/CareersForm";
import { PageReveal, Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers | MIP Engineering Limited",
  description:
    "Build your engineering and field operations career with MIP Engineering Limited worldwide.",
};

export default function CareersPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-28 md:pt-36 bg-[#fbf3e6] text-[#1c1b1d]">
        <PageReveal>
        <section className="pb-16 md:pb-24">
          <div className="site-container">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                  Careers
                </p>
                <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]">
                  Build your career with MIP
                </h1>
                <p className="mt-6 text-base md:text-lg text-[#555356] leading-relaxed">
                  We work with field engineers, wireline and slickline specialists, coiled tubing operators, workshop technicians, and HSE professionals committed to disciplined well execution.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#1c1b1d]/10">
                  <Image
                    src="/images/careers_hero.webp"
                    alt="MIP Engineering field engineers collaborating on site"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="max-w-3xl rounded-3xl bg-white border border-[#1c1b1d]/10 p-8 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-medium mb-2">
                Submit your profile
              </h2>
              <p className="text-sm text-[#555356] mb-8">
                Share your field discipline, experience, and current certifications with our recruitment team.
              </p>
              <CareersForm />
            </Reveal>
          </div>
        </section>
        </PageReveal>
      </main>
      <Footer />
    </>
  );
}
