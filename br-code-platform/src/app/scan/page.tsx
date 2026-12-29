"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle,
  UploadSimple,
  WarningCircle,
} from "@phosphor-icons/react";
import { SectionReveal, TextReveal } from "@/components/MotionPrimitives";
import type { PublicProfile } from "@/lib/data";

interface ScanResponse {
  found: boolean;
  matchTier: "verified_signal" | "likely_match" | "not_found";
  br_id?: string;
  confidence?: number;
  method?: string;
  note?: string;
  message?: string;
  profile_url?: string;
  profile?: PublicProfile | null;
}

export default function ScanPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResponse | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const scanFile = useCallback(async (file: File) => {
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setScanning(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/scanner/decode", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        found: false,
        matchTier: "not_found",
        message: "Something went wrong while checking that photo. Please try again.",
      });
    } finally {
      setScanning(false);
    }
  }, []);

  const testSample = async (url: string, filename: string) => {
    const res = await fetch(url);
    const blob = await res.blob();
    const file = new File([blob], filename, { type: blob.type || "image/png" });
    await scanFile(file);
  };

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items || []).find((i) =>
        i.type.startsWith("image/")
      );
      const file = item?.getAsFile();
      if (file) scanFile(file);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [scanFile]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <TextReveal immediate>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Photo scanner
          </p>
        </TextReveal>
        <TextReveal immediate delay={0.08}>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Check a photo or BR Card
          </h1>
        </TextReveal>
        <SectionReveal y={14} delay={0.14}>
          <p className="mt-2 text-sm text-ink-muted">
            Upload a portrait, drag and drop it here, paste it from your clipboard,
            or take a photo with your phone camera.
          </p>
        </SectionReveal>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) scanFile(f);
        }}
        className={`mt-8 rounded-[28px] border-2 border-dashed p-8 text-center transition-colors sm:p-12 ${
          dragOver
            ? "border-blue-600 bg-blue-50"
            : "border-navy-950/20 bg-white"
        }`}
      >
        <UploadSimple size={36} weight="regular" className="mx-auto text-blue-600" />
        <p className="mt-4 font-display text-lg font-bold text-navy-950">
          Drop a photo here, paste it, or pick a file
        </p>
        <p className="mt-1 text-xs text-ink-muted">PNG, JPG, or WebP · up to 4 MB</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <label className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-navy-950 px-6 text-sm font-semibold text-white hover:bg-navy-800">
            <UploadSimple size={17} weight="regular" />
            <span>Upload photo</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) scanFile(f);
              }}
            />
          </label>

          <label className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-semibold text-navy-950 hover:bg-surface-muted">
            <Camera size={17} weight="regular" />
            <span>Take a photo</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) scanFile(f);
              }}
            />
          </label>
        </div>

        <div className="mt-8 border-t border-navy-950/10 pt-5">
          <p className="text-xs font-medium text-ink-muted">
            Or try a sample photo right now:
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => testSample("/samples/sample_portrait.png", "sample_portrait.png")}
              className="min-h-[40px] rounded-full bg-surface-muted px-4 text-xs font-semibold text-navy-950 hover:bg-blue-50 hover:text-blue-600"
            >
              Test Ada Okafor
            </button>
            <button
              type="button"
              onClick={() => testSample("/samples/sample_tech.png", "sample_tech.png")}
              className="min-h-[40px] rounded-full bg-surface-muted px-4 text-xs font-semibold text-navy-950 hover:bg-blue-50 hover:text-blue-600"
            >
              Test Chukwuma Davis
            </button>
          </div>
        </div>
      </div>

      {(preview || scanning || result) && (
        <div className="mt-8 grid gap-6 rounded-[28px] border border-navy-950/10 bg-white p-6 md:grid-cols-12">
          <div className="md:col-span-5">
            {preview && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950">
                <img
                  src={preview}
                  alt="Photo being checked"
                  className="h-full w-full object-cover object-top"
                />
                {scanning && (
                  <div className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-1 bg-blue-300 shadow-[0_0_24px_6px_rgba(47,123,255,0.85)]" />
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center md:col-span-7">
            {scanning && (
              <p className="text-sm font-semibold text-blue-600">
                Checking this photo now...
              </p>
            )}

            {!scanning && result?.found && result.profile && (
              <div className="space-y-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    result.matchTier === "likely_match"
                      ? "bg-pending/10 text-pending"
                      : "bg-verified/10 text-verified"
                  }`}
                >
                  {result.matchTier === "likely_match" ? (
                    <WarningCircle size={15} weight="fill" />
                  ) : (
                    <CheckCircle size={15} weight="fill" />
                  )}
                  {result.matchTier === "likely_match"
                    ? "Possible match — please double-check with their BR Card"
                    : "Match found"}
                </span>

                <p className="font-mono text-xs font-bold text-blue-600">
                  {result.br_id}
                </p>
                <h2 className="font-display text-2xl font-bold text-navy-950">
                  {result.profile.name}
                </h2>
                <p className="text-sm text-ink-muted">{result.profile.profession}</p>
                {result.note && (
                  <p className="rounded-xl bg-pending/10 p-3 text-xs text-pending">
                    {result.note}
                  </p>
                )}
                <Link
                  href={`/p/${result.br_id}`}
                  className="inline-flex min-h-[46px] w-fit items-center gap-2.5 rounded-full bg-blue-600 pl-5 pr-2 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  <span>Open profile</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-600">
                    <ArrowRight size={14} weight="regular" />
                  </span>
                </Link>
              </div>
            )}

            {!scanning && result && !result.found && (
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-danger/10 px-3 py-1 text-xs font-semibold text-danger">
                  <WarningCircle size={15} weight="fill" />
                  No match found
                </span>
                <p className="text-sm text-ink-muted">
                  We could not find a matching profile for this photo. Try a
                  clearer image or search by name or BR ID instead.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
