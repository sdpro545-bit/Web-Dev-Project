import Link from "next/link";
import {
  ArrowRight,
  ClipboardText,
  LockKey,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

import {
  CardReveal,
  SectionReveal,
  TextReveal,
} from "@/components/MotionPrimitives";

export default function AboutPage() {
  return (
    <div className="bg-surface">
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 py-20 text-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <TextReveal immediate>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
              About BR Code
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.08}>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Built to make trust easy to check.
            </h1>
          </TextReveal>
          <SectionReveal y={14} delay={0.18}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-50/85">
              Before you hire a contractor, sign a deal, or pay a business online,
              you should be able to confirm who you are dealing with without
              guessing.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <CardReveal delay={0.05}>
            <div className="h-full rounded-[24px] border border-navy-950/10 bg-white p-8 shadow-sm">
              <ShieldCheck size={28} weight="regular" className="text-blue-600" />
              <h2 className="mt-5 font-display text-xl font-bold text-navy-950">
                Real human review
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                A paid subscription never buys a verified badge. Every badge is
                approved by a person who has looked at your actual documents.
              </p>
            </div>
          </CardReveal>
          <CardReveal delay={0.14}>
            <div className="h-full rounded-[24px] border border-navy-950/10 bg-white p-8 shadow-sm">
              <LockKey size={28} weight="regular" className="text-blue-600" />
              <h2 className="mt-5 font-display text-xl font-bold text-navy-950">
                Your privacy comes first
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                NIN numbers, government IDs, resumes, and business certificates
                are never shown publicly. Only you and the reviewer can open them.
              </p>
            </div>
          </CardReveal>
          <CardReveal delay={0.23}>
            <div className="h-full rounded-[24px] border border-navy-950/10 bg-white p-8 shadow-sm">
              <ClipboardText size={28} weight="regular" className="text-blue-600" />
              <h2 className="mt-5 font-display text-xl font-bold text-navy-950">
                Honest records only
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                We do not show fake ratings, made-up trust scores, or invented
                client counts. Every sample profile is clearly marked as a sample.
              </p>
            </div>
          </CardReveal>
        </div>

        <div className="mt-12 rounded-[28px] border border-navy-950/10 bg-white p-8 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-navy-950">
            Have a question or need help?
          </h2>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Send us a message at{" "}
            <a
              href="mailto:verify@brcode.ng"
              className="font-semibold text-blue-600 hover:underline"
            >
              verify@brcode.ng
            </a>{" "}
            or create your profile to get started.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-navy-950 pl-6 pr-2 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <span>Register</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                <ArrowRight size={15} weight="regular" />
              </span>
            </Link>
            <Link
              href="/search"
              className="inline-flex min-h-[48px] items-center rounded-full border border-navy-950/15 bg-white px-6 text-sm font-semibold text-navy-950 hover:bg-surface-muted"
            >
              Browse directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
