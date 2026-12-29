"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, ShieldCheck } from "@phosphor-icons/react";

import { SectionReveal, TextReveal } from "@/components/MotionPrimitives";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [profession, setProfession] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [docName, setDocName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const labels = ["Your details", "Photo & documents", "Review & finish"];

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <TextReveal immediate>
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          Register
        </p>
      </TextReveal>
      <TextReveal immediate delay={0.08}>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
          Create your profile
        </h1>
      </TextReveal>
      <SectionReveal y={14} delay={0.14}>
        <p className="mt-2 text-sm text-ink-muted">
          Every new profile is reviewed by a person on our team before receiving a
          verified badge.
        </p>
      </SectionReveal>

      <div className="mt-8 grid grid-cols-3 gap-2">
        {labels.map((label, i) => (
          <div key={label} className="space-y-2">
            <div
              className={`h-2 rounded-full transition-colors ${
                step >= i + 1 ? "bg-blue-600" : "bg-surface-muted"
              }`}
            />
            <p
              className={`text-[11px] font-semibold ${
                step >= i + 1 ? "text-navy-950" : "text-ink-muted"
              }`}
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[28px] border border-navy-950/10 bg-white p-6 shadow-sm sm:p-8">
        {submitted ? (
          <div className="space-y-4 py-4 text-center">
            <CheckCircle size={44} weight="fill" className="mx-auto text-verified" />
            <h2 className="font-display text-2xl font-bold text-navy-950">
              Application preview saved
            </h2>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
              Thanks, <strong>{name || "there"}</strong>. Once your database and
              payment keys are added to this site, submitting here creates your
              live BR ID and sends your documents privately to our review team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/dashboard"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-navy-950 px-6 text-sm font-semibold text-white"
              >
                Open dashboard
              </Link>
              <Link
                href="/scan"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-navy-950/15 px-6 text-sm font-semibold text-navy-950"
              >
                Try the scanner
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (step < 3) setStep(step + 1);
              else setSubmitted(true);
            }}
            className="space-y-5"
          >
            {step === 1 && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-navy-950">
                    Full name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Chinedu Okafor"
                    className="mt-2 min-h-[48px] w-full rounded-2xl border border-navy-950/15 px-4 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-950">
                    What do you do?
                  </label>
                  <input
                    required
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="e.g. Structural Engineer"
                    className="mt-2 min-h-[48px] w-full rounded-2xl border border-navy-950/15 px-4 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-950">
                    Business name (optional)
                  </label>
                  <input
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. Okafor Engineering Ltd"
                    className="mt-2 min-h-[48px] w-full rounded-2xl border border-navy-950/15 px-4 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-950">
                    Email address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 min-h-[48px] w-full rounded-2xl border border-navy-950/15 px-4 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-navy-950">
                    Your portrait photo
                  </label>
                  <p className="mt-1 text-xs text-ink-muted">
                    This is the photo people will see on your public profile and scan.
                  </p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => setPhotoName(e.target.files?.[0]?.name || "")}
                    className="mt-2 block w-full rounded-2xl border border-navy-950/15 p-3 text-xs text-ink-muted"
                  />
                  {photoName && (
                    <p className="mt-1 text-xs font-medium text-verified">
                      Selected: {photoName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-950">
                    Verification document (CAC, ID, or certificate)
                  </label>
                  <p className="mt-1 text-xs text-ink-muted">
                    Kept completely private. Only our reviewer can view it.
                  </p>
                  <input
                    type="file"
                    accept="application/pdf,image/png,image/jpeg"
                    onChange={(e) => setDocName(e.target.files?.[0]?.name || "")}
                    className="mt-2 block w-full rounded-2xl border border-navy-950/15 p-3 text-xs text-ink-muted"
                  />
                  {docName && (
                    <p className="mt-1 text-xs font-medium text-verified">
                      Selected: {docName}
                    </p>
                  )}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-navy-950">
                  <ShieldCheck size={18} weight="regular" className="text-blue-600" />
                  <span>Review your details</span>
                </div>
                <dl className="divide-y divide-navy-950/10 rounded-2xl bg-surface-muted p-4 text-sm">
                  <div className="flex justify-between py-2 gap-4">
                    <dt className="text-ink-muted">Name</dt>
                    <dd className="font-semibold text-navy-950">{name || "—"}</dd>
                  </div>
                  <div className="flex justify-between py-2 gap-4">
                    <dt className="text-ink-muted">Role</dt>
                    <dd className="font-semibold text-navy-950">{profession || "—"}</dd>
                  </div>
                  {business && (
                    <div className="flex justify-between py-2 gap-4">
                      <dt className="text-ink-muted">Business</dt>
                      <dd className="font-semibold text-navy-950">{business}</dd>
                    </div>
                  )}
                  <div className="flex justify-between py-2 gap-4">
                    <dt className="text-ink-muted">Email</dt>
                    <dd className="font-semibold text-navy-950 break-all">{email || "—"}</dd>
                  </div>
                  <div className="flex justify-between py-2 gap-4">
                    <dt className="text-ink-muted">Subscription Fee</dt>
                    <dd className="font-semibold text-navy-950">₦2,000 / month</dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="min-h-[48px] rounded-full border border-navy-950/15 px-5 text-sm font-semibold text-navy-950 hover:bg-surface-muted"
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-500"
              >
                <span>{step < 3 ? "Continue" : "Submit profile"}</span>
                <ArrowRight size={16} weight="regular" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
