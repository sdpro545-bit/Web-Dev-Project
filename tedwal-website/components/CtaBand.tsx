import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="globe-grid-bg rounded-[28px] bg-white p-8 text-center shadow-sm ring-1 ring-indigo-700/10 sm:p-14 lg:p-20">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
          GET STARTED
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-indigo-900 sm:text-5xl">
          Have a well program to plan?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
          Tell us what you need and our team will respond with a clear plan and a realistic schedule.
        </p>

        <div className="mt-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-green-500 py-3 pl-7 pr-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white shadow-md shadow-green-500/20 transition-all hover:bg-green-700"
          >
            <span>Contact us</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-900 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
