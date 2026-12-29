import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  QrCode,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import {
  CardReveal,
  CountUp,
  SectionReveal,
  TextReveal,
} from "@/components/MotionPrimitives";
import { getPublicProfiles } from "@/lib/data";

export default async function DashboardPage() {
  const profiles = await getPublicProfiles();
  const demo = profiles[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <TextReveal immediate>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              My dashboard
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.08}>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950">
              Manage your profile
            </h1>
          </TextReveal>
          <SectionReveal delay={0.14}>
            <p className="mt-1 text-sm text-ink-muted">
              Preview your public page, check review status, and download your BR
              Card.
            </p>
          </SectionReveal>
        </div>
        <Link
          href="/register"
          className="group inline-flex min-h-[46px] w-fit shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-blue-600 pl-5 pr-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          <span>Create new profile</span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight size={14} weight="regular" />
          </span>
        </Link>
      </div>

      {demo && (
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-[24px] border border-navy-950/10 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <img
                  src={demo.avatar_url}
                  alt={demo.name}
                  className="h-24 w-24 rounded-2xl object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-600">
                      {demo.br_id}
                    </span>
                    <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-semibold uppercase text-ink-muted">
                      Sample preview
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-verified/10 px-2.5 py-0.5 text-[11px] font-semibold text-verified">
                      <CheckCircle size={13} weight="fill" />
                      Verified
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-navy-950">
                    {demo.name}
                  </h2>
                  <p className="text-sm text-ink-muted">{demo.profession}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 border-t border-navy-950/10 pt-6 sm:grid-cols-3">
                <div className="rounded-2xl bg-surface-muted p-4">
                  <p className="text-xs text-ink-muted">Subscription</p>
                  <p className="mt-1 font-display text-lg font-bold text-navy-950">
                    <CountUp end={2000} prefix="₦" formatComma /> / month
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-muted p-4">
                  <p className="text-xs text-ink-muted">Review status</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-display text-lg font-bold text-verified">
                    <ShieldCheck size={18} weight="fill" />
                    Approved
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-muted p-4">
                  <p className="text-xs text-ink-muted">Private files</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-display text-lg font-bold text-navy-950">
                    <Clock size={18} weight="regular" className="text-blue-600" />
                    Locked
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/p/${demo.br_id}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-navy-950 px-5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <span>Open public profile</span>
                  <ArrowRight size={15} weight="regular" />
                </Link>
                <Link
                  href="/scan"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-navy-950/15 bg-white px-5 text-sm font-semibold text-navy-950 hover:bg-surface-muted"
                >
                  Test photo scanner
                </Link>
              </div>
            </div>
          </div>

          <CardReveal delay={0.12} className="space-y-4 lg:col-span-4">
            <div className="rounded-[24px] border border-navy-950/10 bg-navy-950 p-6 text-white">
              <QrCode size={26} weight="regular" className="text-blue-300" />
              <h3 className="mt-4 font-display text-lg font-bold">
                Your BR Card is ready
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-blue-50/80">
                Open your profile page to download the card image or print a PDF
                copy for meetings and ID badges.
              </p>
              <Link
                href={`/p/${demo.br_id}`}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white text-xs font-semibold text-navy-950 hover:bg-blue-50"
              >
                Download BR Card
              </Link>
            </div>
          </CardReveal>
        </div>
      )}
    </div>
  );
}
