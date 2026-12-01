"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";

const careersSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(6, "Please enter a contact phone number."),
  discipline: z.string().min(1, "Please select a discipline."),
  experienceYears: z.string().min(1, "Please enter years of experience."),
  summary: z.string().min(15, "Please share a brief summary of your field background."),
  website: z.string().max(0).optional(),
});

type CareersValues = z.infer<typeof careersSchema>;

const disciplines = [
  "Drilling Operations",
  "Well Construction & Completions",
  "Electric Wireline",
  "Slickline Services",
  "Gyro Surveys",
  "Coiled Tubing",
  "Pressure Pumping",
  "HSE & Quality Assurance",
  "Workshop & Maintenance",
];

export function CareersForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CareersValues>({
    resolver: zodResolver(careersSchema),
    defaultValues: { website: "" },
  });

  const onSubmit = async (values: CareersValues) => {
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit your application.");
      }
      setStatus("success");
      reset({ website: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to submit your application."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#1c1b1d]/10 bg-[#f6f4f1] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#e5232a] mb-3" />
        <h3 className="font-display text-2xl font-medium text-[#1c1b1d]">
          Profile Submitted
        </h3>
        <p className="mt-2 text-sm text-[#555356] max-w-md mx-auto">
          Thank you for your interest in MIP Engineering Limited. Our recruitment team reviews incoming applications as project crews expand.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center rounded-full border border-[#1c1b1d]/20 px-5 py-2.5 text-sm font-medium text-[#1c1b1d] hover:border-[#1c1b1d]"
        >
          Submit another profile
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="careerName" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Full Name
          </label>
          <input
            id="careerName"
            type="text"
            {...register("fullName")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="careerEmail" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Email Address
          </label>
          <input
            id="careerEmail"
            type="email"
            {...register("email")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="careerPhone" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Phone Number
          </label>
          <input
            id="careerPhone"
            type="tel"
            {...register("phone")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="+234..."
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="discipline" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Primary Discipline
          </label>
          <select
            id="discipline"
            {...register("discipline")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
          >
            <option value="">Select discipline</option>
            {disciplines.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          {errors.discipline && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.discipline.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="experienceYears" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Years of Experience
          </label>
          <input
            id="experienceYears"
            type="text"
            {...register("experienceYears")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="e.g. 5 years"
          />
          {errors.experienceYears && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.experienceYears.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="summary" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
          Experience &amp; Certifications Summary
        </label>
        <textarea
          id="summary"
          rows={5}
          {...register("summary")}
          className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
          placeholder="Outline your wellsite roles, equipment familiarity, and current HSE certifications"
        />
        {errors.summary && (
          <p className="mt-1 text-xs text-[#e5232a]">{errors.summary.message}</p>
        )}
      </div>

      {status === "error" && (
        <p className="text-sm text-[#e5232a]">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e5232a] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#b3151b] disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{status === "submitting" ? "Submitting..." : "Submit Application"}</span>
      </button>
    </form>
  );
}
