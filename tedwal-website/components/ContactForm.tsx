"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  company: z.string().min(2, "Please enter your company name."),
  email: z.string().email("Please enter a valid work email address."),
  service: z.string().min(2, "Please select a service."),
  message: z.string().min(10, "Please share a brief note about your well program."),
  website: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: defaultService || SERVICES[0].title,
      website: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setStatus("submitting");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to send your request right now.");
      }

      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Unable to send your request right now."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[28px] bg-green-100 p-8 text-indigo-900">
        <CheckCircle2 className="h-10 w-10 text-green-700" />
        <h3 className="mt-4 font-display text-2xl font-bold">
          Request received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-indigo-900/80">
          Thank you for contacting Tedwal Global Resources Ltd. Our operations team will review your program details and respond with a clear plan.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full bg-indigo-900 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-white"
        >
          Send another inquiry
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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-700/10 pb-4">
        <p className="font-sans text-sm font-medium text-indigo-900">
          Direct email
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-green-700 hover:underline"
        >
          <Mail className="h-4 w-4" />
          <span>{SITE.email}</span>
        </a>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Name
          </label>
          <input
            id="name"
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
          <label htmlFor="company" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Company
          </label>
          <input
            id="company"
            type="text"
            {...register("company")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
            placeholder="Operator or partner name"
          />
          {errors.company ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.company.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
            placeholder="name@company.com"
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="service" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
            Service needed
          </label>
          <select
            id="service"
            {...register("service")}
            className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.service.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-mono text-xs uppercase tracking-[0.12em] text-indigo-900">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className="mt-2 w-full rounded-2xl border border-indigo-700/15 bg-mist px-4 py-3 text-sm text-ink focus:border-green-500 focus:outline-none"
          placeholder="Share location, target schedule and well program details"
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
        <span>{status === "submitting" ? "Sending request" : "Contact us"}</span>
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
