"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "@phosphor-icons/react";
import { SectionReveal, TextReveal } from "@/components/MotionPrimitives";
import type { PublicProfile } from "@/lib/data";

export default function AdminPage() {
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [filter, setFilter] = useState<"all" | "verified" | "pending_review">("all");
  const [selected, setSelected] = useState<PublicProfile | null>(null);
  const [reason, setReason] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetch("/api/profiles")
      .then((r) => r.json())
      .then((d) => setProfiles(d.profiles || []))
      .catch(() => setProfiles([]));
  }, []);

  const filtered =
    filter === "all"
      ? profiles
      : profiles.filter((p) => p.verification_status === filter);

  const handleDecision = (status: "verified" | "rejected") => {
    if (!selected) return;
    if (reason.trim().length < 3) {
      setNotice("Please write a short reason before saving.");
      return;
    }
    setProfiles((prev) =>
      prev.map((p) =>
        p.br_id === selected.br_id
          ? { ...p, verification_status: status, is_verified: status === "verified" }
          : p
      )
    );
    setNotice(
      `Preview updated: ${selected.name} marked as ${status}. Connect admin login to save permanently.`
    );
    setSelected(null);
    setReason("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <TextReveal immediate>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Admin review
            </p>
          </TextReveal>
          <TextReveal immediate delay={0.08}>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950">
              Review applications
            </h1>
          </TextReveal>
          <SectionReveal y={14} delay={0.14}>
            <p className="mt-1 text-sm text-ink-muted">
              Check uploaded documents, approve or reject profiles, and keep a written record of each decision.
            </p>
          </SectionReveal>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-navy-950">
          <ShieldCheck size={15} weight="regular" className="text-blue-600" />
          Protected admin area
        </span>
      </div>

      {notice && (
        <div className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-50 px-4 py-3 text-xs font-medium text-navy-950">
          {notice}
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {(
          [
            ["all", "All profiles"],
            ["pending_review", "Waiting for review"],
            ["verified", "Approved"],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setFilter(val)}
            className={`min-h-[42px] rounded-full px-4 text-xs font-semibold transition-colors ${
              filter === val
                ? "bg-navy-950 text-white"
                : "border border-navy-950/15 bg-white text-navy-950 hover:bg-surface-muted"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-[24px] border border-navy-950/10 bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-navy-950/10 bg-surface-muted text-xs uppercase tracking-wider text-ink-muted">
            <tr>
              <th className="px-6 py-4">BR ID</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-950/10">
            {filtered.map((p) => (
              <tr key={p.br_id} className="hover:bg-surface">
                <td className="px-6 py-4 font-mono text-xs font-bold text-blue-600">
                  {p.br_id}
                </td>
                <td className="px-6 py-4 font-medium text-navy-950">{p.name}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      p.verification_status === "verified"
                        ? "bg-verified/10 text-verified"
                        : p.verification_status === "rejected"
                        ? "bg-danger/10 text-danger"
                        : "bg-pending/10 text-pending"
                    }`}
                  >
                    {p.verification_status === "verified"
                      ? "Approved"
                      : p.verification_status === "rejected"
                      ? "Rejected"
                      : "Pending"}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-ink-muted">
                  {p.is_sample ? "Sample" : "Live"}
                </td>
                <td className="px-6 py-4 text-right space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(p);
                      setNotice("");
                    }}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Review
                  </button>
                  <Link
                    href={`/p/${p.br_id}`}
                    className="text-xs font-semibold text-ink-muted hover:text-navy-950"
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono text-xs font-bold text-blue-600">
              {selected.br_id}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-navy-950">
              Review {selected.name}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{selected.profession}</p>

            <label className="mt-5 block text-xs font-semibold text-navy-950">
              Reason for decision
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Write a brief note explaining why this profile is approved or rejected..."
              className="mt-2 w-full rounded-2xl border border-navy-950/15 p-3 text-sm focus:border-blue-600 focus:outline-none"
            />

            <div className="mt-5 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[44px] rounded-full border border-navy-950/15 px-4 text-xs font-semibold text-navy-950"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDecision("rejected")}
                className="min-h-[44px] rounded-full bg-danger px-4 text-xs font-semibold text-white"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => handleDecision("verified")}
                className="min-h-[44px] rounded-full bg-verified px-4 text-xs font-semibold text-white"
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
