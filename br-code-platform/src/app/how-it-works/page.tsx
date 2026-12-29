import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  MagnifyingGlass,
  QrCode,
  Scan,
  ShieldCheck,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";

import {
  CardReveal,
  CountUp,
  SectionReveal,
  TextReveal,
} from "@/components/MotionPrimitives";

export default function HowItWorksPage() {
  const steps = [
    {
      n: "01",
      icon: UserCircle,
      title: "Set up your profile",
      body: "Create an account with your name, what you do, your business details, and the links you want clients to visit. You get your own BR ID right away.",
    },
    {
      n: "02",
      icon: QrCode,
      title: "Add your portrait and get your card",
      body: "Upload a clear photo of yourself. We place an invisible code inside the photo and create a printable verification card with a visible QR code as backup.",
    },
    {
      n: "03",
      icon: ShieldCheck,
      title: "Send your proof privately",
      body: "Upload your business registration (CAC), ID, or professional certificates. These files stay completely private and are only seen by the person checking your account.",
    },
    {
      n: "04",
      icon: CheckCircle,
      title: "Get reviewed and go live",
      body: "Once a reviewer approves your documents, your profile displays a verified badge along with the approval date. Anyone can check you by photo, BR Card, name, or BR ID.",
    },
  ];

  return (
    <div className="bg-surface">
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 py-20 text-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <TextReveal immediate>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
              How it works
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.08}>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Simple steps from signup to a verified profile.
            </h1>
          </TextReveal>
          <SectionReveal y={14} delay={0.18}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-50/85">
              No complicated setup. Create your profile, upload a photo, share your
              documents privately, and let our team handle the check.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {steps.map(({ n, icon: Icon, title, body }, i) => (
            <CardReveal key={n} delay={i * 0.08}>
              <div className="h-full rounded-[24px] border border-navy-950/10 bg-white p-8 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={24} weight="regular" />
                  </span>
                  <span className="font-mono text-xs font-bold text-blue-600">
                    <CountUp end={Number(n)} pad={2} duration={650} />
                  </span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold text-navy-950">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {body}
                </p>
              </div>
            </CardReveal>
          ))}
        </div>

        <div className="mt-12 grid gap-6 rounded-[28px] bg-white p-8 border border-navy-950/10 md:grid-cols-3">
          <div>
            <Scan size={24} weight="regular" className="text-blue-600" />
            <h3 className="mt-3 font-display text-lg font-bold text-navy-950">
              Checking by photo
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Upload or snap a portrait. If it has been resized or shared on
              WhatsApp, our scanner still works to find the match.
            </p>
          </div>
          <div>
            <MagnifyingGlass size={24} weight="regular" className="text-blue-600" />
            <h3 className="mt-3 font-display text-lg font-bold text-navy-950">
              Checking by ID or name
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Type a person&apos;s name, business name, or BR ID into the
              directory to open their official page right away.
            </p>
          </div>
          <div>
            <QrCode size={24} weight="regular" className="text-blue-600" />
            <h3 className="mt-3 font-display text-lg font-bold text-navy-950">
              Checking by BR Card
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Every profile comes with a downloadable BR Card you can save on
              your phone, share in chats, or print on an ID badge.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            href="/register"
            className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-navy-950 pl-6 pr-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <span>Register</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white">
              <ArrowRight size={16} weight="regular" />
            </span>
          </Link>
          <Link
            href="/scan"
            className="inline-flex min-h-[52px] items-center rounded-full border border-navy-950/15 bg-white px-6 text-sm font-semibold text-navy-950 hover:bg-surface-muted"
          >
            Try the scanner
          </Link>
        </div>
      </section>
    </div>
  );
}
