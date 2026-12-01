import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ContactForm } from "@/components/ContactForm";

export async function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: `${service.summary} Prepared by Tedwal Global Resources Ltd for operators in Nigeria.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="pt-24 lg:pt-32">
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-indigo-700 hover:text-green-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Services</span>
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              SERVICE DETAIL
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-indigo-900 sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              {service.intro}
            </p>
          </div>

          <div className="relative h-[300px] overflow-hidden rounded-[28px] bg-indigo-900 shadow-lg lg:col-span-6 lg:h-[380px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-indigo-700/10 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-indigo-900">
              What is included
            </h2>
            <ul className="mt-6 space-y-4">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                  <span className="text-sm leading-relaxed text-ink/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] bg-indigo-900 p-8 text-white shadow-sm dark-grain lg:col-span-6">
            <div className="flex items-center gap-3 text-green-400">
              <ShieldAlert className="h-5 w-5" />
              <h2 className="font-mono text-xs uppercase tracking-[0.14em]">
                Safety Note
              </h2>
            </div>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug text-white">
              {service.safetyNote}
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-indigo-900 sm:text-3xl">
            How we run the job
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-[24px] bg-white p-6 shadow-sm ring-1 ring-indigo-700/10"
              >
                <span className="font-mono text-xs font-semibold text-green-700">
                  STEP 0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-indigo-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              PLAN THIS SERVICE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-indigo-900">
              Contact us about {service.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75 sm:text-base">
              Share your well parameters, target mobilization window and site location. Our team will reply with an equipment and crew plan.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm defaultService={service.title} />
          </div>
        </div>
      </section>
    </div>
  );
}
