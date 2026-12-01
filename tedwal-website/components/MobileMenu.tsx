"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-indigo-900 px-6 py-6 text-white lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-indigo-100/80">
          Navigation
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="font-display text-3xl font-semibold tracking-tight text-white transition-colors hover:text-green-400"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div>
        <Link
          href="/contact"
          onClick={onClose}
          className="flex w-full items-center justify-between rounded-full bg-green-500 px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-green-400 hover:text-indigo-900"
        >
          <span>Contact us</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-900 text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}
