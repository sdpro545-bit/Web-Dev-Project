import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { PageReveal, Reveal, LineReveal } from "@/components/Reveal";
import { siteData } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | MIP Engineering Limited",
  description:
    "Contact MIP Engineering Limited at 7 Nobel Drive, Port Harcourt, Rivers State, Nigeria for oilfield engineering and wellbore service inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-28 md:pt-36 bg-[#fbf3e6] text-[#1c1b1d]">
        <PageReveal>
        <section className="pb-20 md:pb-28">
          <div className="site-container">
            <div className="max-w-3xl mb-12">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                  Contact Us
                </p>
              </Reveal>
              <LineReveal
                lines={["Tell us about your project"]}
                lineClassName="font-display text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
                delay={0.05}
              />
              <LineReveal
                lines={[
                  "Share your service requirements, schedule, and well location.",
                  "Our engineering desk responds promptly worldwide.",
                ]}
                className="mt-5 space-y-1.5"
                lineClassName="text-base md:text-lg text-[#555356] leading-relaxed"
                delay={0.15}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <Reveal className="lg:col-span-7 rounded-3xl bg-white border border-[#1c1b1d]/10 p-8 md:p-10">
                <ContactForm />
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl bg-[#1c1b1d] text-white p-8">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5232a] mb-3">
                    <MapPin className="h-4 w-4" />
                    <span>Operations Base</span>
                  </div>
                  <h2 className="font-display text-2xl font-medium">
                    {siteData.companyName}
                  </h2>
                  <p className="mt-3 text-sm md:text-base text-white/80 leading-relaxed">
                    {siteData.address}
                  </p>
                  {siteData.contactName && (
                    <p className="mt-3 text-sm font-medium text-white">
                      Contact: {siteData.contactName}
                    </p>
                  )}
                  {siteData.phone && (
                    <a
                      href={`tel:${siteData.phone}`}
                      className="mt-2 block text-sm text-white/80 hover:text-[#e5232a] transition-colors"
                    >
                      {siteData.phone}
                    </a>
                  )}
                  {siteData.email && (
                    <a
                      href={`mailto:${siteData.email}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#e5232a] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#e5232a]" />
                      <span>{siteData.email}</span>
                    </a>
                  )}
                </div>

                <div className="relative overflow-hidden rounded-3xl border border-[#1c1b1d]/10 bg-white">
                  <div className="relative h-56 w-full">
                    <Image
                      src="/images/contact_backdrop.svg"
                      alt="Port Harcourt topographic map backdrop"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#555356] mb-1">
                      Location Reference
                    </p>
                    <p className="text-sm text-[#1c1b1d] font-medium">
                      Port Harcourt, Rivers State, Nigeria
                    </p>
                    <a
                      href="https://maps.google.com/?q=7+Noble+Drive,+Ada+George,+Port+Harcourt,+Rivers+State,+Nigeria"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center text-sm font-medium text-[#e5232a] hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        </PageReveal>
      </main>
      <Footer />
    </>
  );
}
