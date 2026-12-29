import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  Clock,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { QrBackupCard } from "@/components/QrBackupCard";
import { SectionReveal, TextReveal } from "@/components/MotionPrimitives";
import { getPublicProfileById } from "@/lib/data";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { normalizeBrId } from "@/lib/watermark/payload";

async function loadProfile(brId: string) {
  const raw = normalizeBrId(brId);
  if (!raw) return null;
  const supabase = createServiceSupabaseClient();
  if (supabase) {
    const { data } = await supabase
      .from("public_profiles")
      .select("*")
      .eq("raw_id", raw)
      .maybeSingle();
    if (data) return data;
  }
  return getPublicProfileById(raw);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ br_id: string }>;
}): Promise<Metadata> {
  const { br_id } = await params;
  const profile = await loadProfile(br_id);
  if (!profile) {
    return { title: "Profile Not Found — BR Code" };
  }
  return {
    title: `${profile.name} (${profile.br_id}) — BR Code`,
    description: profile.bio || profile.profession,
  };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ br_id: string }>;
}) {
  const { br_id } = await params;
  const profile = await loadProfile(br_id);
  if (!profile) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const canonicalUrl = `${siteUrl}/p/${profile.br_id}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.profession,
    description: profile.bio,
    url: canonicalUrl,
    identifier: profile.br_id,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/search"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-muted hover:text-navy-950"
      >
        <ArrowLeft size={16} weight="bold" />
        Back to directory
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Main Profile Card */}
        <SectionReveal className="lg:col-span-8">
          <div className="space-y-6">
          <div className="rounded-3xl border border-navy-950/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <img
                src={profile.avatar_url}
                alt={profile.name}
                className="h-28 w-28 rounded-2xl object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-blue-600">
                    {profile.br_id}
                  </span>
                  {profile.is_sample && (
                    <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                      Sample
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      profile.is_verified
                        ? "bg-verified/10 text-verified"
                        : "bg-pending/10 text-pending"
                    }`}
                  >
                    {profile.is_verified ? (
                      <CheckCircle size={13} weight="fill" />
                    ) : (
                      <Clock size={13} weight="fill" />
                    )}
                    {profile.is_verified ? "Verified" : "Pending review"}
                  </span>
                </div>

                <TextReveal immediate>
                  <h1 className="mt-2 font-display text-3xl font-bold text-navy-950">
                    {profile.name}
                  </h1>
                </TextReveal>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {profile.profession}
                </p>
                {profile.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-ink">
                    {profile.bio}
                  </p>
                )}

                {(profile.cac_number || profile.frc_number) && (
                  <div className="mt-4 flex flex-wrap gap-3 text-xs">
                    {profile.cac_number && (
                      <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-navy-950">
                        CAC: {profile.cac_number}
                      </span>
                    )}
                    {profile.frc_number && (
                      <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-navy-950">
                        FRC: {profile.frc_number}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {profile.experience?.length > 0 && (
            <div className="rounded-3xl border border-navy-950/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-navy-950">
                Experience
              </h2>
              <ul className="mt-4 space-y-3">
                {profile.experience.map((e: { title: string; organization: string; years?: string }, idx: number) => (
                  <li key={idx} className="border-l-2 border-blue-500 pl-4">
                    <p className="text-sm font-semibold text-navy-950">{e.title}</p>
                    <p className="text-xs text-ink-muted">
                      {e.organization}
                      {e.years ? ` · ${e.years}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {profile.links?.length > 0 && (
            <div className="rounded-3xl border border-navy-950/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold text-navy-950">
                Links
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {profile.links.map((l: { label: string; url: string }, idx: number) => (
                  <a
                    key={idx}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-navy-950/15 bg-surface px-4 text-xs font-semibold text-navy-950 hover:border-blue-500 hover:text-blue-600"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </a>
                ))}
              </div>
            </div>
          )}
          </div>
        </SectionReveal>

        {/* Sidebar: BR Card & Review Note */}
        <SectionReveal delay={0.14} className="lg:col-span-4">
          <div className="space-y-6">
          <QrBackupCard
            brId={profile.br_id}
            name={profile.name}
            profession={profile.profession}
            avatarUrl={profile.avatar_url}
            statusLabel={profile.is_sample ? "Sample" : profile.is_verified ? "Verified" : "Pending"}
            profileUrl={canonicalUrl}
          />
          <div className="rounded-3xl border border-navy-950/10 bg-navy-950 p-6 text-white">
            <div className="flex items-center gap-2 text-blue-300 text-xs font-semibold uppercase tracking-widest">
              <ShieldCheck size={16} weight="bold" />
              <span>Privacy protection</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-blue-50/80">
              Uploaded verification documents, resumes, and NIN records are never exposed on public profile pages.
            </p>
          </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
