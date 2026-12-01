import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { servicesData } from "@/data/services";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found | MIP Engineering Limited" };
  }
  return {
    title: `${service.title} | MIP Engineering Limited`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main id="main-content" className="pt-28 md:pt-36 bg-[#fbf3e6] text-[#1c1b1d]">
        <section className="pb-14 md:pb-20">
          <div className="site-container">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#555356] hover:text-[#1c1b1d] mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All services</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                  Service Line
                </p>
                <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight leading-[1.06]">
                  {service.title}
                </h1>
                <p className="mt-5 text-base md:text-lg text-[#555356] leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#1c1b1d]/10">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Included & How We Run */}
        <section className="py-16 md:py-24 bg-white border-y border-[#1c1b1d]/10">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight mb-6">
                What is included
              </h2>
              <ul className="space-y-4">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#e5232a] shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-[#555356]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl bg-[#1c1b1d] text-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Safety &amp; Verification</span>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">
                  {service.safetyNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight mb-6">
                How we run this operation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.howWeRun.map((step, idx) => (
                  <Reveal
                    key={step.title}
                    delay={idx * 0.05}
                    className="rounded-2xl bg-[#f6f4f1] border border-[#1c1b1d]/10 p-6"
                  >
                    <span className="font-condensed text-lg font-semibold text-[#e5232a]">
                      <CountUp value={idx + 1} padZero durationMs={650} />
                    </span>
                    <h3 className="mt-2 font-display text-xl font-medium text-[#1c1b1d]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#555356] leading-relaxed">
                      {step.detail}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry Form */}
        <section className="py-16 md:py-24 bg-[#fbf3e6]">
          <div className="site-container max-w-3xl">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-2">
                Service Inquiry
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
                Contact us about {service.title}
              </h2>
            </div>
            <div className="rounded-3xl bg-white border border-[#1c1b1d]/10 p-8 md:p-10">
              <ContactForm defaultService={service.title} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
