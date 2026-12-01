"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { servicesData } from "@/data/services";
import { CheckCircle2, Loader2 } from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  company: z.string().min(2, "Please enter your company name."),
  email: z.string().email("Please enter a valid work email."),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service."),
  message: z.string().min(10, "Please share brief project details."),
  website: z.string().max(0).optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: defaultService,
      website: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit your request.");
      }
      setStatus("success");
      reset({ service: defaultService, website: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to submit your request."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#1c1b1d]/10 bg-[#f6f4f1] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#e5232a] mb-3" />
        <h3 className="font-display text-2xl font-medium text-[#1c1b1d]">
          Request Received
        </h3>
        <p className="mt-2 text-sm text-[#555356] max-w-md mx-auto">
          Thank you for contacting MIP Engineering Limited. Our engineering team will review your project details and follow up shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center rounded-full border border-[#1c1b1d]/20 px-5 py-2.5 text-sm font-medium text-[#1c1b1d] hover:border-[#1c1b1d]"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot */}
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
          <label htmlFor="fullName" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            {...register("fullName")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="Your name"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Company
          </label>
          <input
            id="company"
            type="text"
            {...register("company")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="Operator or contractor"
          />
          {errors.company && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.company.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Work Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="name@company.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#e5232a]">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
            placeholder="Optional"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
          Service Required
        </label>
        <select
          id="service"
          {...register("service")}
          className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
        >
          <option value="">Select a service</option>
          {servicesData.map((item) => (
            <option key={item.slug} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="Multiple Services">Multiple Services</option>
        </select>
        {errors.service && (
          <p className="mt-1 text-xs text-[#e5232a]">{errors.service.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#1c1b1d] mb-1.5">
          Project Details
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className="w-full rounded-xl border border-[#1c1b1d]/15 bg-white px-4 py-3 text-sm text-[#1c1b1d] focus:border-[#e5232a] focus:outline-none"
          placeholder="Well location, target timeline, and technical requirements"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#e5232a]">{errors.message.message}</p>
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
        <span>{status === "submitting" ? "Sending..." : "Contact us"}</span>
      </button>
    </form>
  );
}
