import Link from "next/link";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";

import {
  CountUp,
  SectionReveal,
  TextReveal,
} from "@/components/MotionPrimitives";

export default function PricingPage() {
  const included = [
    "Your own public profile page and unique BR ID",
    "Your portrait photo with an invisible identity code built in",
    "A downloadable BR Card with a scannable code",
    "Private storage for your CAC papers, ID, and CV",
    "A real person reviews your documents before issuing a verified badge",
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <TextReveal immediate>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Pricing
          </p>
        </TextReveal>
        <TextReveal immediate delay={0.08}>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-navy-950">
            Subscription Fee
          </h1>
        </TextReveal>
        <SectionReveal y={14} delay={0.14}>
          <p className="mt-3 text-sm text-ink-muted">
            Simple monthly pricing. No surprise tiers or hidden charges.
          </p>
        </SectionReveal>
      </div>

      <SectionReveal delay={0.18}>
      <div className="mt-10 rounded-[28px] border border-navy-950/10 bg-white p-8 shadow-sm sm:p-10">
        <p className="font-display text-5xl font-bold text-navy-950">
          <CountUp end={2000} prefix="₦" formatComma duration={1050} />
          <span className="ml-2 text-base font-normal text-ink-muted">/ month</span>
        </p>

        <ul className="mt-8 space-y-3.5 text-sm text-ink">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle
                size={18}
                weight="fill"
                className="mt-0.5 shrink-0 text-blue-600"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-2xl bg-surface-muted p-4 text-xs leading-relaxed text-ink-muted">
          Note: Paying the monthly subscription keeps your profile active. Your
          verified badge is only turned on after our team checks the documents
          you submit.
        </p>

        <Link
          href="/register"
          className="group mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-blue-600 text-sm font-semibold text-white hover:bg-blue-500"
        >
          <span>Register</span>
          <ArrowRight
            size={16}
            weight="regular"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      </SectionReveal>
    </div>
  );
}
