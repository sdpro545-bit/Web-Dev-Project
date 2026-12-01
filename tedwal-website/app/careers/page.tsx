import type { Metadata } from "next";
import Image from "next/image";
import { CareersForm } from "@/components/CareersForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Careers | ${SITE.displayName}`,
  description:
    "Build your career with Tedwal Global Resources Ltd. Share your details and CV for upcoming Nigerian field engineering and operations roles.",
};

export default function CareersPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              CAREERS
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-indigo-900 sm:text-6xl">
              Build your career with us
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              We look for careful, curious people who take pride in good work. Share your details and we will keep them for upcoming roles.
            </p>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-indigo-900 shadow-lg lg:col-span-6">
            <Image
              src="/images/safety_briefing.jpg"
              alt="Nigerian field crew members collaborating during an on site morning briefing"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        <div className="mt-14 max-w-3xl">
          <CareersForm />
        </div>
      </section>
    </div>
  );
}
