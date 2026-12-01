"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

const careersSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  role: z.string().min(2, "Please enter your role of interest."),
  message: z.string().min(10, "Please share a short summary of your experience."),
  website: z.string().optional(),
});

type CareersValues = z.infer<typeof careersSchema>;

export function CareersForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [cvName, setCvName] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CareersValues>({
    resolver: zodResolver(careersSchema),
    defaultValues: { website: "" },
  });

  async function onSubmit(values: CareersValues) {
    setStatus("submitting");
    setServerError("");

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, cvName }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit your application right now.");
      }

      setStatus("success");
      setCvName("");
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Unable to submit your application right now."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[28px] bg-green-100 p-8 text-indigo-900">
        <CheckCircle2 className="h-10 w-10 text-green-700" />
        <h3 className="mt-4 font-display text-2xl font-bold">
          Details received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-indigo-900/80">
          Thank you for sharing your details with Tedwal Global Resources Ltd. We will keep your profile on file for upcoming field and engineering roles.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full bg-indigo-900 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-white"
        >
          Submit another profile
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[28px] bg-white p-7 shadow-sm ring-1 ring-indigo-700/10 sm:p-10"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="careers-website">Website</label>
        <input id="careers-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Name
          </label>
          <input
            id="c-name"
            type="text"
            {...register("name")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
            placeholder="Your full name"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="c-email" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            {...register("email")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-role" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Role of interest
          </label>
          <input
            id="c-role"
            type="text"
            {...register("role")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
            placeholder="Field Engineer, Wireline Operator, HSE Officer"
          />
          {errors.role ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.role.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="c-cv" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            CV upload
          </label>
          <input
            id="c-cv"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setCvName(e.target.files?.[0]?.name || "")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-2.5 text-sm text-ink file:mr-3 file:rounded-full file:border-0 file:bg-indigo-900 file:px-3 file:py-1 file:text-xs file:text-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
          Short message
        </label>
        <textarea
          id="c-message"
          rows={5}
          {...register("message")}
          className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
          placeholder="Tell us about your field experience and certifications"
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-red-600">{errors.message.message}</p>
        ) : null}
      </div>

      {status === "error" ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex items-center gap-3 rounded-full bg-green-500 py-3 pl-7 pr-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white transition-all hover:bg-green-700 disabled:opacity-60"
      >
        <span>{status === "submitting" ? "Submitting profile" : "Submit application"}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-900 text-white">
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
          )}
        </span>
      </button>
    </form>
  );
}
