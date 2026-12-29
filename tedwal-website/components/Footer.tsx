import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-indigo-900 text-white dark-grain">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
                <Image
                  src="/brand/tedwal_logo.svg"
                  alt="Tedwal Global Resources Ltd shield emblem"
                  width={36}
                  height={44}
                  className="h-full w-auto object-contain"
                />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {SITE.displayName}
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-indigo-100/80">
              Dependable oil and gas field services, practical engineering and safety first crews supporting operators worldwide.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-indigo-100/90">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-green-400" />
                <span>{SITE.address}</span>
              </div>
              {SITE.contactName ? (
                <div className="text-sm font-medium text-white">
                  Contact: {SITE.contactName}
                </div>
              ) : null}
              {SITE.phone ? (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-green-400" />
                  <span>{SITE.phone}</span>
                </div>
              ) : null}
              {SITE.email ? (
                <div className="flex items-start gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-green-400 mt-0.5" />
                  <span className="break-all min-w-0">{SITE.email}</span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-green-400">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-indigo-100/80">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-1 sm:col-span-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-green-400">
                Field Services
              </h3>
              <ul className="mt-4 grid gap-2.5 text-sm text-indigo-100/80 sm:grid-cols-2">
                {SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="transition-colors hover:text-white"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-indigo-100/60 sm:flex-row sm:items-center">
          <p>
            Copyright {year} {SITE.legalName}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.12em]">
            {SITE.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
