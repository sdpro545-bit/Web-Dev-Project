import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, LineReveal } from "@/components/Reveal";

export function CtaBand() {
  return (
    <section className="py-20 md:py-24 bg-[#fbf3e6] text-[#1c1b1d] border-t border-[#1c1b1d]/10">
      <div className="site-container">
        <Reveal className="rounded-3xl bg-white border border-[#1c1b1d]/10 p-8 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
              Ready To Mobilize
            </p>
            <LineReveal
              lines={["Planning a well program?"]}
              lineClassName="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.08]"
              delay={0.05}
            />
            <LineReveal
              lines={[
                "Share your well parameters, schedule, and service",
                "requirements with our engineering team.",
              ]}
              className="mt-4 space-y-1"
              lineClassName="text-base text-[#555356] leading-relaxed"
              delay={0.14}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#e5232a] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#b3151b]"
            >
              <span>Contact us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-[#1c1b1d]/20 px-6 py-4 text-sm font-medium text-[#1c1b1d] transition-colors hover:border-[#1c1b1d]"
            >
              Explore services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
