import Link from "next/link";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-blue-50/80">
      <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                <ShieldCheck size={20} weight="regular" />
              </span>
              <span>BR Code</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-blue-50/70">
              Helping people and businesses in Nigeria prove who they are through
              checked profiles, private document reviews, and scannable photos.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-blue-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/search" className="hover:text-white transition-colors">
                  Directory
                </Link>
              </li>
              <li>
                <Link href="/scan" className="hover:text-white transition-colors">
                  Scan a Photo
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-blue-300">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  My Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin Review
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-50/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BR Code. All rights reserved.</p>
          <p>Questions? Email verify@brcode.ng</p>
        </div>
      </div>
    </footer>
  );
}
