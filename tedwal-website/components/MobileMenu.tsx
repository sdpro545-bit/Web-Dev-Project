"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-drawer"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.36, ease: EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-indigo-900 px-6 py-6 text-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-indigo-100/80">
              Navigation
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9, rotate: 90 }}
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </motion.button>
          </div>

          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, delay: 0.06 + idx * 0.04, ease: EASE }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="inline-block font-display text-3xl font-semibold tracking-tight text-white transition-colors hover:text-green-400"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, delay: 0.25, ease: EASE }}
          >
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-between rounded-full bg-green-500 px-6 py-4 font-sans text-sm font-semibold text-white transition-colors hover:bg-green-400 hover:text-indigo-900"
            >
              <span>Contact us</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-900 text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
