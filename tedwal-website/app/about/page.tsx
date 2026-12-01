import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { Reveal, TextReveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tedwal Global Resources Ltd is based in Lekki, Lagos and serves oil and gas operators with dependable field skill and careful planning.",
};

const VALUES = ["Safety", "Integrity", "Excellence", "Collaboration", "Sustainability"];

export default function AboutPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
              ABOUT {SITE.displayName.toUpperCase()}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-indigo-900 sm:text-6xl">
              A Nigerian team built around dependable field work
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              <p>
                Tedwal Global Resources Ltd is based in Lekki, Lagos, and serves oil and gas operators who want an accountable partner. We combine field skill, careful planning and honest communication.
              </p>
              <p>
                We invest in our people through training, welfare and a strong safety culture, because good results depend on people who feel prepared and respected.
              </p>
              <p>
                Our aim is simple: help the energy sector grow with local capability, modern technology and responsible practice.
              </p>
            </div>
          </div>

          <div className="relative h-[380px] overflow-hidden rounded-[28px] bg-indigo-900 shadow-lg lg:col-span-5 lg:h-[460px]">
            <Image
              src="/images/about_lead.jpg"
              alt="Nigerian operations lead at an oilfield equipment yard"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-indigo-700/10 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-green-700">
              Mission
            </p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug text-indigo-900">
              Deliver safe, reliable field services and clear engineering support for every well program we touch.
            </p>
          </div>

          <div className="rounded-[28px] bg-indigo-900 p-8 text-white shadow-sm dark-grain sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-green-400">
              Vision
            </p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug text-white">
              Grow Nigerian energy capability with disciplined crews, practical tools and lasting operator trust.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-indigo-700/10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-indigo-700/75">
            Core Values
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {VALUES.map((val) => (
              <span
                key={val}
                className="rounded-full bg-mist px-5 py-2.5 font-display text-sm font-semibold text-indigo-900 ring-1 ring-indigo-700/10"
              >
                {val}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
