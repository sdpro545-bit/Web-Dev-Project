import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, TextReveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact | ${SITE.displayName}`,
  description:
    "Talk with Tedwal Global Resources Ltd in Pinnock Estate, Lekki, Lagos about drilling support, wireline, slickline or production services.",
};

export default function ContactPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-green-700">
            CONTACT
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-indigo-900 sm:text-6xl">
            Let us talk about your project
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
            Share your well program requirements and our operations desk will respond with a clear mobilization plan.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[28px] bg-indigo-900 p-8 text-white dark-grain">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-green-400">
                OFFICE LOCATION
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold">
                {SITE.displayName}
              </h2>

              <div className="mt-6 space-y-4 text-sm text-indigo-100/90">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <span>{SITE.address}</span>
                </div>

                {SITE.contactName ? (
                  <div className="text-sm font-medium text-white">
                    Contact: {SITE.contactName}
                  </div>
                ) : null}

                {SITE.phone ? (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-green-400" />
                    <a href={`tel:${SITE.phone}`} className="hover:text-white transition-colors">
                      {SITE.phone}
                    </a>
                  </div>
                ) : null}

                {SITE.email ? (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-green-400" />
                    <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                      {SITE.email}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-indigo-700/10">
              <iframe
                title="Map of Pinnock Estate, Lekki, Lagos"
                src="https://www.google.com/maps?q=Pinnock+Estate+Lekki+Lagos&output=embed"
                className="h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
