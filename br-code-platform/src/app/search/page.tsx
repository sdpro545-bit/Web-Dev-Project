"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { SectionReveal, TextReveal } from "@/components/MotionPrimitives";
import type { PublicProfile } from "@/lib/data";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `/api/profiles?q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not search right now.");
        setProfiles(data.profiles || []);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError((err as Error).message);
        }
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <TextReveal immediate>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Directory
          </p>
        </TextReveal>
        <TextReveal immediate delay={0.08}>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Search people and businesses
          </h1>
        </TextReveal>
        <SectionReveal y={14} delay={0.14}>
          <p className="mt-2 text-sm text-ink-muted">
            Type a name, job title, company name, or BR ID to find someone quickly.
          </p>
        </SectionReveal>
      </div>

      <div className="relative mt-8 max-w-xl">
        <MagnifyingGlass
          size={20}
          weight="regular"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. Ada Okafor or BR-A91X72"
          aria-label="Search profiles by name or BR ID"
          className="min-h-[52px] w-full rounded-full border border-navy-950/15 bg-white pl-12 pr-5 text-sm text-navy-950 shadow-sm focus:border-blue-600 focus:outline-none"
        />
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-danger/25 bg-danger/5 p-4 text-sm text-danger">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 animate-pulse rounded-[24px] bg-surface-muted" />
          ))}
        </div>
      ) : profiles.length === 0 ? (
        <div className="mt-10 rounded-[24px] border border-navy-950/10 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-navy-950">
            No matching profiles
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Double-check the spelling or enter the full BR ID.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => (
            <Link
              key={p.br_id}
              href={`/p/${p.br_id}`}
              className="group flex flex-col justify-between rounded-[24px] border border-navy-950/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <img
                    src={p.avatar_url}
                    alt={p.name}
                    className="h-14 w-14 rounded-2xl object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold text-blue-600">{p.br_id}</p>
                    <h2 className="truncate font-display text-lg font-bold text-navy-950">
                      {p.name}
                    </h2>
                  </div>
                </div>
                <p className="mt-3 text-sm text-ink-muted">{p.profession}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-navy-950/10 pt-3 text-xs">
                <span className="rounded-full bg-surface-muted px-2.5 py-1 font-semibold text-ink-muted">
                  {p.is_sample ? "Sample" : p.is_verified ? "Verified" : "Pending"}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                  View <ArrowRight size={13} weight="regular" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
