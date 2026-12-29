import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  ClipboardText,
  FileText,
  MagnifyingGlass,
  QrCode,
  Scan,
  ShieldCheck,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";
import { HeroScanDemo } from "@/components/HeroScanDemo";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  CardReveal,
  CountUp,
  SectionReveal,
  TextReveal,
} from "@/components/MotionPrimitives";
import { getPublicProfiles } from "@/lib/data";

const FAQ_ITEMS = [
  {
    q: "How does someone check my profile?",
    a: "They can search your name in the directory, type your BR ID, upload or snap a photo of your portrait, or scan your downloadable BR Card.",
  },
  {
    q: "Can people still find me if they crop or screenshot my photo?",
    a: "Yes. If the photo is cropped, resized, or sent through WhatsApp, our scanner checks for borders and visual matches too. If it is only a visual match, we tell the viewer clearly so they can double-check with your BR Card.",
  },
  {
    q: "Does paying automatically put a verified badge on my profile?",
    a: "No. Your monthly subscription keeps your profile active. A verified badge is only added after a real person on our team checks the documents you uploaded.",
  },
  {
    q: "Are my ID, NIN, and resume shown to the public?",
    a: "Never. Your private documents and personal details are locked away and only visible to you and the reviewer checking your application.",
  },
];

export default async function HomePage() {
  const profiles = await getPublicProfiles();

  return (
    <div className="bg-surface">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className="mx-auto grid max-w-[1360px] items-stretch gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
            <TextReveal immediate delay={0.05}>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-50 backdrop-blur-sm">
                <ShieldCheck size={15} weight="regular" className="text-blue-300" />
                <span>Trusted identity, anywhere</span>
              </div>
            </TextReveal>

            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              <TextReveal immediate delay={0.12}>
                <span>Your Portfolio built</span>
              </TextReveal>
              <TextReveal immediate delay={0.22}>
                <span className="text-blue-300">right into your photo.</span>
              </TextReveal>
            </h1>

            <SectionReveal y={14} delay={0.32}>
              <p className="max-w-xl text-base leading-relaxed text-blue-50/85 sm:text-lg">
                Sign up once and get a unique{" "}
                <span className="font-mono text-sm text-blue-300">BR-XXXXXX</span>{" "}
                ID hidden inside your portrait, backed by a BR Card anyone can
                scan in seconds.
              </p>
            </SectionReveal>

            <SectionReveal y={14} delay={0.42}>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/scan"
                  className="group inline-flex min-h-[54px] items-center justify-between gap-4 rounded-full bg-white pl-6 pr-2 text-sm font-semibold text-navy-950 transition-all hover:bg-blue-50 active:scale-[0.96]"
                >
                  <span>Scan a Photo</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105">
                    <ArrowRight size={17} weight="regular" />
                  </span>
                </Link>

                <Link
                  href="/register"
                  className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 active:scale-[0.96]"
                >
                  <UserCircle size={18} weight="regular" />
                  <span>Register</span>
                </Link>
              </div>
            </SectionReveal>

            <SectionReveal y={12} delay={0.52}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-blue-50/80">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle size={14} weight="fill" className="text-blue-300" />
                  Checked by real people
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle size={14} weight="fill" className="text-blue-300" />
                  Private documents stay private
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle size={14} weight="fill" className="text-blue-300" />
                  Downloadable BR Card included
                </span>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal y={20} delay={0.2} className="lg:col-span-5">
            <HeroScanDemo />
          </SectionReveal>
        </div>
      </section>

      {/* 2. THREE WAYS TO VERIFY */}
      <section className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <TextReveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                How people check you
              </p>
            </TextReveal>
            <TextReveal delay={0.08}>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-[42px]">
                Three simple ways to verify anyone.
              </h2>
            </TextReveal>
          </div>
          <SectionReveal delay={0.14} className="md:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Pick whichever method is easiest. Every check pulls up the same
              profile page and clearly shows whether it has been reviewed.
            </p>
          </SectionReveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <CardReveal delay={0.05}>
            <article className="flex h-full flex-col justify-between gap-8 rounded-[24px] border border-navy-950/10 bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-muted text-navy-950">
                  <Scan size={26} weight="regular" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy-950">
                  Scan a Photo
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Upload a portrait, drop it in, paste it, or snap a picture with
                  your phone to see who it belongs to.
                </p>
              </div>
              <div>
                <Link
                  href="/scan"
                  className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap rounded-full bg-navy-950 pl-5 pr-1.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <span>Scan Photo</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={15} weight="regular" />
                  </span>
                </Link>
              </div>
            </article>
          </CardReveal>

          <CardReveal delay={0.14}>
            <article className="flex h-full flex-col justify-between gap-8 rounded-[24px] border border-blue-500/20 bg-blue-50 p-8 shadow-sm transition-shadow hover:shadow-md">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600">
                  <MagnifyingGlass size={26} weight="regular" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy-950">
                  Lookup BR ID
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Search by a person&apos;s name, business name, or their{" "}
                  <span className="font-mono text-navy-950">BR-XXXXXX</span> code
                  to open their profile directly.
                </p>
              </div>
              <div>
                <Link
                  href="/search"
                  className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap rounded-full bg-blue-600 pl-5 pr-1.5 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  <span>Lookup BR ID</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={15} weight="regular" />
                  </span>
                </Link>
              </div>
            </article>
          </CardReveal>

          <CardReveal delay={0.23}>
            <article className="flex h-full flex-col justify-between gap-8 rounded-[24px] bg-navy-900 p-8 text-white shadow-md transition-shadow hover:shadow-lg">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
                  <QrCode size={26} weight="regular" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">
                  Scan BR Card
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-50/85">
                  Every member gets a clean BR Card with a scannable code that
                  works on phones, flyers, and printed ID badges.
                </p>
              </div>
              <div>
                <Link
                  href="/p/BR-A91X72"
                  className="group inline-flex min-h-[46px] items-center gap-3 whitespace-nowrap rounded-full bg-white pl-5 pr-1.5 text-sm font-semibold text-navy-950 hover:bg-blue-50"
                >
                  <span>View Sample BR Card</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={15} weight="regular" />
                  </span>
                </Link>
              </div>
            </article>
          </CardReveal>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="border-y border-navy-950/10 bg-white py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <TextReveal>
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  How it works
                </p>
              </TextReveal>
              <TextReveal delay={0.08}>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
                  From signup to verified profile.
                </h2>
              </TextReveal>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-navy-950"
            >
              <span>Read the full guide</span>
              <ArrowRight size={15} weight="regular" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: 1, title: "Create your account", desc: "Add your name, role, business details, and links." },
              { n: 2, title: "Upload your portrait", desc: "We place an invisible code inside your photo and give you a BR Card." },
              { n: 3, title: "Share proof privately", desc: "Send your ID or business papers for private review by our team." },
              { n: 4, title: "Get checked & go live", desc: "Once approved, anyone can scan your photo or search your name." },
            ].map((step, i) => (
              <CardReveal key={step.n} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-navy-950/10 bg-surface p-6">
                  <span className="font-mono text-xs font-bold text-blue-600">
                    <CountUp end={step.n} pad={2} duration={650} />
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.desc}
                  </p>
                </div>
              </CardReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL CHECKS BY REAL PEOPLE */}
      <section className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="overflow-hidden rounded-[24px] bg-navy-950 sm:col-span-12 aspect-[16/9]">
                <img
                  src="/samples/sample_tech.png"
                  alt="Chukwuma Davis sample portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between rounded-[24px] bg-blue-600 p-6 text-white sm:col-span-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <ShieldCheck size={20} weight="regular" />
                </span>
                <div className="mt-8">
                  <p className="font-display text-3xl font-bold tracking-tight">
                    <CountUp end={100} suffix="%" duration={1000} /> Human
                  </p>
                  <p className="mt-1 text-xs text-blue-50/90">
                    Every document is checked by a real reviewer before approval.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-[24px] bg-surface-muted sm:col-span-7 aspect-[4/3] sm:aspect-auto">
                <img
                  src="/samples/sample_audit.png"
                  alt="Zainab Al-Hassan sample portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </SectionReveal>

          <div className="space-y-6 lg:col-span-6">
            <div>
              <TextReveal>
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Why people trust it
                </p>
              </TextReveal>
              <TextReveal delay={0.08}>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
                  Real reviews, no made-up ratings.
                </h2>
              </TextReveal>
              <SectionReveal delay={0.14}>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  We do not hand out fake star ratings or automatic trust scores.
                  Profiles only show details our team has actually checked, along
                  with the date it was approved.
                </p>
              </SectionReveal>
            </div>

            <SectionReveal delay={0.18}>
              <Link
                href="/about"
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-navy-950 pl-6 pr-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                <span>Learn More About Us</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={15} weight="regular" />
                </span>
              </Link>
            </SectionReveal>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <CardReveal delay={0.1}>
                <div className="h-full rounded-[20px] bg-surface-muted p-6">
                  <FileText size={24} weight="regular" className="text-blue-600" />
                  <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                    Private Documents
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    Your CAC papers, ID, and CV are kept locked away and never
                    posted on your public page.
                  </p>
                </div>
              </CardReveal>
              <CardReveal delay={0.18}>
                <div className="h-full rounded-[20px] bg-surface-muted p-6">
                  <ClipboardText size={24} weight="regular" className="text-blue-600" />
                  <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                    Clear Review History
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    Every approval or rejection includes a written note and the
                    date the decision was made.
                  </p>
                </div>
              </CardReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SAMPLE DIRECTORY */}
      <section className="border-y border-navy-950/10 bg-white py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <TextReveal>
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Directory preview
                </p>
              </TextReveal>
              <TextReveal delay={0.08}>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950">
                  Example profiles
                </h2>
              </TextReveal>
            </div>
            <Link
              href="/search"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-navy-950"
            >
              <span>Browse directory</span>
              <ArrowRight size={15} weight="regular" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profiles.map((p, idx) => (
              <CardReveal key={p.br_id} delay={idx * 0.08}>
                <Link
                  href={`/p/${p.br_id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-navy-950/10 bg-surface transition-all hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-muted">
                    <img
                      src={p.avatar_url}
                      alt={p.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-blue-600">
                        {p.br_id}
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted ring-1 ring-navy-950/10">
                        Sample
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy-950">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
                      {p.profession}
                    </p>
                  </div>
                </Link>
              </CardReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SUBSCRIPTION FEE */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionReveal>
          <div className="rounded-[28px] border border-navy-950/10 bg-white p-8 shadow-sm sm:p-12">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-md">
                <TextReveal>
                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                    Pricing
                  </p>
                </TextReveal>
                <TextReveal delay={0.08}>
                  <h2 className="mt-2 font-display text-3xl font-bold text-navy-950">
                    Subscription Fee
                  </h2>
                </TextReveal>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Everything you need is included in one monthly fee: your profile
                  page, your unique BR ID, your protected portrait, and your
                  downloadable BR Card.
                </p>
              </div>
              <div className="flex flex-col items-start rounded-2xl bg-surface-muted p-6 md:min-w-[260px]">
                <p className="font-display text-5xl font-bold text-navy-950">
                  <CountUp end={2000} prefix="₦" formatComma duration={1050} />
                </p>
                <p className="mt-1 text-sm text-ink-muted">per month</p>
                <Link
                  href="/register"
                  className="group mt-6 inline-flex min-h-[48px] w-full items-center justify-between rounded-full bg-blue-600 pl-5 pr-1.5 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  <span>Register</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-600 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={15} weight="regular" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* 7. FAQ */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <div className="mb-8">
          <TextReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Questions
            </p>
          </TextReveal>
          <TextReveal delay={0.08}>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950">
              Common questions
            </h2>
          </TextReveal>
        </div>
        <SectionReveal delay={0.1}>
          <FaqAccordion items={FAQ_ITEMS} />
        </SectionReveal>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="mx-auto max-w-[1360px] px-4 pb-20 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-gradient-to-r from-navy-950 via-navy-900 to-blue-600 p-8 text-white sm:p-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <TextReveal>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                  Ready to get your BR ID?
                </h2>
              </TextReveal>
              <p className="mt-2 text-sm text-blue-50/85">
                Start your profile in a few minutes or try scanning a sample photo first.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/scan"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-white pl-5 pr-1.5 text-sm font-semibold text-navy-950 hover:bg-blue-50"
              >
                <span>Scan a Photo</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={14} weight="regular" />
                </span>
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/20"
              >
                Register
              </Link>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
